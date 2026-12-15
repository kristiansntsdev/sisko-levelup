@AGENTS.md
@~/.claude/CLAUDE.md

# sisko-v2 — CLAUDE.md

> Claude reads this file on every message. Keep it lean — every line costs tokens.
> Global rules (architecture, conventions, file map protocol) live in root CLAUDE.md.

## Project Overview

- **Purpose**: TODO — one sentence on what this project does
- **Stack**: TypeScript, Next.js (App Router), Tailwind CSS, Geist fonts
- **Entry points**: `npm run dev` → `next dev`; root page at `app/page.tsx`
- **Data layer**: Unknown — fill in manually

## Architecture Rules

> Project-specific rules. Global rules in root CLAUDE.md.

1. **App Router only** — use Server Components by default; add `'use client'` only where interactivity is required
2. **Read AGENTS.md** before writing any Next.js code — this version may have breaking API changes vs training data

## Conventions

> Project-specific conventions. Global conventions in root CLAUDE.md.

- **Commit message per update** — setiap selesai update fitur / kode, akhiri jawaban dengan saran commit message untuk tiap fitur (satu pesan per fitur, format `type: ringkasan` seperti riwayat git: `feat:` / `fix:` / `refactor:`). Hanya saran di jawaban; jangan `git commit` kecuali diminta

- Fonts loaded via `next/font/google`, variables set as CSS custom properties in layout
- Tailwind utility classes only — no custom CSS files beyond `globals.css`

## Directory Map

```
app/
  page.tsx                            # Landing overview LevelUP (gerakan) + cuplikan event → /login + /daftar
  about/page.tsx                      # Tentang LevelUP (dari PROFILE_LUP.pdf): cerita, Visi, Misi, Values; foto public/about/
  program/page.tsx                    # Program: Penyembahan + Pemuridan (ayat, tujuan) + galeri dokumentasi masonry (stub; nanti dari dashboard BRIM)
components/landing/zine.tsx           # Design system landing (kertas lecek, torn, Strip, Tape, doodle, ZineHeader/Footer) dipakai / + /about
  login/page.tsx                      # PWA login: email+password (peserta lalu pengurus) + Google
  daftar/page.tsx                     # Pendaftaran v2 Gen Z (intro → form live MemberCard → kartu jadi); Google baru → completeRegistration
  dashboard/layout.tsx                # MemberShell bottom nav (skip /dashboard/kota, /dashboard/v2/kota, /dashboard/v2/brim)
  dashboard/page.tsx                  # Beranda PWA warna landing (kertas, hitam, merah, kuning) + font kartu: MemberCard, level, menu, tiket
lib/beta.ts                           # BETA_WEWORSHIP ('weworship') + WEWORSHIP_URL (tile WeWorship)
lib/actions/beta.ts                   # getBetaAksesSaya: fitur beta anggota login dari tabel beta_akses (diisi developer langsung di DB)
app/api/internal/weworship-beta/      # POST { email } (Bearer WEWORSHIP_BETA_SECRET) → { allowed }: dipanggil fe-admin-weworship sebelum sesi /prototype
  dashboard/kartu/                    # Detail Kartu Anggota: MemberCard + data anggota
  dashboard/tiket/                    # My Tickets (TicketCard) + [id] detail tiket + QR
  dashboard/riwayat/                  # Milestone stub dari registrasi
  dashboard/kesaksian/                # Kesaksian saya: tulis + daftar (tabel kesaksian, hanya terlihat penulisnya)
lib/actions/kesaksian.ts              # kirimKesaksian + listKesaksianSaya (peserta login); batas/format di lib/kesaksian.ts
  dashboard/pemuridan/                # Daftar seri Pemuridan (progres per perangkat) + [slug] cerita interaktif fullscreen
components/pemuridan/                 # Cerita Pemuridan: story-player (kartu 9:16), kit.ts (gambar SVG + kelas Tailwind literal), satu file per seri, stories.ts (slug → cerita)
lib/pemuridan.ts                      # PEMURIDAN_AKTIF (sakelar tampil), PEMURIDAN (daftar seri, bagian = jumlah scene), findSeri, progressKey
public/sw.js                          # Service worker: hanya Web Push (showNotification + badge ikon + klik notif), tanpa fetch/cache
components/pwa/push.tsx               # usePush (state unsupported/ios-install/denied/on/off), PushCard (Beranda), PushSheet (Profil + Lainnya), PUSH_LABEL
components/pwa/push-client.ts         # Helper browser: daftar SW, langganan, deteksi iOS/standalone/Safari, reset badge, tujuan notifikasi
components/pwa/push-bridge.tsx        # Di Providers: sinkron perangkat ke sesi, reset badge saat app tampil, buka tujuan notifikasi (no-op di /demo-preview)
lib/actions/push.ts                   # getPushConfig (kunci publik runtime), simpanPush, hapusPush, lepasPushPeserta; id selalu dari sesi
lib/push/                             # send (kirimPush, klaimPush), pengurus (pushPengurus), events (pushEventTayang/FeedbackKota/Alert), jobs (cron), rules + rules.check.ts, endpoint (allowlist), lepas (logout)
app/api/internal/push-cron/           # POST (Bearer PUSH_CRON_SECRET) dipanggil service `cron` di docker-compose tiap 15 menit; ?dry=1 hitung penerima saja
app/pengumuman/                       # Admin pengumuman (password env PENGUMUMAN_PASSWORD): daftar, baru (form + pratinjau), pengguna (siapa aktif notifikasi); lib/push/pengumuman.ts + pengguna.ts
  dashboard/pengumuman/               # Anggota: daftar + [id] halaman pengumuman (tujuan default tap notifikasi); components/pwa/pengumuman.tsx (+ PengumumanBell modal Beranda, status dibaca pengumuman-dibaca.ts)
app/privasi/ + app/hapus-akun/         # Publik: Kebijakan Privasi + cara hapus akun (URL untuk Play Console); dashboard/profil/hapus-akun = hapus di app
lib/hapus-akun.ts                     # anonimkanPeserta: data pribadi + konten dihapus, peserta/registrasi/absen tetap (anonim); lib/actions/hapus-akun.ts = hapusAkunSaya (id dari sesi)
docs/play-store.md                    # Langkah TWA Play Store (Bubblewrap, assetlinks, Play Console)
backlog.md                            # Backlog fitur (push dana per step ke ALK Kota, push Air Hidup)
  dashboard/profil/                   # Profil + masuk pengurus sheet
  dashboard/profil/edit/              # Perubahan Data v2; ajukan pindah LevelUP Kota (nasional approve)
  dashboard/profil/feedback/          # Feedback App: pertanyaan "butuh apa tiap hari" + chip ide → tabel feedback_app
lib/actions/feedback-app.ts           # kirimFeedbackApp (peserta login, boleh kirim berkali-kali); pilihan dari lib/feedback-app.ts
lib/actions/wilayah.ts                # listProvinsi/Kabupaten/Kecamatan/Desa (BPS codes)
lib/actions/pindah-kota.ts            # ajukan/batal/list/approve/reject pindah LevelUP Kota (nasional only)
  dashboard/v2/kota/alk/pindah-kota/  # Nasional: antrian Approve/Tolak pindah kota
  dashboard/v2/kota/alk/tiket-nasional/ # Nasional: antrian Approve/Tolak tiket event nasional (wwtype)
lib/registrasi-status.ts              # nasional Get Ticket → pending; absen only after confirmed
  events/page.tsx                     # List event anggota (proto EventsScreen)
  join/[eventId]/                    # View Event + Get Ticket (Offline; Online → /absen; nasional → approve dulu)
  dashboard/kota/alk/page.tsx         # Beranda ALK legacy (Kas/Surat shell) — fallback
  dashboard/v2/kota/alk/              # Sekretariat PWA v2 (proto k-*): beranda, anggota, approval, event, scan, lainnya
lib/alk-auth.ts                       # requireAlkPengurus for v2 kota ALK
lib/actions/pengurus-kota.ts          # list/create/update pengurus per kota (Anggota tab)
lib/actions/pwa-auth.ts               # loginEmailPassword, completeRegistration, dual session
lib/pengurus-session.ts               # pengurus cookie helpers; alk dest → /dashboard/v2/kota/alk
lib/peserta-session.ts                # sessionPesertaId / ownPesertaId / requireOwnPeserta: id peserta dari client wajib = sesi login (VA-001 BOLA)
lib/pwa-member.ts                     # tier labels + MemberCardData
components/alk-v2/                    # Sekretariat v2 shell + screens (gaya kertas, real data); event-approve = Approval Event; event-detail = Detail Event
  dashboard/v2/kota/alk/event/[id]/   # Detail Event v2 (EventDetailV2Client, proto KEventScreen)
  dashboard/v2/kota/alk/event/[id]/approve/ # Nasional: approve/reject event (v2 UI)
components/pwa/                       # LevelUP PWA UI kit + MemberShell (PlainBar/Panel/Qr)
components/pwa/member-card.tsx        # MemberCard: desain ID Card Gen Z (canvas 1005x650 di-scale `transform` ke lebar container, bukan CSS `zoom`; Anton + Space Mono)
components/pwa/profile-photo.tsx      # ProfilePhotoPicker: pilih, pratinjau di kartu asli, simpan
lib/actions/peserta-foto.ts           # updateFotoPeserta: WebP ke Blob, update peserta.foto, hapus foto lama
components/pwa/paper-ui.tsx           # Kit gaya kertas halaman anggota (warna landing + font kartu); latar kertas dari MemberShell
  dashboard/kota/alk/approval/page.tsx # List approval squad dari table upgrade
  dashboard/kota/alk/event/[id]/approve/ # Sekretariat: approve/reject event
  dashboard/kota/alk/event/[id]/dana/   # ALK Kota: form pengajuan support dana (per event)
  dashboard/kota/brim/event/[id]/approve/ # Brim Nasional: approvebrimnas
  dashboard/kota/brim/wfe-flyer/       # Brim Nasional: flyer pusat WW JFE / WFE serentak
  absen/[eventId]/                    # Event Online (QR lama saja): login+registrasi+absen otomatis; link baru = /join
lib/actions/upgrade.ts                # joinVolunteer, joinSquad, approveSquad
lib/actions/wfe-serentak.ts           # kampanye flyer pusat JFE (range bulan)
lib/event-sesi.ts                     # multi-sesi absen: wajib, hadirPenuh, dup key
lib/qr-scan.ts                        # createQrReader: BarcodeDetector native kalau mendukung qr_code, selain itu jsQR (dimuat saat perlu); dipakai Scan v2 + /alk/scanner
lib/absen-record.ts                   # recordAbsen: tulis absen (server-only, tanpa auth; caller wajib cek)
lib/event-lokasi.ts                   # multi-lokasi scan event nasional: tipe, parseLatLng, lokasiNeedsSesi
lib/google-maps.ts                    # ensureGoogleMaps (loader bersama form event + pin lokasi) + attachPlaceSearch (cari alamat, Places API New)
components/kota/lokasi-pin-map.tsx    # alamat + peta pin untuk satu lokasi scan
lib/event-approval.ts                 # append notenasional (ALK/Brim prefixes)
lib/event-poster.ts                    # resolveEventPosterUrl: posterevent then image_url
lib/event-link.ts                     # eventEntryPath: semua event -> /join/{id} (link tiket); isOnlineEvent
lib/event-absen-window.ts             # jendela absen online, hitung WIB eksplisit (bukan TZ proses)
lib/wib.ts                            # wibToday/wibStartOfMonth: batas hari+bulan WIB utk kolom @db.Date
instrumentation.ts                    # pin TZ=Asia/Jakarta saat boot (jaring pengaman, bukan penyangga)
lib/actions/absen-online.ts           # onlineCheckin: registrasi + absen satu aksi (idempoten)
lib/flyer-qa.ts                       # Cursor webhook QA flyer WW bulanan + JFE/WFE; parse + poll
lib/berita-acara-qa.ts                # Cursor webhook QA berita acara (link surat); parse + poll
lib/telegram.ts                       # notifyTelegram → group (nasional ops)
lib/actions/reimburse.ts              # submitReimburse (ALK Kota) + approve/rejectReimburseNasional (tabel reimburse)
lib/monitoring-sheet.ts               # Form Monitoring Teknis: status H-14 / H+14 / kelengkapan per event kota
app/api/internal/monitoring-sheet/    # GET ?year= (Bearer MONITORING_SHEET_SECRET) → dibaca Apps Script
scripts/monitoring-sheet.gs           # Apps Script: paste ke spreadsheet, sync tab per tahun tiap 5 menit
app/api/internal/kesaksian-feedback-sheet/ # GET (Bearer KESAKSIAN_SHEET_SECRET) → nama + isi kesaksian & feedback_app, terbaru dulu
scripts/kesaksian-feedback-sheet.gs   # Apps Script: tab "Kesaksian" + "Feedback APP" (kolom Nama, isi) tiap 5 menit
  demo-preview/                       # Demo publik: layar ASLI (hasil salinan generator) + data localStorage; login pilih akun demo, tombol DEMO = ganti akun + reset
components/demo-preview/              # db.ts (tabel meniru Prisma + seed + store localStorage), shim/ (pengganti lib/actions + next-auth), clone/ (GENERATED), alk.tsx, reimburse-progress.tsx
scripts/gen-demo-preview.mjs          # Salin UI asli ke /demo-preview + ganti import action/rute; jalankan ulang setelah mengubah layar asli
  surat-keuangan/[id]/page.tsx        # Cetak surat Permohonan Pengajuan Support Dana untuk Keuangan (kop public/assets/kop-keuangan.png); hanya setelah approvenasional=1; pilih Korwil dari API pphtgd
components/documents/surat-keuangan.tsx # Surat Keuangan murni (buildSuratKeuangan, matchKorwil, SuratKeuanganPage); dipakai halaman asli + /demo-preview/surat-keuangan/[id]
lib/surat-keuangan.ts                 # loadSuratKeuangan (cetak ALK, siap setelah PIC LevelUP ACC) di atas loadDanaByEvent
lib/pphtgd-korwil.ts                  # listKorwilPphtgd: GET pphtgd-official /api/internal/levelup/korwils (Bearer PPHTGD_API_SECRET), tanpa default
  dashboard/v2/kota/alk/reimburse/    # Sekretariat v2: daftar pengajuan dana (Nasional = semua kota + antrian; ALK Kota = status event kotanya) + [id] review Approve/Tolak/Tandai cair (nasional only)
components/alk-v2/reimburse.tsx       # ReimburseListV2Client + ReimburseReviewV2Client (gaya kertas)
  dashboard/v2/kota/alk/kas/          # Sekretariat v2: Kas Kota (saldo, catat pemasukan/pengeluaran, edit/hapus, unduh Excel)
components/alk-v2/kas.tsx             # KasV2Client: saldo + Per Event (masuk/keluar/selisih) + riwayat (filter Harian/Event, cari) + sheet form + Unduh Gambar (PNG dibuat di browser); exportHref kosong di demo
lib/kas-event.ts                      # kasEventId (transaksi → event: id_event, fallback nama + tanggal terdekat) + kasCatatan; dipakai Kas v2, export Excel
lib/actions/kas-kota.ts               # getKasKota + add/update/deleteTxnKota (cabang dari cookie pengurus ALK, selisih saldo dari baris DB)
components/ui/rupiah-input.tsx        # RupiahInput ("Rp." + titik ribuan, kursor dijaga), danaDigits, ribuan; dipakai form dana + Kas v2
lib/reimburse-stage.ts                # reimburseStage + REIMBURSE_STAGE + DANA_STEPS: tahap dana (belum/korwil/pusat/keuangan/cair/ditolak), dipakai app asli + demo
  dana/[token]/page.tsx               # Link tanpa login: Korwil PPHTGD / PIC LevelUP Pusat / Keuangan PPHTGD (peran dari token)
components/dana/dana-approval.tsx     # UI link dana: ringkasan, tracker, pratinjau surat, Setujui/Tolak, upload bukti transfer
lib/dana-approval.ts                  # loadDanaByEvent/loadDanaByToken → DanaView (dipakai link, form ALK, review Nasional, cetak surat); countHadirUnik
lib/dana-link.ts                      # newDanaTokens, danaLinkUrl (AUTH_URL), korwilWaText/korwilWaUrl (wa.me)
lib/dana-flow.ts                      # sendDanaGroupNotif (pphtgd → grup WA, isi notif_*_at), danaTelegram, revalidateDana
lib/actions/dana-link.ts              # decideDanaKorwil, decideDanaPic, markDanaCair (auth = token)
lib/pphtgd-notify.ts                  # notifyPphtgdDana: POST pphtgd /api/internal/levelup/dana/notify (Bearer PPHTGD_API_SECRET)
lib/surat-keuangan-data.ts            # buildSuratKeuangan, matchKorwil, KorwilOption (+wa), SURAT_KEUANGAN: data surat murni, aman di server
  verifikasi/[kode]/page.tsx          # Publik: verifikasi Surat Keuangan dari QR TTD (Informasi Dokumen + status penanda tangan)
components/dana/surat-verifikasi.tsx  # SuratVerifikasiPage + SuratVerifikasiTidakAda (dipakai asli + /demo-preview/verifikasi/[id])
lib/surat-verifikasi.ts               # buildSuratVerifikasi(DanaView): isi halaman verifikasi, murni (aman client/demo)
  dashboard/v2/brim/                  # Dashboard BRIM Nasional (PWA kertas, hanya brimnasional@): beranda, event (approve/reject), dana (review pengajuan dana sebelum Korwil, pakai ReimburseListV2Client/ReviewV2Client), artikel (list/baru/[id]/edit/[id]), lainnya (tautan tool legacy)
components/brim-v2/                   # BrimShell (nav 4 tab), beranda, events, artikel-list/form/detail, jodit-editor (jodit-react, dynamic ssr:false), lainnya; paths.ts = BRIM_BASE
lib/brim-auth.ts                      # requireBrimNasionalPage (redirect) + brimNasionalActor (action/route, setActor)
app/artikel/                          # Publik: daftar + [slug] (isi HTML disanitasi, view beacon, like, komentar anonim); landing / punya section Artikel (3 terbaru)
app/api/brim/artikel/upload/          # POST file → WebP Blob artikel/img/ (endpoint upload gambar Jodit; hanya Brim Nasional)
lib/artikel.ts                        # slugify, excerpt, batas panjang, ARTIKEL_BODY (kelas tipografi isi), format tanggal WIB — murni
lib/artikel-html.ts                   # sanitizeArtikelHtml (sanitize-html): https saja, iframe hanya YouTube, tanpa script/handler/data:
lib/artikel-data.ts                   # Baca artikel: publik (try/catch → kosong) + admin (views/like/komentar, grafik 30 hari, statistik Beranda)
lib/actions/artikel.ts                # Admin: saveArtikel, setArtikelStatus, deleteArtikel, uploadArtikelCover, setKomentarHidden, deleteKomentar
lib/actions/artikel-public.ts         # Publik: catatViewArtikel, toggleLikeArtikel, kirimKomentarArtikel (cookie lup_vid, honeypot, jeda 20 dtk)
lib/air-hidup.ts                      # Air Hidup per ANGGOTA: statusAir (kering 40 hari), ringkasKota (rata-rata anggota), tahap, validasi laporan (anggota yang ditandai), hitungNasional; murni
components/air-hidup/                 # Air Hidup UI (props in, callback out): bar, feed, lapor-form, share-card (PNG), beranda-panel + pop-up, pic-dashboard, landing-section
  demo-preview/dashboard/pic/         # Demo: dashboard PIC (userlevel 4) + /lapor; /dashboard/air-hidup = aliran (Core ke atas); /demo-preview/landing = pratinjau landing
components/demo-preview/air-hidup.tsx # Container demo Air Hidup (useAir, AirBerandaDemo); shim: shim/actions/air-hidup.ts (tabel ww_laporan/ww_amin di db.ts)
  dashboard/pic/                      # Dashboard PIC (userlevel 4 saja): bar Air Hidup kota + Pelaporan WW (alat lain Soon) + laporan kotanya; /lapor = form Lapor WW
  dashboard/air-hidup/                # Aliran Air Hidup (semua anggota): penghitung 30 hari + Kabar Terbaru; bar tiap kota hanya LevelUP Pusat
lib/air-hidup-data.ts                 # Baca server (bukan 'use server'): anggotaAir (sesi), daftarAirAnggota (air tiap anggota: absen WW Online + tanda laporan), daftarKotaAir (ringkasan), daftarLaporan, dataBeranda/Pic/Aliran/EditLaporan
lib/actions/air-hidup.ts              # getAirBeranda, kirimLaporanWw + perbaruiLaporanWw (hanya PIC; anggota yang ditandai wajib dari kotanya, dicek di DB), toggleAmin (id dari sesi)
components/air-hidup/screens.tsx      # PicScreen, LaporScreen, AliranScreen, KabarBeranda: data/action/path lewat props, dipakai app asli + /demo-preview
task.md                               # Blocked: approval sampai core
```

## Recent Updates [2026-12-12] (Siap Play Store / TWA)
- **Hapus akun = anonimkan** (keputusan user): `peserta` tetap (id, usercode, userlevel) tapi nama jadi "Akun dihapus", semua data pribadi kosong, `status='suspend'`; `registrasi` + `absen` tetap (Total Hadir, dana, Surat Keuangan tidak berubah), `absen.email` dikosongkan. Dihapus: `auth_users` (kalau juga pengurus hanya `id_peserta` dilepas), kesaksian, feedback_app, pindah_kota, upgrade, beta_akses, ucapan/like/amin, `ww_peserta`, pengumuman aktivasi + ultah miliknya, semua `push_subscription`, foto Blob. `ww_laporan` PIC tetap. Login email menolak email/password kosong + `status='suspend'` (status nullable → pakai OR null). Sesi JWT di perangkat lain tetap hidup sampai habis (isinya anonim). Tanpa kolom/migrasi baru
- `isOurBlob` + `PESERTA_FOTO_PREFIX` pindah ke `lib/profile-photo.ts`; `hapusYatim` di `lib/push/lepas.ts` kini di-export
- Manifest: `id`, `scope`, ikon maskable asli (`public/icons/maskable-*.png`, logo 70% di latar `#950001`), theme/background `#950001`. `public/sw.js` kini mencegat **navigasi saja** → `public/offline.html`; SW didaftarkan dari `PushBridge` untuk semua anggota. `public/.well-known/assetlinks.json` berisi SHA-256 App signing key Play Console (tambahkan upload key kalau perlu sideload)
- Demo: shim `hapus-akun` selalu "Belum tersedia di demo"

## Recent Updates [2026-12-09]
- Fix Scan QR "Browser tidak mendukung scan QR" di Chrome: dulu scanner hanya memakai `BarcodeDetector`, yang **tidak ada** di Chrome Windows/Linux, semua browser iPhone, dan Android tanpa Google Play Services (`getSupportedFormats()` kosong). Sekarang `lib/qr-scan.ts` (`createQrReader`) memakai native kalau mendukung `qr_code`, selain itu **jsQR** (dependensi baru, di-`import()` saat kamera dibuka, frame diperkecil ke 800px, maks 1 decode / 120 ms karena jalan di main thread). Pesan "unsupported" kini hanya kalau `getUserMedia` tidak ada. Berlaku untuk Scan v2 (biasa + Fullscreen), `/alk/scanner`, dan clone demo

## Recent Updates [2026-11-26] (Air Hidup per anggota)
- **Air Hidup sekarang per ANGGOTA, bukan per kota.** Air satu anggota terisi penuh kalau (a) dia **absen di event Online** (`event.jenisevent` Online, tabel `absen`, `id_peserta_int`; event WW Online apa pun, tanpa filter `wwtype`) atau (b) **PIC menandainya di laporan WW** kotanya. Kering di hari ke-40, sama untuk semua. Terakhir minum = yang paling baru dari keduanya (`terakhirMinum`); `statusAir` menghitung hari dari situ. **Tidak ada level/bar per kota** (keputusan user: kota banyak anggota tidak aktif akan selalu tampak kering): fungsi lama `kotaAir` / `urutKotaHaus` diganti `statusAir` / `urutHaus`, tanpa agregat
- **Lapor WW: tanpa angka jumlah, PIC menandai anggota** (checkbox + cari nama + Pilih semua, yang paling haus di atas, tiap baris menampilkan tahap air). `jumlah` di `ww_laporan` = banyaknya anggota yang ditandai (kolom tetap, dipakai kartu/push/bagikan). Tabel baru `ww_peserta` (`id_laporan`+`id_peserta` PK, `created_at` default DB = jam dinding WIB, tanpa model Prisma, raw SQL): **`created_at` baris tanda = hari air anggota itu terisi**. Server hanya menerima anggota dengan `peserta.kotalevelup` = kota PIC (+ yang sudah ditandai saat edit); laporan + tanda satu transaksi. **Edit** laporan: yang baru ditandai terisi hari itu, yang dicoret kehilangan isinya, yang tetap ditandai tidak bergeser (`INSERT IGNORE`)
- Waktu: `absen.timestamp` ditulis Prisma dalam UTC (`+ INTERVAL 7 HOUR` = hari WIB, seperti `ww_laporan.created_at` dulu); `ww_peserta.created_at` diisi default DB (WIB), dibaca langsung tanpa +7. Air mulai penuh di `GREATEST(ww_kota.mulai, DATE(peserta.created_at))`: anggota baru mulai penuh di hari daftar, anggota lama (created_at NULL) di hari mulai kota
- `prod-migrate` → `addedWwPeserta` + **`wwKotaDimulaiUlang`**: saat tabel `ww_peserta` pertama dibuat, `ww_kota.mulai` semua kota diset `CURDATE()` (laporan lama tidak membawa daftar anggota, jadi tanpa ini anggota langsung Kering). Sekali saja. Laporan WW lama tidak mengisi siapa pun
- Beranda: **semua anggota** (bukan lagi Core ke atas) melihat air miliknya (`AirBerandaSaya`, pop-up "Airmu mau kering" per anggota; non-PIC "Ajak PIC-mu" menyalin pesan minta ditandai). Dashboard PIC: hanya **air PIC sendiri** (`PicData.saya`); daftar anggota (`PicData.anggota`) hanya untuk memilih siapa yang ditandai di form Lapor, tidak ditampilkan sebagai daftar air. Aliran: hanya penghitung 30 hari (anggota unik yang minum + jumlah kotanya) + laporan; tanpa bar per kota, juga untuk Pusat. Kartu laporan tidak menampilkan nama yang ditandai, hanya jumlah
- Push "Airmu mau kering" kini ke **anggota itu sendiri** (bukan PIC kota): kunci `air:{tahap}:{id}:{sejak}`, tap → `/dashboard`. Anggota yang ditandai tidak dikabari push khusus (belum dibuat)
- Demo: seed kota 12 (semua anggota demo): Core/Squad/Jonathan/Priska ditandai 31 hari lalu = Haus, Esra/Vino/Andre/Nadia/Kevin 62 hari lalu = Kering, Stefani absen WW Online = Melimpah; absen WW Online di demo mengisi air (`DbAbsen.hari` ikut Simulasi waktu). Anggota baru hasil daftar demo mulai dari hari mulai kota (beda dari produksi). Kunci localStorage `v11`. Cek: `npx tsx lib/air-hidup.check.ts`

## Recent Updates [2026-11-24] (Deploy dev + production)
- **Push ke `main` = deploy DEV, bukan production lagi.** Production hanya dari tag `release-v*` (tag lama sampai `release-v1.3.4` sudah ada, rilis berikutnya `release-v1.3.5` dst; `git tag release-v1.3.5 && git push origin release-v1.3.5`). Satu workflow `deploy-vps.yml`, satu VPS + runner `sisko`; antrean (concurrency) per target. Run workflow manual: branch main = dev, tag = production (rollback = jalankan dari tag lama; file compose tetap yang terbaru, image ikut tag lama)
- Dev: `/var/www/sisko-levelup-dev` (git clone terpisah, `.env.dev` hanya di VPS), `docker-compose.dev.yml` (project `sisko-levelup-dev`, `127.0.0.1:38418` → cloudflared host `dev.levelupgen.com`, `mem_limit` 768m supaya dev tidak menjatuhkan production di VPS 3.8 GB). Production tetap `/var/www/sisko-levelup` + `docker-compose.yml` + `.env.production`. prod-migrate jalan di kedua target (dev = DB `levelupgen-dev`), jadi migrasi selalu dicoba di dev dulu
- Image: main → `:<sha>` + `:dev`. Rilis → **promosi** image `:<sha>` yang sama dari GHCR (`imagetools create`, tag `:latest` + `:release-vX`), tanpa build ulang; belum ada (commit tengah dari satu push, tag sebelum build main selesai) → build biasa. Image tidak bergantung env (tidak ada `NEXT_PUBLIC_*`), jadi satu image untuk dua target
- Dev memanggil **pphtgd-dev**, bukan pphtgd.org: `PPHTGD_API_URL=http://host.docker.internal:8080` (`extra_hosts: host-gateway` di compose dev; tidak join network `pphtgd-dev_default` karena deploy pphtgd-dev `compose down` tiap push), `PPHTGD_API_SECRET` = `LEVELUP_API_SECRET` di `.env.dev` pphtgd-dev (GitHub secret `ENV_DEV` repo pphtgd-official). pphtgd tidak memanggil balik sisko. `EVENT_APPROVAL_OBSERVER_GROUP_ID` kosong di pphtgd-dev = notif dana dijawab 200 tapi WA tidak dikirim (link diambil dari review Nasional)
- **Cron push dev mati** (profile `cron`) kecuali variable repo `DEV_PUSH_CRON=true`: `.env.dev` memakai VAPID, Telegram, Blob yang **sama dengan production**, jadi kalau DB dev berisi salinan `push_subscription` production, push dari dev sampai ke anggota sungguhan. Aktifkan cron hanya setelah dev punya VAPID sendiri. Aksi lain di dev (approve event, dana, ganti foto) tetap bisa mengirim Telegram / menghapus blob production selama `.env.dev` belum punya Telegram + Blob sendiri

## Recent Updates [2026-11-24]
- **Ringkasan harian LevelUP Pusat** (level 5): satu baris `pengumuman` per hari (`target_tipe='ringkasan'`, `target_nilai=yyyy-mm-dd`, `pastikanBarisRingkasan`, tidak tampil di daftar admin) berisi **Acara hari ini** + **Ulang tahun** (maks 15 baris per bagian), plus satu push ke Pusat yang membukanya. Job `ringkasan` (jendela 07-12 WIB) menggantikan `acara-hari-ini` dan tidak dibuat kalau acara + ulang tahun kosong. Pusat **tidak lagi** melihat baris ulang tahun per orang (`bolehLihatUltah` level >= 5 = false, kecuali dirinya sendiri) dan tidak dapat push ulang tahun gabungan teman. Isi baris diperbarui kalau fungsi dipanggil lagi di hari yang sama, tapi job hanya jalan sekali per hari (kunci `ringkasan:{tgl}`), jadi acara yang baru disetujui setelah tick pagi tidak masuk

## Recent Updates [2026-11-24] (Air Hidup)
- **Lapor = penuh** (keputusan user): air kota terisi di **hari laporan dikirim** (WIB), bukan tanggal WW. `daftarKotaAir` memakai `MAX(created_at) + 7 jam` (created_at ditulis Prisma dalam UTC; `kirimLaporanWw` kini mengisinya eksplisit), jadi `KotaAir.terakhir`/`hariLapor` ("Terakhir minum") = hari lapor. Laporan WW lama pun mengisi penuh; edit laporan tidak mengisi ulang (created_at tetap). Demo: `DbWwLaporan.dikirim` = hari demo saat lapor (ikut Simulasi waktu), seed/data lama jatuh ke `tanggal`
- Sesudah Kirim Laporan: pop-up **"Airmu terisi kembali!"** (`TerisiPopup` di `lapor-form.tsx`): bar naik dari level sebelum lapor (`levelAwal`, dikunci saat form dibuka karena `router.refresh()` membuat level jadi 100%) ke 100%, lalu Bagikan Kartu / Selesai. Pesan lama "WW ini sudah lama, bar tidak berubah" dihapus
- **Bagikan** di tiap kartu laporan (tombol ikon di sebelah Amin + tombol di sheet detail) untuk semua anggota: `ShareSheet` dengan foto Blob (Vercel Blob mengirim `Access-Control-Allow-Origin: *`, jadi html-to-image bisa menggambar). `fmtTanggal` pindah ke `lib/air-hidup.ts` (masih di-export ulang dari `feed.tsx`) supaya feed ↔ share-card tidak saling impor
- **Isi laporan WW boleh panjang**: `AIR_ISI_MAX` 280 → 2000 (`lib/air-hidup.ts`), kolom `ww_laporan.isi` VARCHAR(280) → TEXT (`prod-migrate` → `wwLaporanIsiText`, idempotent; **jalankan sebelum PIC menulis > 280 karakter**, kalau belum INSERT gagal "Data too long"). Kartu laporan (Beranda, Aliran, dashboard PIC) tetap pendek: `line-clamp-3` (permintaan user); ketuk foto / teks membuka sheet detail berisi cerita lengkap, foto, Amin, Bagikan. Label **Baca selengkapnya** hanya muncul kalau teks benar-benar terpotong (diukur `ResizeObserver`). Kartu bagikan PNG memakai `pratinjauIsi` (`AIR_ISI_PRATINJAU` = 280 karakter, dipotong di batas kata + …). Landing tetap `line-clamp-3`

## Recent Updates [2026-11-22]
- **Dashboard PIC + Air Hidup naik ke produksi** (sebelumnya hanya `/demo-preview`). `/dashboard/pic` + `/dashboard/pic/lapor` hanya userlevel 4 (level + kota dibaca dari DB di server, bukan dari sesi; Core dst diarahkan ke `/dashboard`, `kirimLaporanWw` menolak non-PIC). Beranda: panel bar + pop-up "Airmu mau kering" untuk Core ke atas, **Kabar Terbaru** + Amin untuk semua level (dimuat terpisah lewat `getAirBeranda`: gagal baca = Beranda tetap jalan). `/dashboard/air-hidup` untuk semua anggota. Alat PIC Anggota/Event/Kesaksian tetap Soon. **Alirkan ke kota lain dihapus** (permintaan user), landing `/` belum diubah
- Tabel `ww_laporan` (model Prisma, tercatat di app_log), `ww_amin` + `ww_kota` (raw SQL), dibuat `prod-migrate` (`addedWwLaporan/Amin/Kota`). **`ww_kota.mulai`** = hari kota masuk sistem (`INSERT IGNORE … CURDATE()` tiap prod-migrate): semua kota mulai **penuh** di hari rilis lalu turun 40 hari; laporan PIC lebih baru menggantikannya (`kotaAir(…, mulai)`: `sejak = max(laporan terakhir, mulai)`; teks "Terakhir minum" memakai `hariLapor`, tanpa laporan = "belum ada laporan"). WW bertiket tidak mengisi air, hanya laporan PIC
- Foto laporan: dikecilkan di browser (`shrinkPhotoForUpload`), WebP + EXIF dibuang di server, Blob `artikel/ww/` (`putArtikelImage` kind `ww`), dihapus kalau simpan gagal. Laporan kembar (PIC + tanggal + isi + jumlah sama) ditolak. Amin ditulis raw SQL; angka tampil berubah seketika lalu diganti angka server. Pop-up tertutup disimpan per HP per akun di localStorage `levelup-air-popup:{p<id>}` = `{tahap}:{sejak}` (muncul lagi di siklus/tahap baru)
- **Push "Airmu mau kering"** (hanya PIC): job `air` di `lib/push/jobs.ts`, jendela 09-12 WIB, kunci `air:{tahap}:{kota}:{sejak}:{peserta}` (sekali per tahap per siklus per PIC), berhenti di hari ke-69 (`AIR_PUSH_MAX_HARI`) supaya pembersihan `push_kirim` 90 hari tidak mengulang. Tap → `/dashboard/pic`. Sisa backlog: push kabar kota lain + ringkasan Pusat
- Demo: `air-hidup` masuk `SHIM_ACTIONS` generator (Beranda asli sekarang sudah memuat Air Hidup, patch demo-only dihapus); shim memakai nama/bentuk yang sama dengan action asli, layar demo = `screens.tsx`. Kunci localStorage `v10`; Reset juga membersihkan pop-up Air Hidup; Simulasi waktu memuat ulang halaman. Cek: `npx tsx lib/air-hidup.check.ts`, `npx tsx lib/push/rules.check.ts`
- Jalankan **prod-migrate** (otomatis di deploy-vps.yml) sebelum fitur dipakai; PIC baru bisa melapor setelah tabel ada

## Recent Updates [2026-11-21]
- **Ulang tahun di halaman Pengumuman**: dulu hanya push, jadi daftar notifikasi kosong. Sekarang satu baris `pengumuman` (`target_tipe='ultah'`, `target_nilai="{id}:{yyyy-mm-dd}"`, dibuat idempotent oleh `pastikanBarisUltah`, tidak tampil di daftar admin) per orang per hari. Hak lihat dihitung saat dibaca (`bolehLihatUltah`, aturan sama dengan penerima push: Pusat semua, PIC sekota + PIC lain, level 0-3 sekota; `PembacaPengumuman.level` baru). Yang berulang tahun melihat ucapan otomatis LevelUP Pusat (`teksUltahDiri`, dibuat saat dibaca, bukan disimpan) + section **Ucapan dari teman-teman kotamu**; teman sekota melihat form Ucapkan selamat (chip cepat + teks maks 200)
- Cron: grup `ultah-diri:{tgl}:{id}` per orang (baris + push ke yang berulang tahun, juga yang belum aktifkan notifikasi), lalu grup `ultah:{tgl}` lama (push gabungan ke teman, tap → `/dashboard/pengumuman`). Tanggal lahir yang diisi setelah tick pagi tetap diproses; push gabungan teman tidak (kuncinya sudah terpakai). `Grup.pesan(tulis)`: dry run tidak menulis DB
- Tabel `ultah_ucapan` (satu ucapan per orang per baris, kirim ulang = ganti), raw SQL, dibuat `prod-migrate` (`addedUltahUcapan`): **panggil prod-migrate sebelum fitur dipakai**, kalau belum ada daftar ucapan kosong + kirim gagal. Action `kirimUcapanUltah` (`lib/actions/ultah-ucapan.ts`): id pengirim dari sesi, baris harus boleh dilihat, tidak untuk diri sendiri. Demo: shim `ultah-ucapan` selalu "Belum tersedia"
- **Ucapan ulang tahun terkirim ke yang berulang tahun lewat push** (`kirimUcapanUltah`, hanya ucapan baru, tag `ultah-ucapan-{id}` menggantikan yang lama). **Suka ❤️** (emoji, bukan ikon; `sukaiUltah`, tabel `ultah_like`, `id_target` 0 = postingan): teman menyukai postingan (jumlah terlihat), hanya yang berulang tahun yang menyukai ucapan, pengirimnya dapat push "{nama} menyukai ucapanmu" dan melihat "❤️ {nama} menyukai ini"
- **Emoji ditolak MySQL kalau kolom bukan utf8mb4** ("Incorrect string value" → form ucapan "Gagal mengirim"; chip ucapan + judul baris ulang tahun berisi emoji). Tabel `ultah_*` dibuat utf8mb4 eksplisit, dan `prod-migrate` mengonversi `pengumuman` + `ultah_ucapan` kalau ada kolom non-utf8mb4 (`utf8mb4Dikonversi`). Tabel baru yang menyimpan teks bebas: tulis `DEFAULT CHARSET=utf8mb4`
- **Hapus semua** (lonceng + `/dashboard/pengumuman`, tap dua kali): menyembunyikan pengumuman sampai id terbaru saat ini di HP itu saja (`useBersih`, localStorage `levelup-pengumuman-bersih:{pembaca}`), bukan menghapus di DB (pengumuman milik bersama). Yang baru masuk setelahnya tetap muncul; detail lewat tap notifikasi tetap terbuka

## Recent Updates [2026-11-20]
- **Web Push (iOS + Android)**: Profil → **Notifikasi HP** (+ kartu **Aktifkan notifikasi** di Beranda, Lainnya Sekretariat / BRIM Nasional, tab Pengaturan BRIM Kota). iOS hanya mengizinkan push untuk app yang dipasang ke Layar Utama (iOS 16.4+): di tab Safari kartu menampilkan langkah Bagikan → Tambah ke Layar Utama, di browser iOS lain "buka di Safari". Izin harus diminta sinkron di dalam tap (`Notification.requestPermission()` sebelum `await` apa pun), jangan dipindah setelah fetch. Tiap push wajib `showNotification` (iOS mencabut izin kalau ada push tak tampil)
- **Badge ikon dihitung di HP** (seperti pphtgd): SW +1 per push (Cache Storage `push-badge`) lalu `setAppBadge`, di-reset saat app tampil (`PushBridge`). Tanpa tabel inbox, angka bisa beda antar HP; lonceng Beranda tetap Soon. Android: notifikasi biasa (Badging API belum jalan di Android)
- Tabel `push_subscription` (satu baris per endpoint, `id_peserta` + `id_pengurus` nullable: satu HP bisa membawa sesi peserta DAN pengurus) + `push_kirim` (kunci dedup, `INSERT IGNORE`), dibuat `prod-migrate`, **tanpa model Prisma**: semua baca/tulis raw SQL supaya `app_log` tidak kebanjiran. Cookie httpOnly `push_sub` = id baris perangkat; logout melepas sesinya (`lib/push/lepas.ts`, baris tanpa sesi dihapus). Cookie pengurus hanya 8 jam, jadi `id_pengurus` bisa basi sampai logout / sync berikutnya
- Penerima: **event baru** (setelah Sekretariat + BRIM Nasional keduanya approve, sekali per event): level 0-4 event kotanya + cabang 0 (nasional hanya Core ke atas, `pesertaLihatEvent` meniru `listEvents`), level 5 semua, pengurus kota event "sudah tayang". **Ulang tahun** (cron 07-12 WIB, satu push per hari; 0-3 sekota, PIC sekota + PIC kota lain, Pusat semua dengan nama kota; `tgllahir` teks campuran ISO / d/m/yyyy, 29 Feb → 28 Feb). **Pengingat** H-1 (18-21 WIB), hari-H (2 jam sebelum mulai), absen online dibuka: pendaftar `confirmed`; PIC dapat semua event kotanya; Pusat dapat ringkasan "Acara hari ini" 06-10 WIB. **Pengurus pusat**: padanan semua alert Telegram (`pushAlert`); **pengurus kota**: Dibuat / Diedit / Diajukan event kotanya + feedback Sekretariat / BRIM (`pushFeedbackKota`, urgency high). Pelaku tidak dikirimi. Registrasi nasional memakai `tag: reg-{idEvent}` (satu notifikasi per event, bukan satu per pendaftar)
- **Notifikasi percobaan**: tiap kali pengguna menekan **Aktifkan** (bukan sync otomatis saat app dibuka, bukan login ulang), `simpanPush(input, { uji: true })` membuat **pengumuman pribadi** (`kirimPengumumanAktivasi`, `target_tipe='aktivasi'`, target peserta itu, atau pengurus itu kalau HP hanya membawa sesi pengurus) lalu push ke HP itu saja (`kirimKeIdSub`), tap = halaman pengumumannya. Pengumuman aktivasi muncul di lonceng + daftar anggota, tidak di daftar admin `/pengumuman`: "Selamat Fitur Notifikasi LevelUP telah berhasil diaktifkan, Semangat Melayani Selalu di LevelUP - {nama}" (`pesanAktif` di `lib/push/target.ts`; nama peserta, atau nama pengurus kalau hanya sesi pengurus). Kartu Beranda + sheet Notifikasi HP menampilkan apakah percobaan terkirim
- **Cron**: tidak ada scheduler sebelumnya. Service `cron` di `docker-compose.yml` (image sama dengan app, `node -e` loop 15 menit → `POST http://app:38417/api/internal/push-cron`, Bearer `PUSH_CRON_SECRET`). Jendela jam WIB tiap job + `push_kirim` = tick telat / dobel aman. `?dry=1` hanya menghitung penerima
- **Wajib sebelum push jalan di produksi**: `npx web-push generate-vapid-keys`, isi `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT=mailto:…` (wajib untuk Apple), `PUSH_CRON_SECRET` di `.env.production` VPS. Kunci publik dibaca runtime lewat `getPushConfig` (bukan `NEXT_PUBLIC_*`: image di-build di GitHub tanpa env produksi). **Jangan ganti VAPID** setelah dipakai (semua langganan mati). Env kosong = `console.error` sekali + push mati, tanpa default
- Preview + produksi satu DB: jangan jalankan `push-cron` dari lokal / preview (bisa memicu push ke anggota sungguhan dan memakai kunci dedup). Dev lokal: VAPID + DB sendiri
- Demo: `components/pwa/push.tsx` ikut generator (`clone/pwa/push.tsx`), shim `push` mengembalikan `publicKey: null` → "Belum tersedia"; `PushBridge` tidak aktif di `/demo-preview`
- `NASIONAL_MIN_USERLEVEL` pindah ke `lib/event-cabang.ts` (file `'use server'` tidak boleh meng-export const). Cek: `npx tsx lib/push/rules.check.ts`
- Backlog (`backlog.md`): push dana per step ke ALK Kota, push Air Hidup + Kabar Terbaru (Air Hidup masih demo-only)
- **Pengumuman (admin `/pengumuman`, mirip `/pusat/announcements` pphtgd)**: gerbang password env `PENGUMUMAN_PASSWORD` (cookie HMAC 8 jam, pola `lib/logs-auth.ts`; kosong = tertutup), tanpa login pengurus. Desktop-first (lebar 6xl, tetap responsif), gaya kertas. Tiga halaman: **Daftar Pengumuman** (`/pengumuman`, statistik + tabel + tombol **Buat Pengumuman**), **Buat** (`/pengumuman/baru`, form kiri + pratinjau notifikasi iPhone/Android kanan; `?anggota=1,2` mengisi penerima awal), **Pengguna Aktif** (`/pengumuman/pengguna`: siapa saja yang mengaktifkan notifikasi, filter nama/kota/jenis, platform dari user agent, "Terakhir buka app" = `push_subscription.updated_at` yang disentuh tiap sync). Penerima **gabungan** (union): Semua (termasuk perangkat pengurus; klik dua kali), beberapa kota, beberapa anggota (dropdown cari "Nama - Nama kota"), beberapa nomor HP (`nomorInti` di `lib/push/target.ts`)
- **Halaman pengumuman anggota**: `/dashboard/pengumuman` (daftar, lonceng Beranda) + `/dashboard/pengumuman/{id}` (judul, gambar utuh seperti flyer, isi lengkap, tombol tautan kalau ada). Tautan notifikasi kosong = buka halaman ini (seperti `#ann-{id}` pphtgd). Isi maks 1000 (`MAKS_ISI`), notifikasi hanya membawa 180 karakter awal. Hak lihat dari `pengumuman.target_json` `{semua, kota[], peserta[]}`: semua = semua anggota + pengurus; kota = anggota kota itu (termasuk yang baru aktif belakangan); peserta = dipilih langsung / lewat nomor. Cookie admin `/pengumuman` boleh membuka semuanya. Baris disimpan dulu (id untuk link), push dikirim, lalu hitungan diperbarui. Tabel `pengumuman` (prod-migrate, raw SQL)
- **Lonceng Beranda = modal Pengumuman** (seperti pphtgd): `PengumumanBell` memuat `getPengumumanSaya` (muat ulang saat app tampil), angka merah = belum dibaca, modal berisi daftar (belum dibaca: latar kuning + titik merah) + **Tandai dibaca** (semua) + "Lihat semua". Ketuk = ditandai dibaca lalu buka halaman. Status dibaca **per HP per akun di localStorage** `levelup-pengumuman-dibaca:{p<id>|g<id>|admin}` (`useDibaca`, `useSyncExternalStore`), sama dengan pphtgd; membuka halaman detail (mis. dari tap notifikasi) ikut menandai dibaca. Angka badge ikon app tetap aturan lama (reset saat app dibuka)
- Fix: rilis web push pertama sudah membuat tabel `pengumuman` versi awal (tanpa `target_json`, `isi` VARCHAR(255), `url` default `/dashboard`), dan `ensureTable` tidak mengubah tabel yang ada → daftar pengumuman anggota kosong (query error) dan kirim pengumuman gagal di INSERT. `prod-migrate` kini menyusulkan `target_json`, mengubah `isi` ke TEXT, default `url` ke '' dan mengosongkan `url='/dashboard'` di baris lama (`addedPengumumanTargetJson`, `pengumumanIsiText`, `pengumumanUrlDefault`, `pengumumanUrlBackfill`)
- **Waktu**: server MySQL berzona **WIB** (`@@system_time_zone`), jadi kolom `DEFAULT CURRENT_TIMESTAMP` berisi jam dinding WIB, tapi driver (adapter-mariadb) membacanya sebagai UTC → tampil +7 jam (mis. 21.13 jadi 04.13 besoknya). Tabel push/pengumuman (diisi raw SQL + default DB) dibaca lewat `UNIX_TIMESTAMP(kolom)` = epoch yang benar, lalu ditampilkan dengan `<Waktu ms>` (`components/pwa/waktu.tsx`) di **zona HP/laptop pembaca** (WIB/WITA/WIT; render server pakai WIB). Baris yang ditulis model Prisma (`@default(now())`, nilainya dari Prisma dalam UTC) tidak kena. Kolom DATETIME baru yang diisi default DB: baca dengan `UNIX_TIMESTAMP`, jangan langsung `created_at`
- Tombol lihat password: `PasswordInput` (`components/ui/password-input.tsx`) di `/admin` dan `/logs/login`; `/pengumuman` versi gaya kertas. `/login` dan sheet pengurus di Profil sudah punya sejak dulu

## Recent Updates [2026-11-16]
- Form Monitoring Teknis: kolom baru **Total Hadir** (kolom J, setelah Absensi SISKO) = peserta unik di tabel `absen` per event (bukan registrasi; multi-sesi tidak dihitung dobel, sama dengan `countHadirUnik`). Kolom ID tersembunyi pindah P → Q. Tab lama dimigrasi otomatis oleh `migrateLayout_` di Apps Script; **paste ulang `scripts/monitoring-sheet.gs`** ke spreadsheet, lalu Run `syncSisko`

## Recent Updates [2026-11-13]
- **Fix VA-001 (BOLA) pentest**: Server Action anggota yang menerima `idPeserta` dari client dulu tanpa cek pemilik, jadi anggota login bisa membaca/mengubah data anggota lain dengan mengganti id (`updatePesertaProfile`, `getPesertaById`, `getMemberCardForPeserta`, `createRegistrasi`, `findRegistrasiId`, `findRegistrasiMine`, `getRegistrasiByPeserta`, `getRegistrasiDetail` lewat `id_registrasi`). Sekarang semua lewat `lib/peserta-session.ts`: pembaca → `null`/`[]`, penulis → throw kalau id ≠ sesi. Signature tidak berubah (halaman + demo shim tetap). Aturan: action baru yang menerima id anggota wajib pakai helper ini, atau jangan terima id sama sekali (pola `updateFotoPeserta`)
- Belum diubah (di luar VA-001): `updatePesertaProfile` masih menerima `kotalevelup` untuk alur `/daftar`, jadi anggota bisa mengganti kotanya sendiri lewat action ini tanpa approval pindah kota

## Recent Updates [2026-11-12]
- **CI/CD ke VPS**: `.github/workflows/deploy-vps.yml`, push ke `main` (atau Run workflow manual) = deploy production di VPS (alasan pindah: Vercel kena limit Fluid Active CPU). Runner self-hosted khusus repo ini di `~/actions-runner-sisko` (label `sisko`; runner `~/actions-runner` milik pphtgd-official, tidak bisa dipakai repo lain). Deploy di tempat, `/var/www/sisko-levelup`: `git merge --ff-only` (gagal kalau ada perubahan lokal yang bentrok, tidak menimpa) → `docker compose pull app` → `up -d --wait` (healthcheck `/login`) → prod-migrate dipanggil dari dalam container → prune image. Image TIDAK di-build di VPS: job `build` (runner GitHub `ubuntu-latest`) build + push ke `ghcr.io/kristiansntsdev/sisko-levelup` (tag `<sha>` dan `latest`), job `deploy` (runner `sisko`) login GHCR pakai `GITHUB_TOKEN` (tanpa PAT, kredensial di folder temp runner) lalu pull tag `IMAGE_TAG=<sha>`. `docker-compose.yml` pakai `image:` (default `latest`), tanpa `build:`
- `.env.production` hanya ada di VPS, tidak dari secret GitHub; workflow gagal di awal kalau kosong. Tanpa container cloudflared: app dibuka di `127.0.0.1:38417` dan dilayani cloudflared milik host (service systemd, published route → `http://localhost:38417`), jadi tidak perlu `TUNNEL_TOKEN`. Workflow Vercel (`preview.yml`, `production.yml`) masih jalan berdampingan
- VPS 3.8 GB tanpa swap dan berbagi dengan pphtgd production: build Next.js di sini kehabisan RAM (`failed to execute bake: signal: killed`), makanya build dipindah ke runner GitHub + GHCR. Jangan `docker compose build` di VPS

## Recent Updates [2026-11-10]
- **Air Hidup + Dashboard PIC (DEMO SAJA, belum ada di produksi)**: PIC (userlevel 4) cukup **Lapor WW** (tanggal, jumlah orang, satu kalimat "apa yang kalian terima?", foto opsional) tanpa event/tiket/approval/minimum peserta. Tiap LevelUP Kota punya satu bar air: laporan = penuh, turun linear, **kering di hari ke-40, sama untuk semua kota** (ritme WW tiap kota bebas). Tahap: Melimpah 0-6, Segar 7-29, Haus 30-39 (merah), Kering 40+, "Belum pernah minum" (netral, tanpa pop-up). Pop-up "Airmu mau kering" sekali per tahap per akun: PIC → **Lapor WW**, Core → **Ajak PIC-mu** (salin pesan). Panel bar + pop-up di Beranda hanya Core ke atas; **Kabar Terbaru** (3 laporan WW terbaru + tombol Amin) tampil di Beranda **semua anggota, level apa pun**, dan `/dashboard/air-hidup` terbuka untuk semua (bar air tiap kota hanya Core ke atas). Landing hanya counter + Kabar Terbaru, tanpa bar per kota
- Setelah lapor: **Bagikan Kartu** (PNG `html-to-image`, pola `kas.tsx`), **Alirkan ke kota lain** (kota terhaus dulu), Amin per laporan di feed `/dashboard/air-hidup`, penghitung nasional 30 hari. Kosakata: **Air Hidup** (Yoh 4:14, 7:37-38); jangan pakai "sumur"/"timba"
- **Hanya `/demo-preview`** karena preview + produksi satu DB: tidak ada tabel/Prisma/prod-migrate/route asli, `/` dan `app/dashboard/page.tsx` tidak diubah. Beranda demo disisipi `<AirBerandaDemo />` lewat PATCH di `scripts/gen-demo-preview.mjs`. Akun demo baru **PIC** (Esra Londa, level 4); tab DEMO punya Simulasi waktu Air Hidup (+1/+7/+30 hari) dan tautan `/demo-preview/landing`. Kunci localStorage `v8`. Cek: `npx tsx lib/air-hidup.check.ts`. Belum: laporan menyalakan bar otomatis dari WW event bertiket, pokok doa

## Recent Updates [2026-11-10]
- Telegram notif **Absen** event nasional (`id_cabang=0`, termasuk WW Online) dihapus dari `recordAbsen`: dulu tiap scan / absen online = 1 pesan. Notif Registrasi, Pengajuan Tiket, dan Tiket Disetujui tetap dikirim (sengaja)
- **Event Online pakai link tiket**, bukan link absen: `eventEntryPath(id)` selalu `/join/{id}` (Link di Detail Event, `linkevent` saat buat/edit, QR Join v2 + legacy). `/join` tidak lagi redirect event Online ke `/absen`; member Get Ticket → My Tickets → absen dari tombol **Absen Event** di tiket. QR absen sekali-scan dihapus (pilihan user); route `/absen/{id}` tetap hidup untuk QR/flyer lama. `linkevent` lama `…/absen/{id}` diganti `…/join/{id}` oleh `prod-migrate` (`linkeventJoinBackfill`, idempotent)

## Recent Updates [2026-11-10]
- **Review Sekretariat & BRIM Nasional sebelum Korwil** (pengajuan dana): alur kini ALK Kota → **Sekretariat & BRIM Nasional** (keduanya wajib setuju, urutan bebas) → Korwil PPHTGD → PIC LevelUP Pusat → Keuangan PPHTGD. Stage baru `review` di `lib/reimburse-stage.ts` (label "Review Nasional"; `reimbursePic` = pihak yang belum memutuskan; `DANA_STEPS` 5 langkah, `DANA_DONE` = index cair). Salah satu menolak → `ditolak` (oleh Sekretariat/BRIM Nasional), ALK Kota perbaiki + Ajukan ulang
- Kolom baru `reimburse.approvesekre/notesekre/approvebrim/notebrim` (VARCHAR, default '') + `reimburse_approval.sekre_at/brim_at`. `prod-migrate` → `addedReimburseSekre/Brim` + **backfill sekali** `'1'/'1'` untuk semua baris `ajukan` yang sudah ada (link Korwil-nya sudah terkirim, jangan ditahan), `addedApprovalSekreAt`. Field sudah di `schema.prisma` dalam rilis yang sama (dana pages error beberapa detik sampai prod-migrate selesai; hindari dengan memanggil prod-migrate dari preview dulu)
- Submit ALK Kota mereset kedua review (token tetap dibuat ulang); form tetap bisa diedit selama review/korwil, simpan = review mulai lagi. Kartu **Kirim ke Korwil** baru muncul setelah keduanya setuju (sebelumnya kartu "Menunggu review"). `decideDanaKorwil` menolak kalau belum lolos review (where `approvesekre='1' AND approvebrim='1'`)
- Sekretariat Nasional: Approve/Tolak di `/dashboard/v2/kota/alk/reimburse/{id}` (`decideDanaSekretariat`), filter default **Perlu Review**, todo Beranda + badge tile Reimburse (`countPendingDanaReview('sekre')`). BRIM Nasional: `/dashboard/v2/brim/dana` + `/dana/{id}` (`decideDanaBrim`, tanpa link /dana, tanpa kirim ulang notif, tanpa Cetak Surat), tile + menu Approval Dana di Beranda, baris di Lainnya. ALK Kota: todo "n pengajuan dana siap dikirim ke Korwil" (`countDanaSiapKorwil`, hanya yang `sekre_at` + `brim_at` terisi)
- Keputusan review membawa `versi` = hash `token_korwil` (`reviewVersi`): ALK Kota ajukan ulang di antara buka halaman dan klik → ditolak "sudah diubah". Tulis kondisional + dibaca ulang di transaksi supaya Telegram "Disetujui Sekretariat & BRIM" hanya sekali. Telegram langkah review punya tombol ✅ Review Sekretariat / ✅ Review BRIM (hanya pihak yang belum)
- `/dana/{token}` tracker 5 kolom (label pendek "Review Nasional"). Demo: step Review di Status Pencairan + simulasi Sekretariat lalu BRIM (`simulasiReview`), seed pengajuan kedua = Sekretariat sudah setuju, BRIM menunggu; kunci localStorage `v6`

## Recent Updates [2026-11-10]
- Cari alamat di form event + Lokasi Scan pindah ke **Places API (New)**: `attachPlaceSearch(input, onPick)` di `lib/google-maps.ts` (`AutocompleteSuggestion` + `toPlace().fetchFields`, session token, daftar saran `fixed` di `<body>`, teks saja, panah/Enter/Esc, Enter tidak submit form). `google.maps.places.Autocomplete` lama memanggil Places API legacy yang tidak bisa diaktifkan di project GCP `sisko-levelup` (tertutup untuk customer baru sejak 2025-03-01) → `REQUEST_DENIED`. Input tetap milik app (state React + gaya kertas); `PlaceAutocompleteElement` tidak dipakai karena mengganti input dengan shadow DOM
- Key `GMAPS_API_KEY` (nama "Maps"): API restrictions wajib **Maps JavaScript API + Places API (New)**, website `https://www.levelupgen.com/*`, `https://levelupgen.com/*`, `https://sisko-v2.vercel.app/*`, `http://localhost:3000/*`. Error console: `RefererNotAllowedMapError` = domain belum di daftar, `ApiTargetBlockedMapError` = API belum dicentang. `google.maps.Marker` deprecated tapi tetap jalan (belum diganti)

## Recent Updates [2026-11-09]
- **Dashboard BRIM Nasional v2** di `/dashboard/v2/brim` (`pengurusDest(divisi, username)`: brim + `isNasionalBrim` → v2, BRIM kota tetap `/dashboard/kota/brim`). Tab Beranda / Event / Artikel / Lainnya, gaya kertas seperti Sekretariat (`BrimShell` memakai `PAPER_VARS` yang kini di-export dari `alk-v2/shell.tsx`). Event = daftar semua event + filter Belum Approve (default) / Ditolak / Sudah Approve / Seluruh Kota / Khusus, halaman approve memakai `EventApproveV2Client role="brim"` (prop baru `qa` untuk QA flyer + berita acara). Flyer Generator, Flyer WW JFE, Dokumentasi, Logo masih lewat dashboard lama (tautan di Lainnya). Link Telegram approve Brim → v2; halaman approve legacy tetap hidup
- **Artikel halaman depan**: tabel baru `artikel` (isi = HTML Jodit, status draft/published, slug unik, dikunci setelah pertama terbit), `artikel_view` (per artikel per hari WIB), `artikel_like` (per visitor), `artikel_komentar` (`hidden` = disembunyikan BRIM). `prod-migrate` → `addedArtikel*` (tabel baru saja, aman satu rilis). Sebelum migrasi jalan `/` dan `/artikel` tetap render (baca publik try/catch → kosong)
- Like + komentar **tanpa login**: visitor = cookie httpOnly `lup_vid` (UUID, 1 tahun). Komentar langsung tampil, honeypot `website`, jeda 20 detik per visitor/IP (`ip_hash` = sha256(IP + AUTH_SECRET)), teks polos (tidak dirender sebagai HTML); BRIM bisa Sembunyikan/Tampilkan/Hapus di detail artikel. View + like ditulis lewat raw SQL (`INSERT … ON DUPLICATE KEY UPDATE`, `INSERT IGNORE`) supaya tidak membanjiri `app_log` (extension audit melewati raw query); client mengirim view maksimal 1x per browser per hari (localStorage)
- Editor **Jodit** (`jodit-react` + `jodit` langsung sebagai dependensi: CSS-nya diimpor dari `jodit/es2021/jodit.min.css`, tidak bisa lewat dependensi transitif di pnpm). Dimuat `next/dynamic` `ssr:false`, config di `useMemo`, isi dibaca lewat ref (bukan state) supaya tidak render ulang tiap ketikan. Upload gambar → `/api/brim/artikel/upload` (WebP 1600px, Blob `artikel/img/`); cover lewat `uploadArtikelCover` (`artikel/cover/`). `convertProfilePhoto` dapat parameter `maxEdge` (default 800, caller lama tidak berubah)
- HTML disanitasi **setiap simpan** (`lib/artikel-html.ts`), bukan saat render: hanya https, iframe hanya YouTube `/embed/`, `data:` dibuang, style hanya `text-align`/warna. Cek: `npx tsx lib/artikel.check.ts`
- Tipe global Jodit memetakan `svg` → `HTMLElement` di `HTMLElementTagNameMap`; `querySelector('svg')` perlu generik eksplisit (`querySelector<SVGSVGElement>('svg')`, sudah diperbaiki di `pemuridan/story-player.tsx`)
- Demo: tidak ada layar BRIM/artikel; clone `alk-v2/shell.tsx` disinkronkan via generator

## Recent Updates [2026-11-09]
- **Kas Kota v2: Unduh laporan Gambar** di samping Excel (label "Unduh laporan · semua transaksi / event ini"). Cakupan sama dengan Excel: filter Event = event terpilih, selain itu semua transaksi, urut tanggal naik. PNG dibuat di browser (`html-to-image`, di-import saat dipakai) dari laporan gaya kertas 540px yang digambar di luar layar: judul + periode, Saldo/Pemasukan/Pengeluaran (event: Pemasukan/Pengeluaran/Selisih), daftar transaksi, "Dibuat … WIB". Sheet pratinjau + **Bagikan / Simpan** (`navigator.share` file, kalau didukung; di iPhone = Simpan Gambar ke Foto) + **Unduh Gambar**. Pixel ratio turun otomatis untuk laporan panjang (batas kanvas iOS 16,7 jt px); lebih dari ~500 transaksi → pesan pakai filter Event / Excel. WebKit dirender dua kali (pass pertama bisa tanpa font/logo). Demo ikut (tanpa tombol Excel), tanpa panggilan API
- **WeWorship (beta)** ganti tile Birthday di Beranda (ikon `music` baru). Anggota yang punya baris `beta_akses` (`fitur='weworship'`) melihat tile aktif + cap **Beta** → `https://www.weworship.id/prototype` di tab baru (PWA terpasang: in-app browser); anggota lain = tile Soon. Bukan iframe: cookie sesi WeWorship `SameSite=Lax` + login Google menolak di-frame, jadi di dalam iframe selalu belum login
- Tabel baru `beta_akses` (`id_peserta` + `fitur` PK, `created_at`), `prod-migrate` → `addedBetaAkses`. **Tanpa UI**, tambah tester langsung di DB: `INSERT INTO beta_akses (id_peserta, fitur) VALUES (123, 'weworship')`; cabut = `DELETE`. `getBetaAksesSaya` gagal baca (mis. sebelum migrasi) → `console.error` + tile Soon, Beranda tetap jalan
- Login WeWorship prototype ikut dikunci: fe-admin-weworship memanggil `POST /api/internal/weworship-beta` `{ email }` sebelum membuat sesi `/prototype` (Google, login email, daftar). Email dicocokkan ke `peserta.email` atau email Google di `auth_users` milik peserta di daftar. Gagal / env kosong = ditolak. Secret sendiri `WEWORSHIP_BETA_SECRET` (env Vercel sisko) = `SISKO_BETA_SECRET` di fe-admin-weworship, plus `SISKO_URL=https://www.levelupgen.com`
- Demo: shim `beta` selalu `[]` (tile WeWorship = Soon); patch generator Beranda ikut `getBetaAksesSaya`
- Kolom baru `peserta.created_at` + `peserta.updated_at` (DATETIME NULL, `prod-migrate` → `addedPesertaCreatedAt`/`addedPesertaUpdatedAt`): member yang sudah ada tetap NULL (= member lama, tanggal daftar tidak tercatat), baris baru dapat `CURRENT_TIMESTAMP`; `updated_at` = `ON UPDATE CURRENT_TIMESTAMP` di MySQL (ikut berubah untuk update dari luar Prisma). Tanpa backfill: `auth_users.created_at` = login Google pertama di v2, bukan tanggal daftar
- Field-nya **belum** ada di `schema.prisma` (sengaja): prod-migrate jalan setelah deploy, dan Prisma membaca semua kolom di find/update tanpa `select`, jadi field + migrasi dalam satu rilis = semua query peserta error sampai migrasi selesai. Tambahkan field di rilis berikutnya setelah kolom ada di prod

## Recent Updates [2026-11-08]
- **Kas Kota di Sekretariat v2**: `/dashboard/v2/kota/alk/kas` (tile **Kas Kota** di Beranda, tile Saldo Kas bisa di-tap, baris di Lainnya). Saldo + total Pemasukan/Pengeluaran, tombol + Pemasukan / − Pengeluaran (sheet: tipe, kategori Harian/Event, jumlah `RupiahInput`, event, keterangan, tanggal default hari ini WIB), riwayat dengan filter Semua/Harian/Event + cari + pager, tap baris = edit / hapus (konfirmasi tap kedua), **Unduh Laporan Excel** lewat `/api/kas-kota/export` (pakai `?eventId=` saat filter Event). Nasional = kas cabang 0, event yang dipilih = event cabangnya sendiri (sama dengan export). Transaksi event tetap ditulis `"{nama_event} - {keterangan}"` (tanpa kolom/migrasi baru) supaya tab Kas lama + export tetap mengelompokkan
- `lib/actions/kas-kota.ts`: write action dulu **tanpa auth** dan percaya `idCabang`/`jumlah`/`tipe` dari client. Sekarang cabang dari cookie pengurus ALK (`resolveEventCabang`), edit/hapus membaca baris lama di transaksi (`id_txn` + `id_cabang`) dan menghitung selisih saldo dari DB, validasi server (jumlah bulat > 0, keterangan wajib maks 500, tanggal `YYYY-MM-DD`), hasil `{ ok } | { ok: false, error }`. Signature baru: `addTxnKota(input)`, `updateTxnKota(idTxn, input)`, `deleteTxnKota(idTxn)`; tab Kas lama ikut (sheet tetap terbuka + pesan error kalau gagal). `getKasKota` tidak berubah
- `RupiahInput` dipindah dari `dana-client.tsx` ke `components/ui/rupiah-input.tsx` (+ prop kelas opsional); form dana tidak berubah
- Demo: tabel `kas_kota_txn` (saldo dihitung dari baris, seed = Rp 4.250.000), shim add/update/delete, halaman `/demo-preview/dashboard/v2/kota/alk/kas` tanpa tombol Excel; kunci localStorage `v5`
- Kas v2 **Per Event**: daftar event yang punya transaksi kas (3 teratas + "Lihat semua"), tiap baris Masuk / Keluar / Selisih; tap = filter Event + kartu ringkasan event (Pemasukan, Pengeluaran, Selisih, jumlah transaksi), baris di filter Event hanya menampilkan catatan. Default event di filter = event terbaru yang punya transaksi
- Kolom baru `kas_kota_txn.id_event` (INT NULL + index, `prod-migrate` → `addedKasTxnIdEvent`): nama event bisa kembar (WW bulanan / WFE tiap bulan), jadi mengelompokkan per nama menggabungkan event yang berbeda. Transaksi event baru (v2 + tab Kas lama) mengirim `idEvent`; server cek event milik kota itu (kas Nasional cabang 0 boleh event mana saja), harian = NULL. Baris lama (NULL) tetap dicocokkan lewat nama di keterangan; event bernama sama → tanggal event terdekat dengan tanggal transaksi (`lib/kas-event.ts`). Export Excel `?eventId=` ikut aturan ini. Tab Kas lama masih membaca per nama (belum diubah). Kolom harus ada sebelum kode ini melayani request: `getKasKota` membaca semua kolom, jadi Beranda Sekretariat + Kas error sampai `prod-migrate` jalan (release otomatis menjalankannya tepat setelah deploy; untuk preview yang memakai DB produksi, panggil prod-migrate dulu)
- Fix "Server error / problem with the server configuration" saat login Google di sebagian device (log: `InvalidCheck: pkceCodeVerifier`, 63x/25 user dalam 4,5 hari sejak `AUTH_URL` = www). Login yang mulai di `sisko-v2.vercel.app` (PWA yang di-install dari domain lama, link/QR lama, bookmark) menaruh cookie PKCE di host vercel.app, tapi callback Google ke www → cookie tidak ada. Redirect di decision 2026/11/03 ternyata tidak pernah ter-commit; sekarang `next.config.ts` `redirects()`: host `sisko-v2.vercel.app` → `https://www.levelupgen.com/:path` (307), kecuali `/api/*` (Apps Script Bearer) dan `/_next/*`
- Error login Auth.js tidak lagi ke halaman "Server error": `pages.error = '/login'` → `/login?error=...` dengan kotak "Login belum berhasil, coba lagi" + saran buka di Chrome/Safari (sisa kasus: in-app browser WhatsApp/Instagram, tombol Back setelah login, >15 menit di halaman Google). Auth.js tidak membawa `callbackUrl` ke halaman error, jadi tujuan login Google disimpan di sessionStorage `levelup-login-callback` dan dipakai lagi saat `?error=` (Coba lagi dari link join/absen tetap ke link itu)

## Recent Updates [2026-11-07]
- **TTD Surat Keuangan pakai QR**: kotak TTD yang sudah disetujui berisi QR (19mm, juga link, bisa diklik di PDF) dengan logo LevelUP putih di chip merah di tengah (`QrLogo`: koreksi error H, digambar ke satu PNG lewat canvas karena background CSS dibuang saat cetak; logo gagal dimuat → QR polos). Teruji jsQR: terbaca sampai 19mm @150dpi untuk URL production + caption "Ditandatangani · {tgl WIB}" (dulu cap teks biru "Disetujui via link"). Keuangan: QR + "Sudah ditransfer · {tgl}" setelah cair. QR → `/verifikasi/{kode}` (publik, noindex, no-referrer): desain "Informasi Dokumen" (Nomor Dokumen `DANA-00012`, Tanggal buat = `reimburse_approval.created_at`, judul surat, isi surat untuk dicocokkan: event, peserta, dana, rekening; Dibuat oleh; Rincian/Status tiap penanda tangan: ✓ Telah ditandatangani / ✓ Sudah ditransfer / Menunggu / ✕ Ditolak), palet kertas + logo LevelUP
- Kode = `{id_reimburse}-{16 char sha256("surat-verifikasi:" + token_korwil)}` (`lib/dana-link.ts`): tidak bisa ditebak, tidak membuka link approval, ikut mati saat ALK Kota submit ulang, **tanpa kolom/migrasi baru**. Kode salah/kedaluwarsa → "Dokumen tidak ditemukan". `DanaView` baru: `idDokumen`, `verifikasiUrl` (null untuk baris lama tanpa `reimburse_approval` → tetap cap teks), `at.diajukan`. URL dari `AUTH_URL` (lokal = localhost)
- Demo: surat demo memakai view demo (cap + QR), QR → `/demo-preview/verifikasi/{id}` (data localStorage, jadi hanya terbuka di browser yang sama)

## Recent Updates [2026-11-07]
- Kesaksian + Feedback App ke Google Sheets (spreadsheet `1DEQvqgkDs2dz4jbILgosLsmGHS_FdnYXgCw4vTYmLb8`): Apps Script `scripts/kesaksian-feedback-sheet.gs` tarik `GET /api/internal/kesaksian-feedback-sheet` tiap 5 menit (pola sama dengan Form Monitoring). Tab `Kesaksian` dan `Feedback APP`, hanya kolom Nama + isi, terbaru di atas, ditulis ulang hanya kalau berubah. Isi feedback = jawaban + baris `Pilihan: ...`. Secret sendiri `KESAKSIAN_SHEET_SECRET` (env Vercel + Script Properties `SISKO_API_SECRET`), tanpa fallback: kosong = 401. Teks berawalan `= + - @` disimpan sebagai teks, bukan rumus

## Recent Updates [2026-11-07]
- Form dana (legacy + v2): **Jumlah Peserta = peserta unik di `absen`** (`countHadirUnik`), bukan `registrasi` (contoh: 88 registrasi, 72 hadir). Sekarang sama dengan angka yang dilihat Korwil dan di Surat Keuangan
- Tabel baru `rekening_kota` (`id_cabang` + `norek` unik, `namabank`, `namarek`, `used_at`): cache rekening per LevelUP Kota (`event.id_cabang`). Ditulis setiap `submitReimburse` (norek tanpa spasi/titik/strip), dibaca `getDanaForm` → `DanaForm.rekening` (maks 5, terbaru dulu). Form mengisi otomatis rekening terakhir kalau pengajuan belum punya rekening + daftar **Rekening tersimpan** untuk dipilih. Cache saja: gagal baca/tulis hanya `console.error`, pengajuan tetap tersimpan. Belum ada hapus rekening (query DB langsung)
- Migrasi: `prod-migrate` CREATE TABLE `rekening_kota` (otomatis di release). Demo: rekening tersimpan diturunkan dari pengajuan dana demo kota yang sama, tanpa tabel baru
- Korwil PPHTGD di form dana: `<select>` diganti `KorwilPicker` (tombol + sheet dengan kotak cari; semua kata harus cocok di nama korwil / ketua / kota; Enter memilih kalau hasil tinggal satu). Pakai token tema (`bg-surface`, `border-border`, `accent`) supaya ikut palet kertas di Sekretariat dan tetap normal di admin legacy
- Surat Keuangan TTD kolom ketiga: judul kotak dan baris nama di bawahnya sama-sama "Keuangan PPHTGD" (`SURAT_KEUANGAN.keuangan.nama`, dulu kosong). Ikut di cetak, pratinjau link `/dana`, dan demo
- Form dana ALK Kota hanya menampilkan status: banner "Disetujui PIC LevelUP Pusat · Cetak Surat untuk Keuangan" + prop `suratHref` dihapus dari `DanaClient` (legacy, v2, demo). Cetak Surat tetap ada untuk Sekretariat Nasional (review `/reimburse/{id}` + approve legacy). Begitu form terkunci, Korwil tampil sebagai teks dari snapshot (tanpa picker, tanpa error pphtgd)
- Pengajuan Dana + Penggunaan Dana Riil: `RupiahInput` (prefix tetap "Rp.", tampil titik ribuan `1.000.000`, keyboard angka, kursor dijaga saat titik bergeser). Nilai yang dikirim/disimpan tetap angka saja seperti dulu (`danaNumber` dan stat Beranda tidak berubah); nilai lama ber-titik dinormalisasi saat form dibuka

## Recent Updates [2026-11-07]
- **Alur pengajuan dana baru** (ganti approval Sekretariat Nasional di app): ALK Kota submit + pilih **Korwil PPHTGD** (nama korwil — ketua, dari API pphtgd `listKorwilPphtgd`, default `matchKorwil` nama kota) → kartu **Kirim ke Korwil** (wa.me ke nomor ketua korwil + Salin link/pesan) → Korwil buka `/dana/{token}` tanpa login, lihat ringkasan (dana, rekening, acara, peserta hadir) → Setujui/Tolak → sisko `POST {PPHTGD_API_URL}/api/internal/levelup/dana/notify` → pphtgd kirim link **PIC LevelUP Pusat** ke grup WA pengajuan kegiatan → PIC Setujui (lihat surat) → WA kedua: link **Keuangan PPHTGD** → tandai sudah ditransfer + upload bukti opsional (Blob `reimburse/buktitf/`)
- Status tetap di kolom lama `reimburse`: `approvepphtgd` (Korwil) → `approvenasional` (PIC LevelUP) → `approvekeuangan` (cair) + `notepphtgd`/`notenasional`/`buktitf`. Stage baru `korwil` di `lib/reimburse-stage.ts`; `approvenasional='1'` dicek dulu supaya baris lama tetap benar. Form ALK terkunci begitu Korwil ACC (`isReimburseLocked`)
- Tabel baru `reimburse_approval` (1:1 `id_reimburse`): snapshot korwil (id, nama, koordinator, wa) + token per peran (`token_korwil/pic/keuangan`, 43 char base64url, unik) + waktu langkah + `notif_pic_at`/`notif_keuangan_at`. Token dibuat ulang tiap submit → link lama "Link tidak berlaku". Semua tulis kondisional pada langkah aktif (double tap aman). `korwil_id 0` = baris lama tanpa snapshot
- Sekretariat Nasional: Approve/Tolak/Tandai cair **dihapus** (juga action `approve/reject/cairkanReimburseNasional`, `countPendingReimburseNasional`, todo beranda). Review `/reimburse/{id}` = tracker read-only + salin link langkah aktif + **Kirim ulang notif WA grup** (kalau pphtgd gagal; untuk baris lama di tahap keuangan sekaligus membuat link Keuangan). Kartu dana di approve legacy jadi read-only
- Notif pphtgd gagal tidak membatalkan keputusan (`notif_*_at` NULL, terlihat di review Nasional). Telegram ops tiap langkah hanya status + tombol ke review Nasional, tidak pernah berisi link `/dana`
- Surat Keuangan: korwil dari snapshot (picker hanya baris lama), kotak TTD dapat cap "Disetujui via link · {tgl WIB}". Helper data surat pindah ke `lib/surat-keuangan-data.ts` (bisa dipanggil server; ekspor fungsi dari file `'use client'` = client reference di server)
- `/dana/[token]`: publik, noindex, `referrer: no-referrer`, gaya kertas, teks/tombol besar (banyak korwil sudah tua), konfirmasi sekali sebelum kirim
- Demo: korwil step + simulasi Korwil/PIC/Keuangan di `reimburse-progress.tsx`, `DEMO_KORWIL.wa = null` (tidak pernah wa.me), kunci localStorage `v4`. `/dana/*` tidak ada di demo
- Rilis: **pphtgd dulu** (field `wa` + endpoint notify), lalu sisko (prod-migrate otomatis CREATE TABLE `reimburse_approval`)

## Recent Updates [2026-11-07]
- Kesaksian (`/dashboard/kesaksian`) kini tersimpan di DB, bukan stub: tabel baru `kesaksian` (`id_kesaksian`, `id_peserta`, `isi`, `created_at`). Peserta login tulis lewat `kirimKesaksian` (wajib isi, maks 2000, boleh berkali-kali) dan hanya melihat kesaksiannya sendiri (`listKesaksianSaya`, terbaru dulu). Belum ada layar pengurus untuk membaca semua kesaksian (query DB langsung)
- Migrasi: `POST /api/internal/prod-migrate` (CREATE TABLE `kesaksian`). Kini otomatis: step terakhir `.github/workflows/production.yml` (tag `release-*`) memanggilnya setelah `vercel deploy --prod`. Idempotent, jadi aman tiap release. Butuh secret GitHub `INTERNAL_API_SECRET` (sama dengan env Vercel) + `AUTH_URL` = domain produksi
- Demo: shim `kesaksian` hanya menyimpan di memori modul (hilang saat reload)

## Recent Updates [2026-11-07]
- Landing `/` kini render per request (`await connection()`), bukan prerender saat build. Dulu daftar event dibekukan saat build (`tgleventselesai >= hari build`) sampai deploy berikutnya, dan build produksi gagal kalau MySQL Hostinger timeout dari runner CI. Tidak boleh ada halaman yang query DB saat build
- CI preview + production: `vercel deploy --prebuilt --archive=tgz`. Tanpa archive tiap deploy unggah ~2900 file output satu per satu, dan Vercel Hobby membatasi 5000 unggahan file per hari (`api-upload-free`), habis setelah ~3 deploy. Jangan hapus flag ini
- CI production: langkah prod-migrate memanggil `https://www.levelupgen.com` langsung (domain lain redirect, curl dulu exit 0 tanpa migrasi) dan gagal kalau bukan HTTP 200

## Recent Updates [2026-11-06]
- Pemuridan disembunyikan: `PEMURIDAN_AKTIF = false` di `lib/pemuridan.ts` → tile Beranda kembali SOON, `/dashboard/pemuridan` + `/dashboard/pemuridan/{slug}` 404 (demo ikut). Kode cerita tetap ada; set `true` + jalankan generator demo untuk membuka lagi

## Recent Updates [2026-11-05]
- Profil: menu baru **Feedback App** → `/dashboard/profil/feedback`. Pertanyaan "Sebagai pemuda Kristen, kamu butuh apa sih? Apa yang pengen kamu dapetin tiap hari dari app ini?" + chip ide opsional (`FEEDBACK_PILIHAN` di `lib/feedback-app.ts`) + chip **Lainnya** untuk ide sendiri (maks 5, 40 karakter, koma = beberapa sekaligus; yang sama dengan bawaan mencentang bawaan; `addLainnya` dipakai client + server) + jawaban wajib (maks 2000). Ide sendiri disimpan bersama pilihan bawaan di `pilihan`, setelah yang bawaan. Tersimpan di tabel baru `feedback_app` (`id_peserta`, `pilihan` dipisah koma, `jawaban`, `created_at`); tabel lama `feedback` milik kelaswp, jangan dipakai. Belum ada layar untuk membaca hasilnya (query DB langsung)
- Migrasi: `POST /api/internal/prod-migrate` (CREATE TABLE `feedback_app`)
- Fix MemberCard di sebagian iPhone: teks kartu tampil ~3x terlalu besar dan keluar kotak (kotak mengecil, teks tidak). `FitCanvas` kini pakai `transform: scale()` + `origin-top-left`, bukan CSS `zoom`. Jangan kembali ke `zoom` untuk kanvas berukuran tetap
- Demo: halaman ikut disalin generator; shim `kirimFeedbackApp` tidak menyimpan apa pun

## Recent Updates [2026-11-04]
- Scan Sekretariat v2 (biasa + Fullscreen): list "Absen live"/"Baru Saja Tercatat" dan angka "n hadir" kini hanya untuk sesi yang dipilih (dulu semua absen event, jadi sesi baru langsung terlihat penuh). Event tanpa sesi tetap semua absen event. `getRecentAbsenForEvent(idEvent, limit, idSesi)` mengembalikan `{ rows, total }`; `ScanEvent.hadir` + 80 query count di halaman scanner dihapus
- Fix Scan: pilihan sesi/lokasi dulu kembali ke default setelah scan sukses (revalidate halaman scanner → `events` baru → efek muat sesi jalan lagi). Efek di `scan.tsx` kini bergantung pada id event, bukan objek event

## Recent Updates [2026-11-03]
- Pemuridan: tile Beranda aktif → `/dashboard/pemuridan` (daftar seri) → `/dashboard/pemuridan/pola-pikir`, cerita interaktif Seri #1 · Pola Pikir "Mereka Keluar Tetapi Gagal Masuk" (10 bagian, 1 Korintus 10) dari desain `Keluar tapi Gagal Masuk.html`. Di-port ke `components/pemuridan/` (React + Tailwind, animasi `animate-story-*` di `@theme` `globals.css`); gambar, copy dan posisi diukur sama dengan desain. Latar gurun malam gelap di sekitar kartu sengaja dipertahankan dari desain. Bottom nav disembunyikan di layar cerita
- Scene membuat markup sebagai string lalu `mount()` memasang interaksinya; React hanya memegang bar progres, judul, dan tombol. Kelas di string scene wajib literal dari `kit.ts` supaya Tailwind menemukannya. Fix dari desain: bintang berkelip dulu menumpuk di pojok kiri atas (animasi CSS menimpa `transform` SVG), sekarang dibungkus `<g>`
- Progres = bagian terakhir dibuka, disimpan per perangkat di localStorage `levelup-pemuridan:{slug}` (belum ke DB). `?s=n` membuka bagian n langsung. Seri baru: file scene baru + entri `STORIES` + `PEMURIDAN`
- Demo: daftar + cerita Pemuridan ikut disalin generator `/demo-preview`
- Reimburse di Sekretariat v2: tile Reimburse + Lainnya "ALK" aktif → `/dashboard/v2/kota/alk/reimburse`. Nasional: daftar semua kota (default Menunggu) + review `/reimburse/{id}` (Approve, Tolak + alasan, Cetak Surat, **Tandai sudah cair** = `reimburse.approvekeuangan='1'`, Telegram "Dana Cair"); item "n pengajuan dana" di Perlu Tindakan + badge tile. ALK Kota: status dana event kotanya (hanya event yang sudah berjalan) lalu ke form dana. `ReimburseData.approvekeuangan` baru; tahap hanya dari `lib/reimburse-stage.ts`. Demo: daftar kota-view dari clone `reimburse.tsx`, layar review nasional tidak ada
- Surat Keuangan: `/surat-keuangan/{id}` (di luar shell, cetak A4 satu halaman via browser) terisi otomatis dari data pengajuan dana setelah Sekretariat Nasional approve. Tombol "Cetak Surat untuk Keuangan" di form dana (legacy + v2) dan kartu approve. Koordinator = `cabang.leadercabang`; Jumlah Peserta = peserta unik di `absen`; Nomor Rekening (label lama "Nama Rekening" salah); baris Nama Event baru
- TTD 3 kolom: Korwil PPHTGD (nama koordinator dari API pphtgd-official, dipilih saat cetak, otomatis terpilih kalau nama korwil cocok dengan kota; tidak disimpan), PIC LevelUP Pusat = Stefanus Kusuma, Keuangan PPHTGD kosong. Env: `PPHTGD_API_URL`, `PPHTGD_API_SECRET` (= `LEVELUP_API_SECRET` di pphtgd). API gagal: surat tetap bisa dicetak, nama Korwil kosong
- Kop dicetak sebagai `<img>`, bukan CSS background (background dibuang saat cetak). `public/template2.png` pindah ke `public/assets/kop-keuangan.png`
- Demo: `/demo-preview/surat-keuangan/{id}` (korwil contoh `DEMO_KORWIL`, `cabang.leadercabang` di seed), kunci localStorage naik ke `v3`; halaman dana demo kini ikut berubah setelah tombol simulasi Pusat/Keuangan

## Recent Updates [2026-11-02]
- `/demo-preview`: demo klik-bisa untuk semua alur, tampilan 100% sama dengan aplikasi asli (user menolak versi gambar-ulang). Layar asli (Beranda, Kartu, Tiket, Events, Join, Daftar, Profil, Sekretariat v2) disalin oleh `scripts/gen-demo-preview.mjs`: import `@/lib/actions/*`, `next-auth/react`, `@/app/admin/actions` dialihkan ke `components/demo-preview/shim/*`, rute `/dashboard` dst jadi `/demo-preview/...`. File hasil generate diberi header GENERATED, jangan diedit; ubah layar asli lalu jalankan `node scripts/gen-demo-preview.mjs`. Patch yang disengaja ada di `PATCHES` generator dan gagal keras kalau teks asli berubah
- Data hanya di browser: kunci localStorage `levelup-demo-preview:v3` (`components/demo-preview/db.ts`, tabel dengan nama kolom Prisma). Tidak boleh mengimpor `lib/actions/*` sungguhan, `@/auth`, `@/lib/db`, prisma (hanya `import type` / `export type *`). Tombol **DEMO** di tepi kiri = ganti akun + reset semua flow
- Akun di layar login (password `demo123`, bisa email atau No. HP): Tamu, Volunteer, Squad, Core, Akun Google baru (masuk ke Daftar), Admin LK Medan (satu akun Sekretariat untuk approval, event, scan, reimburse)
- Beda dari aplikasi asli (hanya di demo): Join Volunteer butuh approve Admin lewat tile baru **Approval Volunteer** (aslinya instan); event langsung disetujui; tiket event nasional langsung confirmed; tile **Reimburse** aktif dengan daftar + panel **Status Pencairan** (PIC sekarang: ALK Kota / LevelUP Pusat / Keuangan, riwayat) + tombol simulasi Pusat dan Keuangan; di Scan ada panel **simulasi scan** karena tidak semua browser punya kamera BarcodeDetector. Layar khusus Sekretariat Nasional (approve event, tiket nasional, pindah kota) dan `/absen` tidak ada, route itu jatuh ke halaman "Belum ada di demo"

## Recent Updates [2026-11-01]
- Multi-lokasi scan event nasional (`wwtype=nasional`, non-Online): tabel `event_lokasi` + `event_sesi.id_lokasi`. Form Sekretariat punya section **Lokasi Scan** (nama, alamat+pin, radius); kosong = pakai titik utama. Di Scan operator memilih lokasi; sesi **terkunci ke lokasi pada scan sukses pertama** (update bersyarat `id_lokasi IS NULL` di transaksi absen), scan lokasi lain → `lokasi_conflict`. Memilih lokasi saja tidak mengunci. 2+ lokasi wajib punya minimal 1 sesi. Hapus lokasi yang sudah mengunci sesi ditolak
- `createAbsen` event nasional hanya untuk `isNasionalAdmin` (`nasional_only`); kota ALK ditolak. Cek radius GPS tetap di browser (pakai titik lokasi terpilih), server hanya menegakkan kunci + aturan Sekretariat. Scanner legacy `/alk/scanner` tidak punya UI lokasi
- Migrasi: jalankan `POST /api/internal/prod-migrate` (CREATE TABLE `event_lokasi`, ADD `event_sesi.id_lokasi`)
- Fix: absen online mandiri (`absenOnlineSelf`, `onlineCheckin`) dulu lewat `createAbsen` yang butuh cookie pengurus ALK, jadi gagal untuk peserta. Logika tulis dipindah ke `lib/absen-record.ts` (`recordAbsen`, bukan 'use server'); `createAbsen` = cek pengurus + `recordAbsen`, jalur peserta memakai auth sesi sendiri
- Event `wwtype=nasional` hanya tampil untuk Core ke atas (`userlevel` ≥ 3): landing `/` selalu menyembunyikan (`getPublicEvents`), `/events` cek level dari sesi di server (`getEventsByKotalevelup`). Filter pakai `wwtype`, bukan `id_cabang=0`, karena We Worship Online juga cabang 0 dan terbuka untuk semua. Link langsung `/join/{id}` tetap bisa dibuka (belum diubah)
- MemberCard baru dari desain `LevelUP ID Card.html` (dark + panel krem + aksen `#F8B801`), pindah ke `components/pwa/member-card.tsx` supaya font Anton/Space Mono tidak ikut preload di semua halaman yang import `ui.tsx`. Dipakai `/dashboard`, `/dashboard/kartu`, `/daftar`; prototype tetap kartu lama
- Isi kartu: nama depan + sisa nama (ukuran mengecil sesuai panjang), `LevelUP Kota`, tgl lahir (`parseDob`: ISO atau d/m/yyyy), `ID – {usercode}`, stempel tier. Gereja, tempat lahir, Status Aktif tidak lagi di kartu (tetap di tabel `/dashboard/kartu`). Barcode dekoratif, tidak bisa di-scan
- Teks kecil panel sengaja lebih besar dari file desain: canvas tampil ~35% di HP, ukuran asli 10-14px jadi 3.5-5px
- Beranda `/dashboard` didesain ulang dengan warna landing: kertas lecek `#efe8da` (`paper()`), panel `#fffdf7`, hitam `#161616`, merah `#e02a2f`, kuning `#ffd83d`; font Anton + Space Mono (`ID_FONTS` dari `member-card.tsx`). Versi serba gelap ditolak user karena terlalu gelap. Kartu tetap desain gelapnya. Menu yang belum aktif = kotak titik-titik + label SOON. Fitur dan copy tidak berubah
- Pita hitam tipis di belakang status bar iOS (teks status bar selalu putih, tidak terbaca di atas kertas)
- `paper`/`torn` pindah ke `components/landing/paper.ts` (tetap di-export ulang dari `zine.tsx`) supaya halaman lain tidak ikut memuat font Permanent Marker
- Riwayat, Kesaksian, Profil ikut gaya Beranda lewat `components/pwa/paper-ui.tsx`. Riwayat: timeline + stempel `ticketState` (Hadir/Tidak hadir/Terdaftar), bukan status mentah. Profil: nilai ditumpuk di bawah label supaya email panjang tidak terpotong
- `/events` + `/join/[id]` ikut gaya kertas (`PaperMain standalone`, di luar MemberShell). Kartu event = tiket dengan stub OPEN/FULL/CLOSED (`REG_TONE`). Flyer View Event tetap tinggi alami, tidak di-crop, dibingkai seperti foto ditempel selotip
- Catatan: "Eligible to Register" di View Event selalu tampil dan `createRegistrasi` tidak mengecek target role, jadi event "Terbuka untuk Core" tetap bisa diambil Tamu (belum diubah)
- Detail tiket `/dashboard/tiket/[id]` ikut gaya kertas (`ticket-detail-client.tsx` + `absen-event-button.tsx`). QR sengaja tetap lurus di atas putih solid, tanpa rotasi atau tekstur; `Qr` tidak diubah. `ticket-view.tsx` tidak dipakai di mana pun (kode lama)
- List `/dashboard/tiket` ikut gaya kertas; kartu tiket Beranda, Events, dan My Tickets kini satu `TicketCard` di `paper-ui.tsx`
- Perubahan Data `/dashboard/profil/edit` ikut gaya kertas (`PaperField` + `PAPER_INPUT`, font 16px supaya iOS tidak zoom saat fokus). Error pengajuan pindah kota kini tampil di dalam sheet; label Jenis kelamin bukan `<label>` lagi (dulu tap teksnya memilih Laki-laki)
- Ganti foto profil di `/dashboard/profil`: browser kecilkan dulu (`lib/shrink-photo.ts`, maks 1600px, buang EXIF/GPS), server ubah ke WebP (`lib/profile-photo.ts`, sharp, maks 800px, q80; WebP dipilih karena AVIF butuh iOS 16+), simpan ke Blob `peserta/foto/` (`lib/actions/peserta-foto.ts`), foto lama dihapus. `peserta.foto` kini URL Blob; nilai lama berupa nama file tetap diabaikan. Pratinjau memakai `MemberCard` asli. Picker memakai label native, bukan `input.click()` (iOS lama mengabaikan klik skrip)
- Detail Kartu `/dashboard/kartu` ikut gaya kertas; tgl lahir tampil seperti di kartu (27 Agustus 1998), bukan ISO. Semua halaman anggota kini kertas, jadi `MemberShell` selalu memberi latar kertas (admin kota tetap tidak lewat shell)
- Sekretariat v2 (`components/alk-v2/*`, `/dashboard/v2/kota/alk`) didesain ulang layar per layar ke gaya kertas: `PaperMain` + `PaperHeader`, Anton + Space Mono (default font shell = mono), tanpa header gelap (versi `Hero` hitam ditolak, terlalu gelap). `Hero`/`PageHero`/`TopBar`/`BTN_RED`/`CARD`/`LIFT`/`Avatar` sudah dihapus; pakai `PANEL`, `Strip`, `PersonChip`, `Decide` (Approve strip hitam, Reject garis merah), `FieldGroup` + `Seg` (bukan `Field` karena tap label memilih tombol pertama). Logika tidak berubah
- `AlkShell` menimpa token lama lewat `PAPER_VARS` (`--accent`, `--surface`, dst) supaya `DanaClient` + ringkasan QA flyer/berita acara (dipakai bersama admin lama) ikut palet hanya di Sekretariat; tampilannya tetap sederhana. Warna status QA hijau/kuning/merah sengaja tidak ditimpa
- Form event `components/kota/event-form.tsx`: cabang `variant="v2"` saja; DOM varian legacy identik dengan sebelum perubahan
- Fix: Detail Event "Mulai Absensi"/"Buka Scanner" dulu ke `/scan` (404), kini `/scanner?eventId={id}`
- Scan fullscreen tetap gelap (mode kamera) dan popup hasil tetap hijau/merah supaya terbaca sekilas di pintu masuk
- Catatan: Approval Member tidak menampilkan pesan kalau `approveSquad` gagal; scan memakai `BarcodeDetector` tanpa fallback (belum diubah)
- `/login` dan `/daftar` ikut gaya kertas (`PaperMain standalone`, logo di chip merah `LogoChip`); font Permanent Marker di `/daftar` dihapus, sekarang hanya landing yang memakainya
- Bottom nav `shell.tsx` hitam + kuning + tombol tiket merah di semua tab anggota
- Catatan: tab Riwayat dan Riwayat di My Tickets memakai `getRegistrasiByPeserta` yang hanya mengambil event bulan ini, jadi riwayat bulan lalu tidak tampil (belum diubah)

## Recent Updates [2026-10-31]
- QR tiket/join: `Qr` ganti SVG→PNG data-URL + `color-scheme: only light` — SVG stroke modules hilang di OS/browser dark mode

## Recent Updates [2026-10-30]
- Sekretariat v2 Detail Event: tombol **Generate QR Join** → sheet QR (`/join` Offline / `/absen` Online) + Salin link + Unduh PNG + Bagikan WA (buat ditempel di flyer setelah event dibuat)
- `/daftar`: Nomor WA + LevelUP Kota opsional (label `(opsional)`); Tamu bisa skip — `completeRegistration` tidak wajibkan keduanya
- `/login`: tombol Masuk dengan Google dipindah ke atas email/password (di dalam kartu) supaya terlihat tanpa scroll

## Recent Updates [2026-10-28]
- Detail Event list registrasi + presensi: 3 baris (nama[+kota] / gereja / email[+sesi]); `AbsenRow` + query peserta include gereja (v2 + legacy)
- Event nasional (`wwtype=nasional`): Get Ticket → `registrasi.status=pending` sampai Sekretariat Nasional Approve → `confirmed` (Tolak → `cancelled`, bisa ajukan ulang). CTA Ajukan Tiket / Menunggu Approval; antrian `/dashboard/v2/kota/alk/tiket-nasional` + todo beranda nasional; scan/absen ditolak kalau belum approved; Online nasional tidak auto-redirect `/absen` (pakai join dulu)

## Recent Updates [2026-10-27]
- Sekretariat v2 Detail Event: `/dashboard/v2/kota/alk/event/[id]` pakai `EventDetailV2Client` (Hero+TopBar+DateBlock glass, Stepper status, Ajukan/Scanner CTA, poster, QA, ListCard detail/registrasi/presensi) align `KEventScreen`; legacy `EventDetailPage` tetap di `/dashboard/kota/alk/event/[id]`
- Sekretariat Scan: tombol **Fullscreen Scan** → overlay kiri kamera penuh / kanan list absen live (poll 4s); QR auto-absen (tanpa konfirmasi); popup hijau/merah 1 detik lalu scan lanjut; Esc/✕ tutup
- `/program` (layout dulu): 2 program dari PDF Fokus Kegiatan — 01 Penyembahan (Membangun tahta bagi Kristus, Mzm 22:4) + 02 Pemuridan (Murid yang memuridkan, Mat 28:19-20), kartu ayat + kartu Tujuan, galeri `Dokumentasi` masonry (`columns-*`, `<img>` tinggi alami, polaroid + caption) + empty state. `PROGRAMS[].docs` = foto contoh (`public/program/`, `public/about/`); nanti diganti upload dashboard BRIM Nasional (`{ src, caption }`), di luar scope
- `ZineHeader`: Tentang + Program + Masuk; di mobile Tentang/Program turun ke baris kedua (logo tidak boleh menyusut). `Snap`/`Heading`/`HL` pindah ke `components/landing/zine.tsx`
- Profil edit: **Ajukan perubahan LevelUP Kota** → tabel `pindah_kota`; kota tetap sampai `sekretariatnasional` Approve; Tolak + alasan; antrian `/dashboard/v2/kota/alk/pindah-kota` + todo beranda nasional; `prod-migrate` CREATE TABLE idempotent
- `/about` (Tentang LevelUP) dari Community Profile PDF: hero "From God's Presence to God's Mission" + teks Tentang, cerita 2019 / 2025 DeeperWP / 44 kota, lalu 3 inti: Visi (versi revisi halaman 6 PDF, highlight kuning + ring Amanat Agung), 4 Misi (sticky note), 5 Values (polaroid + foto per value), CTA "Be part of us". Foto diekstrak ke `public/about/`
- Primitive landing (paper/torn/Strip/Tape/doodle/CtaButtons) dipindah ke `components/landing/zine.tsx` + `ZinePage`/`ZineHeader`/`ZineFooter`; header kedua halaman punya link Tentang + Masuk. Halaman zine baru wajib pakai modul ini, jangan salin ulang
- Catatan: visi di landing `/` (levelupgen.com, Pentakosta 2033) beda dengan visi PDF di `/about`
- Tiket detail `/dashboard/tiket/[id]`: poster full width tinggi alami (`h-auto`), bukan crop `aspect-[16/9]` + `object-cover` (sama pola View Event `/join`)
- Profil Perubahan Data → page `/dashboard/profil/edit` (v2 Hero+SectionCard): identitas, wilayah cascade BPS, komunitas, pendidikan; email + LevelUP Kota locked; `lib/actions/wilayah.ts`; `updatePesertaProfile` field penuh (kota optional)
- `/daftar` (Gabung LevelUP) redesign v2 + Gen Z: Hero merah + progress 3 langkah (kuning), headline Permanent Marker + sticker kuning (`#ffd83d`, senada landing), MemberCard miring sebagai teaser / live preview (nama, gereja, kota ke-update saat ngetik; foto Google), form `SectionCard` Tentang kamu / Komunitasmu, LevelUP Kota = sheet searchable (bukan `<select>`), jalur level Tamu→Volunteer→Squad→Core; sukses = kartu `LUP-{id}` + Next up (tiket / Join Volunteer). Logika submit tidak berubah. Nama cabang sudah berawalan "LevelUP" — jangan prefix lagi
- Tier labels: userlevel 4 = PIC, 5 = LevelUP Pusat (bukan Leader/Tim Nasional); MemberCard Tamu / PIC / LevelUP Pusat tanpa suffix `/ MEMBER`
- Sekretariat v2 Buat/Edit Event: `EventForm variant="v2"` (Hero+TopBar, SectionCard Info/Waktu/Sesi/Lokasi/Lainnya, FLD, chip target, BTN_RED) align `KEventNewScreen`; legacy kota path tetap
- Event form Maps: fix kotak abu pertama buka — `ensureGoogleMaps` promise shared + poll `importLibrary` (race `loading=async` / stale onload remount); bukan deprecation Marker/Autocomplete
- Sekretariat v2 Approval Event: `/dashboard/v2/kota/alk/event/[id]/approve` pakai `EventApproveV2Client` (PlainBar + CARD + Pill + Approve/Reject saja, gaya proto); Perlu Tindakan nasional → langsung ke halaman ini
- PWA iOS Add to Home Screen: Hero + PlainBar sisakan `env(safe-area-inset-top)` supaya nama/judul tidak ketutup status bar (`black-translucent` + `viewport-fit: cover`)
- Sekretariat v2: Perlu Tindakan + Pengajuan Event punya search + pagination; Scan pakai desain proto (pilih event/sesi, kamera gold frame, Nyalakan Kamera) bukan ScannerClient lama
- Sekretariat PWA v2 di `/dashboard/v2/kota/alk` (desain proto `k-*`): AlkShell nav Beranda/Anggota/Scan/Event/Lainnya; real data; Anggota = CRUD pengurus; `pengurusDest(alk)` → v2; legacy `/dashboard/kota/alk` tetap (Kas/Surat)
- Tiket: progress daftar di kartu Registration (`n dari targetjumlah`). Penuh (`n >= target`, target > 0) → tombol Registration Full; `createRegistrasi` menolak tiket baru (join, daftar, absen online). Strip event `FULL`. Yang sudah punya tiket tetap bisa lihat tiket
- View Event `/join/[id]`: poster full width tinggi alami (bukan crop 16:10); role target 0 Tamu · 1 Volunteer · 2 Squad · 3 Core · 4 PIC · 5 LevelUP Pusat, pengurus 1 Admin LK · 2 BRIM
- `/` = landing LevelUP gaya kolase/zine Gen Z: kertas lecek (SVG feTurbulence), pinggir sobek (`torn()` clip-path polygon), font Permanent Marker (dimuat di `app/page.tsx` saja), label strip hitam/kuning, poster event asli ditempel selotip, doodle crown/heart/smiley; copy dari levelupgen.com (visi 2033, WFE, ministries) + scroller event; Get Ticket → `/login?callbackUrl=/join/{id}`. Logo putih wajib di atas chip merah (tak terbaca di latar terang)

## Recent Updates [2026-10-26]
- PWA Events/Tickets/View Event align prototype: `/events` search + kota sheet + venue chips + EventCard strip OPEN; `/dashboard/tiket` TicketRow perforated QR + tab gelap; ticket detail poster + gold QR frame; `/join/[id]` JPCC panels + Get Ticket sheet (bukan full-bleed poster lama)
- Member PWA dari prototype (admin `/admin` + `/dashboard/kota/*` tetap): login email+password cek peserta lalu pengurus; Google tanpa auto-create peserta → `needsRegistration` → `/daftar` `completeRegistration`; dual session ModeSwitch; shell bottom nav; MemberCard/beranda/tiket/profil; stub riwayat/kesaksian/daily words
- Prototype MemberCard (Detail Kartu Anggota): tanpa QR + tanggal; Status Anggota tetap Aktif; label tier userlevel 0 Tamu · 1 Volunteer · 2 Squad · 3 Core · 4 PIC (`Leader` → PIC)

## Recent Updates [2026-10-24]
- Prototype Sekretariat tab Anggota = daftar `pengurus` saja (Admin LK/BRIM); tanpa status aktif — set email + password; Tambah hanya pengurus (bukan peserta). Peserta lewat PWA daftar → Volunteer → Squad → Approval Member
- `/prototype`: prototype UI klik-able (publik, tanpa auth, data dummy di `components/prototype/data.ts`) dari desain `public/LEVELUP PWA - ALL.pdf` + `LEVELUP Alk – ALL.pdf`, struktur meniru PWA anggota PPHTGD. Mode PWA Anggota + Sekretariat; `?s=<screen>` buka layar langsung (id di `components/prototype/screens.ts`). Logo transparan `public/prototype/levelup-logo.png` diekstrak dari PDF
- Prototype: Events/View Event meniru MyJPCC (status OPEN/FULL/CLOSED, eligibility dari Target Peserta/Pengurus) → Get Ticket → tiket QR payload `{p,e,ev}` (sama `lib/qr.ts`); Sekretariat absen per event + sesi (wajib/opsional, hadir lengkap) & form Buat Event mengikuti `components/kota/event-form.tsx`. Aturan di `components/prototype/logic.ts` memakai `hadirPenuh`/`sesiWajibIds` + `onlineAbsenPhase` asli; jam prototype tetap Jumat 23 Okt 2026 19:25 WIB. Filter Events per LevelUP Kota (`cabang`, default kota anggota; event nasional `id_cabang '0'` selalu tampil); Sekretariat hanya melihat event kotanya + nasional. Login prototype: pengurus email+password → Sekretariat, anggota pilih akun Google; akun Google baru → Pendaftaran (`?s=daftar`, field = `app/daftar`) → Tamu → Join Volunteer → Join Squad (pilih kota, bisa dipindah) → Approval Member Sekretariat (`?s=k-approval`); Core belum dibuka seperti sisko. 1 HP = 1 sesi peserta (Google) + 1 sesi pengurus (email+password): tidak ada konsep suami-istri sama sekali (LevelUP = anak muda; relasi pasangan, ganti akun, dan copy "suami-istri" dari PPHTGD dibuang); toggle Kartu Saya/Akun Sekretariat hanya saat sesi pengurus aktif, keluar per sesi

## Recent Updates [2026-10-22]
- Daftar (`/daftar` + form data diri `/absen/[eventId]`): dropdown LevelUP Kota (`getCabangs`) → `peserta.kotalevelup`, wajib. Peserta baru (No. WA kosong) mulai kosong — `auth.ts` tetap isi `'2'` sebagai placeholder, jangan dipakai sebagai default form
- Atom baru `components/ui/select.tsx` (`Select`, gaya sama dengan `Input`)
- Join squad (dashboard): tombol buka sheet pilih LevelUP kota → `joinSquad(kotalevelup)` set `peserta.kotalevelup` + insert `upgrade`. Saat pending tombol tetap bisa diklik → pindah pengajuan ke kota lain (approval ALK ikut `peserta.kotalevelup`)

## Recent Updates [2026-10-18]
- Form Monitoring Teknis live di Google Sheets: Apps Script tarik `/api/internal/monitoring-sheet` tiap 5 menit, satu tab per tahun, section per bulan. Semua event kota (`id_cabang` ≠ 0)
- Centang Berita Acara/Flyer + Keterangan = manual reviewer, dipertahankan per `id_event` (kolom P tersembunyi); kolom lain otomatis
- Kolom baru (NULL untuk baris lama = "tidak tercatat" → centang manual dipertahankan): `event.created_at`, `dokumentasi_kota.created_at` (default CURRENT_TIMESTAMP), `reimburse.laporan_at` (diisi `submitReimburse` saat LPJ pertama kali ada). LPJ = `reimburse.laporan`

## Recent Updates [2026-10-09]
- Form event: flyer > 4 MB ditolak di client (dulu Vercel 413 sebelum server action jalan → "Failed to fetch")

## Recent Updates [2026-09-28]
- Pengajuan Support Dana: ALK Kota isi form per event (`/dashboard/kota/alk/event/[id]/dana`) → Sekretariat Nasional approve/reject di halaman approve event yang sudah ada (section baru, terpisah dari approval flyer/QA)
- Pakai tabel `reimburse` yang sudah ada di schema (sebelumnya cuma dibaca raw SQL untuk stat Beranda ALK, belum pernah ditulis) — kolom `approvepphtgd`/`approvekeuangan`/dst masih kosong, di luar scope (tahap lanjutan)
- Form terkunci (read-only) untuk ALK Kota begitu `reimburse.approvenasional='1'`; reject bisa diajukan ulang

## Recent Updates [2026-09-25]
- Fix TZ jendela absen: `eventDateTime`/`getOnlineAbsenWindow` hitung WIB eksplisit (`Date.UTC` - `WIB_OFFSET_MS`), bukan `setHours` waktu lokal. Di server UTC dulu jam selesai 20:00 WIB dibaca jadi 20:00 UTC = absen baru buka 02:45 WIB besoknya
- `lib/wib.ts`: `wibToday`/`wibStartOfMonth`/`wibStartOfNextMonth` — batas hari+bulan WIB sebagai UTC midnight, sebanding dengan kolom `@db.Date`. Dipakai auto-absence + "Tiket Aktif bulan ini" (`getRegistrasiByPeserta`) dan event terdekat di dashboard. Di server UTC, cara lama bikin jam 00:00-07:00 WIB dihitung hari/bulan kemarin
- `instrumentation.ts` pin `TZ=Asia/Jakarta` saat boot — sekarang jaring pengaman saja (semua hitungan tanggal sudah eksplisit WIB). Di Vercel bisa juga set env `TZ`
- Absen online seamless: QR event Online -> `/absen/[eventId]`; auto login Google (`/login?auto=1`), registrasi + absen satu aksi `onlineCheckin`; data diri via form inline (bukan redirect `/daftar`); multi-sesi -> picker sesi tersisa; di luar jendela -> countdown auto-absen
- `eventEntryPath` dipakai QRSheet ALK, `linkevent` (create + update), `eventJoinLink`; `/join/[id]` redirect ke `/absen/[id]` untuk event Online (QR lama tetap jalan)

## Recent Updates [2026-09-06]
- Fix tanggal event off-by-one WIB→UTC: `parseLocalDate`/`isoDate` pakai UTC midnight; form `tglRaw` tidak lagi `toISOString().slice(0,10)`; display Telegram/flyer `timeZone: 'UTC'`

## Recent Updates [2026-09-06]
- Event Online: tidak tampil peta (form, detail ALK/VOL, tombol Telegram Maps); pin + radius tidak wajib di QA

## Recent Updates [2026-09-03]
- Absensi multi-sesi Sekretariat: tabel `event_sesi` + `absen.id_sesi`; form nasional CRUD sesi (toggle wajib); scanner pilih sesi manual; detail event count per sesi + hadir lengkap; kota tetap 1 absen/event
- Tipe event `nasional` (wwtype): opsi hanya di form Sekretariat; skip semua QA AI (flyer + berita acara)

## Recent Updates [2026-09-02]
- Flyer pusat WW JFE/WFE: Brim Nasional upload template + range bulan; event `jfe` di range di-QA vs template (satu webhook flyer); parser checklist align prompt produksi
- QA Berita Acara: event dengan `suratpemberitahuan` → Cursor review (helper, bukan gate); kolom `berita_acara_qa`; satu Ajukan di detail + snapshot di approve ALK/Brim
- Telegram Diajukan: `QA flyer` + `QA berita acara`; banner Butuh Revisi jika salah satu REVISI; Dibuat/Diedit ditahan jika ada review

## Recent Updates [2026-08-22]
- WW bulanan + flyer: Ajukan ke Telegram; halaman approve ALK/Brim tampilkan snapshot QA dari DB (tanpa poll)
- Event flyer v2: kolom `image_url` (Vercel Blob); display `posterevent` dulu, kosong baru Blob; upload flyer di form buat/edit
- Blob upload pakai `BLOB_READ_WRITE_TOKEN` eksplisit (OIDC development tidak terhubung ke store)
- Telegram approve/reject: `Tanggal Event` 1 hari vs rentang `(beberapa hari)`; kota `[Event Kota]` + Cabang
- Telegram approve/reject: event kota → `[Event Kota]` + Cabang (namacabang); nasional tetap Tipe seluruh_kota/khusus
- Sekretariat + Brim Nasional tab Event: list semua event (tanpa filter `id_cabang`); kota tetap per cabang
- Tab Event (ALK + Brim) search nama/alamat/tanggal/ID; saat cari tampil semua match tanpa pagination
- Prod migrate via Vercel `/api/internal/prod-migrate`: `event.approvebrimnas` + `brimnasional` `divisi=brim`
- Brim Nasional (`brimnasional@gmail.com`) tab Event seperti Sekretariat; approve di `/dashboard/kota/brim/event/[id]/approve`
- `brimnasional@gmail.com` `divisi` → `brim` (prod); admin login route alk/brim/vol ke dashboard masing-masing

## Recent Updates [2026-08-21]
- Sekretariat event tab: filter Belum Approve / Ditolak (`approvenasional`≠1 + kosong/`notenasional`); ditolak tampil alasan + tombol ke approve page
- Sekretariat event approve: tombol approve di list → `/event/[id]/approve`; Approve set `approvenasional=1`; Reject append `ALK Nasional : …` ke `notenasional`; keduanya `notifyTelegram`
- Telegram: create event (kota + nasional) notif `[Event Kota|Nasional]`; buttons 🔗 Link Event · 🖼 Flyer (jika ada) · ✅ Approval; absen/registrasi → Detail Event
- Tiket Aktif: semua join bulan ini (`confirmed` + `absence`), termasuk tanggal yang sudah lewat; absen online tetap bisa sampai akhir bulan event
- Tiket online: halaman `/dashboard/tiket/[id]` — brand "event online", QR, tombol Absen Event (dibuka 15 menit sebelum `jamselesaievent`, berlaku sampai akhir bulan)
- Sekretariat nasional event tab: filter Semua / Seluruh Kota / Khusus / Belum Approve / Ditolak; form buat/edit pilih tipe → `id_cabang=0` + `khusus`
- Event create: `sekretariatnasional@gmail.com` → `id_cabang` / cabang efektif `0` (`resolveEventCabang`); pengurus 17 `kotalevelup` ""→`0`
- Admin login: `sekretariatnasional@gmail.com` (`pengurus` id 17) — `divisi` null → `alk` (password lama tetap); Hostinger MySQL remote timeout dari IP lokal

## Recent Updates [2026-08-20]
- WW dashboard: pengurus = userlevel ≥ 2 (Squad/Core/Leader/Nasional); peserta = < 2
- Event form Maps: `loading=async` on script URL (silences Google bootstrap warning)
- Admin `/admin` + `verify-member`: hanya pengurus ALK + password; email-as-username (adminlk*@gmail.com) via pengurus.username
- Event form: field `wwtype` (enum `bulanan` | `jfe`) di buat/edit event ALK; kolom ditambah manual di DB lalu `prisma db pull`
- Internal API: `POST /api/internal/ww-dashboard` — jumlah WW bulanan + grafik kehadiran pengurus vs peserta per cabang ALK

## Recent Updates [2026-08-18]
- Membership: join volunteer langsung (userlevel 1); join squad insert `upgrade`; admin ALK approve → userlevel 2 lalu hapus row
- Beranda ALK Kota: kartu ringkasan peserta (volunteer/core/squad), event offline/online, dan total dana usul/riil/event per cabang

## Recent Updates [2026-08-15]
- Event absensi: tampilkan userlevel (volunteer/squad/core/pic) di sebelah nama pada Presensi Scan QR

- Internal API: `POST /api/internal/verify-member` (Bearer `INTERNAL_API_SECRET`) — hanya pengurus `divisi=alk` (email / username pengurus / usercode ter-link)
## Recent Updates [2026-07-25]

- Fix createAbsen: transaction (absen then attend), try/catch, revalidatePath isolated; decodeQR allows empty email; Presensi query uses id_event_int OR id_event
- Event detail: pagination (10/page) for konfirmasi kehadiran + presensi; show total registrasi in detail + badge
- Scan ALK: `createAbsen` flips `absence`→`attend`; auto-absence only after event end date (not during event day)

## Recent Updates [2026-07-29]

- Kas Kota: dropdown event tampilkan tanggal event (contoh `10 November 2025`) dan pakai `id_event` supaya tidak ketuker untuk nama yang sama

## File Map

Global db: `~/.claude/file-map.db` — see root CLAUDE.md for full query reference.

Project ID for sisko-v2: `8`

```bash
# Search files
sqlite3 ~/.claude/file-map.db \
  "SELECT key, path, description, exports FROM files
   WHERE project_id = 8
   AND (description LIKE '%<keyword>%' OR path LIKE '%<keyword>%')"

# Log a change
sqlite3 ~/.claude/file-map.db \
  "INSERT INTO updates (project_id, file_key, datetime, changes)
   VALUES (8, '<key>', '<YYYY/MM/DD HH:mm>', '<what changed>')"
```
