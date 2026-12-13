# Rilis ke Google Play (TWA)

App Android = Trusted Web Activity yang membuka `https://www.levelupgen.com`. Semua fitur tetap dari web; update web langsung sampai tanpa rilis ulang.

## Sudah ada di repo
- `app/manifest.ts` (id, scope, ikon maskable `public/icons/maskable-*.png`)
- `public/.well-known/assetlinks.json` — **isi sidik jari sebelum rilis** (lihat bawah)
- `public/sw.js` + `public/offline.html` (fallback saat tanpa internet)
- `/privasi` (Kebijakan Privasi) dan `/hapus-akun` (URL hapus akun untuk Play Console); hapus akun di app: Profil → Hapus Akun

## Build `.aab`
1. `npx @bubblewrap/cli init --manifest https://www.levelupgen.com/manifest.webmanifest`
   - Package: `com.levelupgen.app` (harus sama dengan `assetlinks.json`)
   - Aktifkan notification delegation (push memakai izin notifikasi Android 13+)
2. `bubblewrap build` → `app-release-bundle.aab`.
3. Keystore + password: simpan di password manager, **jangan** di repo (folder Bubblewrap di luar repo ini).

## Asset Links
1. Upload `.aab` ke Internal testing di Play Console.
2. Play Console → Setup → App signing → salin **SHA-256 certificate fingerprint** (App signing key). Tambahkan juga fingerprint Upload key kalau mau menguji build lokal.
3. Isi `sha256_cert_fingerprints` di `public/.well-known/assetlinks.json` (format `AA:BB:...`), deploy production (tag `release-v*`).
4. Cek `https://www.levelupgen.com/.well-known/assetlinks.json` terbuka sebagai JSON tanpa redirect. Tanpa ini app tampil dengan address bar Chrome.

## Play Console
- Privacy policy URL: `https://www.levelupgen.com/privasi`
- Data deletion URL: `https://www.levelupgen.com/hapus-akun` (+ nyatakan ada hapus akun di dalam app)
- Data Safety: sesuaikan dengan `/privasi` (nama, email, No. WA, tgl lahir, alamat, foto, kesaksian, push token; analitik)
- Akses aplikasi: buat akun tester (email + password) untuk reviewer
- Listing: ikon 512, feature graphic 1024×500, minimal 2 screenshot HP
- Akun pribadi baru: closed testing 12 tester × 14 hari sebelum Production

## Catatan
- Sesi login lama di perangkat lain tetap hidup sampai JWT habis setelah akun dihapus (isinya sudah anonim); sesi di perangkat yang menghapus langsung di-sign-out.
- Cron push tetap mati di dev (lihat CLAUDE.md); uji hapus akun hanya di DB dev/lokal.
