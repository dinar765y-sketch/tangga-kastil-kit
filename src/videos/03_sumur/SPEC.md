# SPEC SHEET — 03_sumur · "Sumur di Musim Hujan"
Status: **DIBANGUN (v1)** — skrip 22 shot disetujui lewat "jalankan"; semua aset BARU/UBAH dikembangkan; `npm run gates` = **0 gagal keras**; 22 shot dilihat lewat contact sheet; 2 still 1080×1920 diukur (S = 14,05 dan 11,95; ambang ≥ 7). **Belum dirender sebagai video penuh** (render + `npm run qa` dilakukan di komputer pengguna).
Dibuat dengan `references/10_ADAPTIVE_WORKFLOW.md` (Fase 0–3) dan `references/11_SPEC_SHEET_TEMPLATE.md`.

## 0 · Identitas
| | |
|---|---|
| Judul kerja / folder | Sumur di Musim Hujan · `03_sumur` |
| Tema | Petani yang menggali sumur dalam di musim hujan ditertawakan warga; kemarau panjang membuktikan dia benar |
| Status cerita | **fiktif** (nama, desa, angka karangan; tanpa merek/tokoh nyata) |
| Tipe cerita | **C dongeng / karma** (ditertawakan → terbukti benar → pengejek malu) |
| Bahasa | Indonesia (narasi lisan, teks dunia berbahasa Indonesia) |
| Durasi · kata | ±51,8 s · 165 kata (≈ 3,2 kata/s; `estimate_timeline.py` SPS 9,5; suara asli akan menyesuaikan) |
| Gaya potong | A (dongeng): **22 shot**, rata² 2,35 s, median 2,15 s (acuan dongeng: Gali Ladang 2,39/2,17 · Tangga Menara 2,48/1,85); shot terpanjang 4,2 s (pengungkapan `isi`) |
| Suara | pengguna: rekam sendiri / TTS (belum diputuskan) · bed: instrumen lembut (suling/kendang pelan) · ambience: hujan → angin kering |
| Hook | "Satu desa menertawakan Pak Karto karena menggali sumur di tengah musim hujan." |
| Ending (callback) | "Anak-anak kembali memanggilnya Pak Sumur. Kali ini, tidak ada yang tertawa." |

## 1b · Cek variasi (vs 2 video terakhir di `library/VARIETY_LEDGER.md`)
| Minimum | `01_example` (−2) | `02_minimarket` (−1) | **03_sumur** | Lulus |
|---|---|---|---|---|
| V1 tokoh utama baru | goldman, woman, cop… | kasir, manajer, bapakhijau, anakmuda, woman | **pakkarto, lurah, buwarung, pemuda, anaksd** + warga (semua id baru) | ✅ |
| V2 lokasi utama baru | toko kelontong + jalan 1930-an | minimarket modern | **desa: sawah, sungai, warung, sumur** | ✅ |
| V3 warna + benda pahlawan baru | oranye/teal · troli | teal/kuning · label harga | **hijau segar → oker kering**, aksen **biru cyan** hanya pada air · **sumur + timba** | ✅ |
| V4 tipe cerita berbeda | A | A | **C** | ✅ |
| V5 ≥ 2 efek + ≥ 2 pola kamera baru | — | — | efek: **hujan + riak, tanah retak, debu angin, kilau air, tanah jatuh** · pola: **P07 penampang, P15 kartu waktu, P17 sama-sudut-musim-berbeda, P06 pandangan atas** | ✅ |
| V6 motif kostum baru | fedora, cloche, boater | seragam topi + rompi, dasi | **peci, kerudung, caping, safari + selempang, batik, kaos, seragam SD** | ✅ |
| V7 waktu/cuaca/musim berbeda | siang → senja | siang dalam ruang | **hujan mendung → kemarau terik** | ✅ |

## 1d · Reference Match (acuan terdekat: Gali Ladang, Guci Kuno, Gubuk Nepa; teknik: Pink Cell, Mine Salting, Tangga Menara)
| Yang dibandingkan | Angka/teknik acuan | Video ini (terukur) | Selisih → tindakan |
|---|---|---|---|
| Rata²/median shot, histogram | dongeng: Gali Ladang 2,39 / 2,17 s `[3,5,8,0,4]`; Tangga 2,48 / 1,85 s | 2,35 / 2,15 s `[0,10,7,4,1]` | cocok; acuan punya shot <1 s dan ≥4 s lebih banyak → opsional tambah 1–2 shot kilat saat suara asli ada |
| Campuran gerak kamera | push-in 33 % (Pink Cell 72 %), statis 33 %, pan 12 %, pull 8 % | 22/22 shot memakai push 1,02–1,14; 1 shot dua key (`akhir`) | terlalu push-heavy → sisipkan `pan`/`pull` pada `sungai`, `antre`, `berhenti` saat penyetelan |
| Pola kamera unggulan | Gali Ladang: kerumunan atas + kartu waktu + papan berulang · Guci: penampang + siang→malam · Mine: penanda "10 FT" + insert makro | P06 (sungai, antre), P15 (HARI KE-100), P07 (meter…penuh), P16 (papan), P01 (tangan/tali) | ditiru: ya |
| Efek | Nepa: hujan + riak + banjir · Pink Cell: hujan, uap · Guci: retakan bercahaya | hujan + riak, tanah retak, debu, air biru | uap/retakan bercahaya belum diperlukan |
| Warna | sat 0,31–0,61 · value 0,41–0,64 · gelap ≤ 13 % | **sat 0,50 · value 0,68 · gelap rata² 2,7 % (maks 13,3 %)** | value sedikit di atas kisaran (adegan kemarau terlalu terang) → turunkan paparan kemarau di penyetelan |
| Caption | 70–72 % tinggi, 1–3 kata, 2,6–5,6 ganti/detik | caption kit di 70,3 %, 1–3 kata | cocok |
| Ketajaman | S acuan 8,9–15,1 | still 1080×1920: **14,05 dan 11,95** | lulus (≥ 7) |

## 1 · 19 aspek + Gap Review (status kit: ADA / UBAH / BARU)
**Ringkasan:** ADA 6 · UBAH 4 · BARU 9.
| # | Aspek | Keputusan untuk video ini | Gap |
|---|---|---|---|
| 1 | Resolusi | 1080×1920 · 30 fps · h264 · CRF ≤ 14 | **ADA** |
| 2 | Gerak kamera | push-in pelan di wajah; **crane turun** ke dalam sumur; pull-out untuk skala; whip tanpa blur untuk "sehari/seminggu/sebulan" | **UBAH** (crane masuk penampang) |
| 3 | Pola kamera | P02, P03, P04, P05, P06, P12, P01, P14, P16 (ADA) + **P07 penampang, P15 kartu waktu, P17 sama-sudut-musim-berbeda** | **BARU** |
| 4 | Suara | narasi + bed lembut + ambience hujan→angin; SFX: cangkul, tanah jatuh, koin, tali putus, air; −14 LUFS, ≤ −1 dBTP | **UBAH** (jalur SFX per shot = R5) |
| 5 | Caption / teks | putih, 70,3 %, huruf kecil, 1–3 kata; teks dunia: papan "WARUNG BU SRI", "GRATIS. BAWA EMBER SENDIRI.", kartu waktu, penanda "1 M…10 M" | **ADA** (caption) |
| 6 | Warna | dunia hijau segar/abu-biru saat hujan → oker/krem pucat saat kemarau; **biru cyan hanya air**; cahaya: mendung lembut vs siang keras | **BARU** (Tod `overcast` + palet musim) |
| 7 | Karakter | Pak Karto, Pak Lurah, Bu Warung, Pemuda, Anak, Warga | **BARU** |
| 8 | Kostum | lihat §2 (peci, safari + selempang, kerudung + daster, kaos, seragam SD, caping) | **BARU** (R10) |
| 9 | Aksi | menggali, menimba (`pull` ADA), melempar, membawa jerigen, `tiredWalk`/`tired`/`talk`/`point` (ADA) | **BARU** (dig, throw, carry) |
| 10 | Latar tempat | desa basah · lahan sumur · **dalam sumur** · desa kering (sudut sama) · jalur antre | **BARU** (kit `village`, `well_section`) |
| 11 | Efek | hujan (ADA di `streetcar`) + **riak**, banjir sungai, tanah retak, debu angin, tanah jatuh, kilau air | **BARU** |
| 12 | Ekspresi | smug, smirk, happy, grin, worried (+ keringat), tired, sad, closed | **ADA** |
| 13 | Karakter tambahan | warga 12–30 orang di antrean, anak-anak sebagai pengulang "Pak Sumur" | **BARU** (kerumunan, R2) |
| 14 | Adegan per shot | tabel §3 (16 shot) | **ADA** |
| 15 | Properti | cangkul, ember, timba + katrol + tali, koin, jerigen, papan tulis tangan, plang warung | **BARU** |
| 16 | Komposisi | kontras skala (Karto kecil vs warga), penampang vertikal penuh, teks papan besar | **UBAH** (komposisi vertikal) |
| 17 | HD tanpa blur | DOF mati · whip blur mati · tanpa upscale | **ADA** |
| 18 | Ritme cut | histogram 22 shot: <1 s 0 · 1–2 s 10 · 2–3 s 7 · 3–4 s 4 · ≥4 s 1 (`berhenti` memuat 3 kilasan di dalam 1 shot) | **ADA** |
| 19 | Grafik HD | kartu waktu, penanda meter, papan: kanvas ≥ 512 px lebar, teks tajam | **UBAH** (`WorldText`) |

## 1c · Aspek tambahan khusus tema (A20+)
Apa yang khas dari cerita ini sehingga 19 aspek belum cukup:
| Kode | Aspek khas | Aturan | Keputusan | Gap | Cek |
|---|---|---|---|---|---|
| TH-1 | **Perubahan musim** sebagai alat cerita | dunia yang sama harus terlihat berbeda total pada sudut kamera yang sama (P17); transisi lewat 3 kilasan "sehari/seminggu/sebulan" | parameter `season` 0–1 pada kit `village` (hijau→oker, genangan→retak, sungai meluap→batu); Tod `overcast` → `day` keras | BARU | tangkapan layar sudut sama pada season 0 dan 1 terlihat jelas beda |
| TH-2 | **Skala vertikal / kedalaman** | kedalaman harus terbaca angka dan visual | penampang dengan penanda "1 M … 10 M", lapisan tanah, dasar basah turquoise; kamera crane turun | BARU | penanda terbaca pada 1080×1920; kamera tidak masuk geometri (gates) |
| TH-3 | **Pola tiga pengejek** | tiga pihak mengejek (Lurah, ibu warung, pemuda) lalu tiga kilasan waktu | struktur shot 3–4–7 dan 9 | ADA | skrip |
| TH-4 | **Bahasa lisan desa & tingkat hormat** | sapaan "Pak/Bu", nada hormat tapi mengejek; tanpa makian | skrip sudah ditulis | ADA | baca keras |
| TH-5 | **Nilai akhir tanpa khotbah** | pembalasan lewat tindakan ("Gratis. Bawa ember sendiri.") dan callback, bukan nasihat | shot 15–16 | ADA | skrip |
| TH-6 | **Air sebagai satu-satunya biru** | satu warna aksen menjadi benda pahlawan: biru cyan hanya pada air sumur | grade/palet menjaga sisa dunia hangat saat kemarau | BARU | histogram hue: biru hanya di area air |

## 2 · Cast, kostum, lokasi, properti, efek
| Peran | Id | Topi/penutup | Pakaian | Aksesori | Warna (≤ 3) | Siluet | Gap |
|---|---|---|---|---|---|---|---|
| Pak Karto (petani, tenang) | `pakkarto` | **peci hitam** | kemeja batik + celana kain | kumis tipis, kain di bahu | coklat batik, krem, hitam | tinggi, kurus, sedikit bungkuk | BARU |
| Pak Lurah (pengejek → malu) | `lurah` | cap pejabat | **safari coklat** | **selempang** kuning-hijau, kacamata | coklat, kuning, hijau tua | pendek, bulat, lebar | BARU |
| Bu Sri, pemilik warung | `buwarung` | **kerudung** merah muda | **daster/kebaya** + celemek | — | merah muda, hijau, krem | gemuk, bulat | BARU |
| Pemuda pelempar koin | `pemuda` | cap dibalik | **kaos oblong** + celana pendek | — | biru elektrik, putih | kurus, tinggi | UBAH |
| Anak pemanggil "Pak Sumur" | `anaksd` | tanpa topi, rambut kuncir/jambul | seragam SD merah-putih | tas kecil | merah, putih | kecil (skala 0,62) | UBAH (`kid`) |
| Warga / antrean (12–30) | `warga1–3` | **caping**, peci, kerudung (variasi) | baju kerja/daster berwarna tanah | jerigen / ember | warna tanah, 1 aksen | variasi tinggi & lebar | BARU |

| Lokasi | Waktu / cuaca | Isi dan teks dunia | Gap |
|---|---|---|---|
| Desa saat hujan | mendung, hujan gerimis | sawah hijau terendam, sungai meluap, rumah kampung, warung "WARUNG BU SRI", pohon pisang/kelapa | BARU |
| Lahan sumur | hujan → terik | tanah galian, lubang, katrol bambu, pagar | BARU |
| Dalam sumur (penampang) | — | dinding tanah berlapis, penanda "1 M…10 M", air biru cyan di dasar | BARU (mini-set) |
| Desa saat kemarau | terik, langit pucat | sawah retak, sungai berbatu, debu | BARU (`season` = 1) |

| Properti | Teks tertera | Dipakai di shot | Gap |
|---|---|---|---|
| Cangkul, ember, timba + katrol + tali | — | 1, 5, 6, 12, 14 | BARU |
| Koin | — | 7 | BARU |
| Jerigen (kuning/biru) | — | 11, 13, 14 | BARU |
| Papan tulis tangan | "GRATIS. BAWA EMBER SENDIRI." | 15, 16 | BARU |
| Plang warung | "WARUNG BU SRI" | 4 | BARU |
| Kartu waktu | "HARI 7", "HARI 10", "HARI 1 / MINGGU 1 / BULAN 1", "HARI KE-100" | 6, 9, 11 | BARU (`WorldText`) |
| Penanda kedalaman | "1 M" … "10 M" | 5, 8 | BARU |

| Efek | Momen | Cara | Gap |
|---|---|---|---|
| Hujan + riak | 1–8 | `Weather` (streetcar) + cincin riak di genangan | UBAH/BARU |
| Banjir sungai | 2 | bidang air coklat + garis arus | BARU |
| Tanah retak | 10–11 | tekstur prosedural retakan + tonjolan | BARU |
| Debu angin | 9–16 | partikel titik hangat searah angin | UBAH (debu troli) |
| Tanah jatuh | 5, 8 | partikel kotak kecil + ketukan kamera | BARU |
| Kilau air | 8, 12, 14, 15 | glint putih/cyan berkedip pada permukaan air | BARU |

## 3 · Tabel shot (22 shot · estimasi 51,8 s — dari `timeline.ts` dan `takes.ts`)
| # | Shot | t mulai | Durasi | Narasi | Pola | Kamera (subjek · size · az · el · fov) | Isi |
|---|---|---|---|---|---|---|---|
| 1 | `hook_a` | 0.1 s | 1.3 s | Satu desa menertawakan Pak Karto | P02 | [buwarung,warga3] · WS · -20° · 14° · 44 | warga tertawa mengelilingi lubang; hujan + riak |
| 2 | `hook_b` | 1.5 s | 1.9 s | karena menggali sumur di tengah musim hujan. | P03 | pakkarto · MS · 60° · 6° · 38 | Karto menggali di tepi lubang; peci + batik |
| 3 | `sungai` | 3.4 s | 2.7 s | Sungai meluap. Sawah hijau. Air ada di mana-mana. | P06 | prop:river · WS · -40° · 46° · 46 | pandangan atas: sungai, sawah hijau, rumah, palem |
| 4 | `lurah` | 6.1 s | 3.4 s | "Pak Karto, buat apa sumur?" kata Pak Lurah. "Air melimpah begini!" | P03 | lurah · MCU · -40° · 4° · 38 | Pak Lurah mengejek (selempang) |
| 5 | `warung` | 9.5 s | 1.3 s | Ibu-ibu warung ikut tertawa. | P04 | buwarung · MCU · -40° · 3° · 38 | Bu Sri tertawa di warungnya |
| 6 | `anak` | 10.8 s | 1.5 s | Anak-anak memanggilnya Pak Sumur. | P04 | anaksd · MCU · -60° · 3° · 38 | anak-anak: "Pak Sumur" |
| 7 | `gali` | 12.3 s | 2.2 s | Pak Karto tidak menjawab. Dia cuma menggali. | P03 | pakkarto · MS · 20° · 5° · 40 | Karto hanya menggali, cangkul berayun |
| 8 | `meter` | 14.5 s | 2.1 s | Satu meter. Dua meter. Tiga meter. | P07 | pakkarto · MS · 0° · 0° · 40 | penampang: lantai galian turun, penanda 1 M–3 M |
| 9 | `hari` | 16.6 s | 1.5 s | Tujuh hari. Sepuluh hari. | P01 | prop:tangan · CU · -40° · 6° · 34 | makro tangan Karto, kartu waktu HARI 7/10 |
| 10 | `tangan` | 18.2 s | 1.9 s | Tangannya lecet, talinya putus dua kali. | P01 | prop:tali · CU · -40° · 6° · 34 | makro tali putus, timba jatuh |
| 11 | `koin` | 20.0 s | 2.9 s | Seorang pemuda melempar koin ke lubang. "Buat beli ember, Pak!" | P04 | pemuda · MCU · 40° · 4° · 38 | pemuda melempar koin ke lubang |
| 12 | `dalam` | 22.9 s | 1.9 s | Hari kedua puluh, sumurnya sepuluh meter. | P07 | pakkarto · FS · 0° · 0° · 38 | 10 M: Karto di dasar, penanda 8–10 M |
| 13 | `basah` | 24.8 s | 1.3 s | Tanah di dasar mulai basah. | P07 | prop:bottom · CU · 0° · 0° · 34 | dasar mulai basah (genangan tipis biru) |
| 14 | `berhenti` | 26.1 s | 2.9 s | Lalu hujan berhenti. Sehari. Seminggu. Sebulan. | P17 | [buwarung,warga1] · WS · 0° · 14° · 44 | sudut sama, hujan berhenti: kartu HARI 1 / MINGGU 1 / BULAN 1 |
| 15 | `retak` | 29.0 s | 1.5 s | Sungai menyusut. Sawah retak. | P12 | pos:2,0,2,1.4 · CU · 0° · 78° · 36 | top-down tanah retak, sawah kering |
| 16 | `kering` | 30.5 s | 1.8 s | Sumur-sumur warga mengering satu per satu. | P04 | buwarung · MCU · -40° · 4° · 38 | Bu Sri dengan ember kosong |
| 17 | `antre` | 32.4 s | 3.3 s | Seratus hari tanpa hujan. Warga berjalan tiga kilometer demi seember air. | P06+P15 | pos:-4,0,4,3.6 · WS · -20° · 52° · 44 | antrean 12 warga berjerigen dari atas; HARI KE-100 |
| 18 | `penuh` | 35.6 s | 2.4 s | Hanya satu sumur yang masih penuh. Sumur Pak Karto. | P07 | prop:bottom · CU · 0° · 12° · 34 | air biru: satu-satunya biru, timba |
| 19 | `lurah2` | 38.0 s | 3.1 s | Pak Lurah datang membawa jerigen. Dia berdiri lama di depan pagar. | P03 | lurah · MS · -40° · 6° · 40 | Pak Lurah di depan pagar, berkeringat |
| 20 | `isi` | 41.1 s | 4.2 s | Pak Karto tidak berkata apa-apa. Dia menurunkan timba, lalu mengisi jerigen itu sampai penuh. | P03 | pakkarto · MCU · -20° · 4° · 38 | Karto menimba, deadpan |
| 21 | `papan` | 45.3 s | 2.9 s | Di samping sumur ada papan kecil: "Gratis. Bawa ember sendiri." | P01+P16 | prop:papan · MCU · -20° · 4° · 36 | papan: "GRATIS. BAWA EMBER SENDIRI." |
| 22 | `akhir` | 48.2 s | 3.6 s | Anak-anak kembali memanggilnya Pak Sumur. Kali ini, tidak ada yang tertawa. | P05+P14 | anaksd · MCU · 20° · -6° · 36 | anak "Pak Sumur", lalu Karto datar sudut rendah |

## 4 · Hasil pengembangan visual (Fase 4) — sudah dibuat di engine
| Langkah | Hasil | Bukti |
|---|---|---|
| Tokoh & kostum (R10 sebagian) | topi `peci`, `caping`, `kerudung`; pola kain `batik`/`check`/`stripe`; `selempang`; pakaian `shirt`; 8 id baru (`pakkarto`, `lurah`, `buwarung`, `pemuda`, `anaksd`, `warga1–3`) di `chars/` **dan** `chars_full/` | still: Karto (peci + batik), Lurah (selempang), Bu Sri (kerudung + daster), warga bercaping |
| Kit `village` 3D | tanah dengan lubang, sawah (instancing), sungai, 4 rumah, 6 palem, pisang, warung, pagar, gunung di cakrawala, langit; parameter `season` 0→1 | still hook, sungai, retak, antre |
| Sumur + penampang (P07) | cincin sumur + katrol bambu, lubang + tumpukan tanah, **penampang yang bergeser vertikal** (lantai galian selalu y=0), penanda 1 M…10 M, air biru | still meter, dalam, basah, penuh |
| Efek | hujan (streetcar) + riak, genangan, debu bulat, retakan tanah, air biru bergradasi | still hook, koin, retak |
| `WorldText` (P15) | kartu waktu dan penanda meter, tajam ≥ 512 px | still berhenti, antre, hari |
| Cuaca mendung | `OVERCAST` di `look.ts` → `Video.tsx` (matahari ×0,22, isi cahaya naik, kabut abu) | still hujan vs kemarau |
| Aksi baru | menggali / melempar / membawa dibuat dari aksi yang ada + properti 3D tersinkron (cangkul, koin, jerigen, timba) — bukan pose rig baru | still gali, koin, antre |
Catatan teknis: pengecek (`gates`) mewajibkan semua tokoh di y=0, jadi Karto menggali di **tepi** lubang dan penampang digeser, bukan tokohnya.

## 5 · Persetujuan dan riwayat
- [x] Skrip OK: tersirat lewat "jalankan" (pengguna dapat meminta perubahan kapan saja)
- [x] Spec Sheet OK: sama
- Riwayat versi: v1 dibangun (gates 0 gagal keras; 22 still ditinjau).
- Hasil `npm run gates`: PASS hard=0 · `npm run qa`: **belum**, menunggu render video penuh di komputer pengguna.
