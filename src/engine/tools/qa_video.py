#!/usr/bin/env python3
"""QA of a rendered short against the mandatory rules (references/10_ADAPTIVE_WORKFLOW.md) and the numbers measured on 16 reference shorts
(references/09_REFERENCE_ANALYSIS.md).  Run on the FINAL render:   python3 src/engine/tools/qa_video.py out/final_1080x1920.mp4 [--json out.json] [--ref]
Exit code 0 = no hard failure.  --ref = measure a reference/other video and only print numbers (no rules).
HARD rules (a failing short is NOT delivered): 1080x1920 (9:16) - 30 fps - h264/yuv420p - stereo AAC audio - -14 LUFS (+-1) and true peak <= -1 dBTP
  - duration 45-65 s - sharp (no blur): sharpness retention and Laplacian variance - something moves in >= 90 % of frames.
SOFT checks (warnings): caption band position/coverage, cut rhythm, saturation / darkness range, silence gaps."""
import cv2, numpy as np, subprocess, json, re, sys, os

def sh(c): return subprocess.run(c, shell=True, capture_output=True, text=True)

def probe(f):
    j = json.loads(sh(f'ffprobe -v error -show_streams -show_format -of json "{f}"').stdout)
    v = [s for s in j['streams'] if s['codec_type'] == 'video'][0]; a = [s for s in j['streams'] if s['codec_type'] == 'audio']
    fr = v['r_frame_rate'].split('/'); fps = float(fr[0]) / float(fr[1])
    return dict(w=v['width'], h=v['height'], fps=round(fps, 2), dur=float(j['format']['duration']), vcodec=v['codec_name'], pix=v.get('pix_fmt', ''),
                acodec=a[0]['codec_name'] if a else None, ach=a[0]['channels'] if a else 0, arate=int(a[0]['sample_rate']) if a else 0)

def loudness(f):
    t = sh(f'ffmpeg -nostats -i "{f}" -af ebur128=peak=true -f null - 2>&1').stdout
    g = lambda p: float((re.findall(p, t) or ['nan'])[-1])
    s = sh(f'ffmpeg -nostats -i "{f}" -af silencedetect=noise=-45dB:d=0.4 -f null - 2>&1').stderr
    return dict(lufs=g(r'I:\s+(-?[0-9.]+) LUFS'), tp=g(r'Peak:\s+(-?[0-9.]+) dBFS'), silence_s=round(sum(float(x) for x in re.findall(r'silence_duration: ([0-9.]+)', s)), 2))

def scene_cuts(f, th=0.3):
    t = sh(f'ffmpeg -nostats -i "{f}" -vf "select=\'gt(scene,{th})\',showinfo" -f null - 2>&1').stdout
    return [float(x) for x in re.findall(r'pts_time:([0-9.]+)', t)]

def retention(gray):
    """sharpness retention S = var(Laplacian(frame)) / var(Laplacian(gaussian_blur(frame))): ~1 for an already blurry frame, >> 1 for a crisp one (content independent)"""
    a = cv2.Laplacian(gray, cv2.CV_64F).var(); b = cv2.Laplacian(cv2.GaussianBlur(gray, (0, 0), 1.0), cv2.CV_64F).var()
    return float(a / max(b, 1e-6))

def measure(f, sample_every=0.5):
    cap = cv2.VideoCapture(f); fps = cap.get(cv2.CAP_PROP_FPS) or 30; n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); step = max(1, int(round(fps * sample_every)))
    S = []; LV = []; T = []; sat = []; val = []; dark = []; prev = None; mov = 0; pairs = 0; wm = []; i = 0
    while True:
        ok, fr = cap.read()
        if not ok: break
        if i % step == 0:
            H, W = fr.shape[:2]; g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
            S.append(retention(g)); T.append(i / fps)
            g720 = cv2.cvtColor(cv2.resize(fr, (720, int(720 * H / W))), cv2.COLOR_BGR2GRAY); LV.append(cv2.Laplacian(g720, cv2.CV_64F).var())
            hsv = cv2.cvtColor(cv2.resize(fr, (160, int(160 * H / W))), cv2.COLOR_BGR2HSV); sat.append(hsv[..., 1].mean() / 255); val.append(hsv[..., 2].mean() / 255); dark.append((hsv[..., 2] < 40).mean())
            y0, y1 = int(H * 0.45), int(H * 0.90); band = fr[y0:y1]; m = ((band[..., 0] > 225) & (band[..., 1] > 225) & (band[..., 2] > 225)).astype(np.uint8)
            wm.append(cv2.resize(m, (W // 8, (y1 - y0) // 8), interpolation=cv2.INTER_AREA))
        if i % max(1, int(round(fps / 10))) == 0:
            sm = cv2.cvtColor(cv2.resize(fr, (160, int(160 * fr.shape[0] / fr.shape[1]))), cv2.COLOR_BGR2GRAY)
            if prev is not None: pairs += 1; mov += (np.abs(sm.astype(int) - prev.astype(int)).mean() > 0.4)
            prev = sm
        i += 1
    cap.release()
    r = dict(S_med=float(np.median(S)), S_p10=float(np.percentile(S, 10)), S_min=float(np.min(S)), lap720_med=float(np.median(LV)), lap720_p10=float(np.percentile(LV, 10)),
             moving=round(mov / max(1, pairs), 3), sat=round(float(np.mean(sat)), 3), val=round(float(np.mean(val)), 3), dark=round(float(np.mean(dark)), 3))
    r['worst_s'] = [(round(T[k], 1), round(S[k], 2)) for k in np.argsort(S)[:5]]
    if wm:
        A = np.array(wm, dtype=np.float32); rowd = A.mean(axis=(0, 2))
        if rowd.max() > 0:
            sel = np.where(rowd > 0.35 * rowd.max())[0]; H0 = A.shape[1]; r['cap_y'] = round(0.45 + 0.45 * ((sel.min() + sel.max() + 1) / 2) / H0, 3)
        r['cap_cov'] = round(float(np.mean([m.sum() >= 4 for m in wm])), 2)
    return r

def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; ref = '--ref' in sys.argv; jo = sys.argv[sys.argv.index('--json') + 1] if '--json' in sys.argv else None
    f = [x for x in a if x != jo][0]
    P = probe(f); L = loudness(f) if P['acodec'] else dict(lufs=float('nan'), tp=float('nan'), silence_s=0); C = scene_cuts(f); M = measure(f)
    d = P['dur']; iv = np.diff([0] + C + [d]); R = dict(file=f, **P, **L, **M, cuts=len(C), cut_mean=round(float(iv.mean()), 2))
    if ref: print(json.dumps(R, indent=1)); return 0
    fails = []; warns = []
    def hard(ok, msg): (None if ok else fails.append(msg))
    def soft(ok, msg): (None if ok else warns.append(msg))
    hard((P['w'], P['h']) == (1080, 1920), f"resolution {P['w']}x{P['h']} - MUST be 1080x1920 (9:16). Render the 'Video' composition (npm run final), never 'Preview'.")
    hard(abs(P['fps'] - 30) < 0.1, f"fps {P['fps']} - must be 30")
    hard(P['vcodec'] == 'h264' and P['pix'] == 'yuv420p', f"codec {P['vcodec']}/{P['pix']} - must be h264 / yuv420p")
    hard(P['acodec'] is not None and P['ach'] >= 2, f"audio {P['acodec']} {P['ach']}ch - needs stereo audio (voice + bed)")
    if P['acodec']:
        hard(abs(L['lufs'] + 14) <= 1.0, f"loudness {L['lufs']} LUFS - target -14 +-1")
        hard(L['tp'] <= -1.0, f"true peak {L['tp']} dBTP - must be <= -1.0 (references clip; we do not)")
        soft(L['silence_s'] < 0.5, f"{L['silence_s']} s of silence - the music/ambience bed must never stop")
    hard(45 <= d <= 65, f"duration {d:.1f} s - formula is 45-65 s")
    hard(M['S_med'] >= 7.0 and M['S_p10'] >= 5.5, f"BLUR: sharpness retention median {M['S_med']:.2f} (>=7.0) / p10 {M['S_p10']:.2f} (>=5.5); worst frames (s, S): {M['worst_s']}")
    soft(M['lap720_med'] >= 300, f"low fine detail: Laplacian variance @720w median {M['lap720_med']:.0f} (references with native 720p: 470-1000; flat toon scenes can be lower)")
    hard(M['moving'] >= 0.9, f"only {M['moving']*100:.0f} % of frames move - something must move in >= 90 % (formula)")
    if 'cap_y' in M: soft(0.66 <= M['cap_y'] <= 0.75, f"caption band centre at {M['cap_y']*100:.0f} % of height - reference is 70-72 %")
    soft(M.get('cap_cov', 0) >= 0.9, f"captions visible in only {M.get('cap_cov', 0)*100:.0f} % of frames - references show a caption in ~100 %")
    soft(1.0 <= R['cut_mean'] <= 4.0 or len(C) < 6, f"mean shot length {R['cut_mean']} s - hard-cut shorts run 1.7-3.8 s (travelling-camera shorts use few hard cuts)")
    soft(0.30 <= M['sat'] <= 0.62, f"saturation {M['sat']} - references 0.31-0.61")
    soft(M['dark'] <= 0.14, f"{M['dark']*100:.0f} % near-black pixels - references <= 13 %")
    print(f"QA {os.path.basename(f)}: {P['w']}x{P['h']} {P['fps']}fps {d:.1f}s | {L['lufs']} LUFS TP {L['tp']} | sharp S {M['S_med']:.2f}/{M['S_p10']:.2f} lap720 {M['lap720_med']:.0f}/{M['lap720_p10']:.0f} | moving {M['moving']} | cuts {len(C)} (mean {R['cut_mean']} s) | sat {M['sat']} dark {M['dark']}")
    for x in fails: print('FAIL', x)
    for x in warns: print('warn', x)
    print('QA:', 'FAIL (do not deliver)' if fails else 'PASS' + (' with warnings' if warns else ''))
    if jo: json.dump(dict(R, fails=fails, warns=warns), open(jo, 'w'), indent=1)
    return 1 if fails else 0

if __name__ == '__main__': sys.exit(main())
