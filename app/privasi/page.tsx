import type { Metadata } from 'next'
import { Heading, Torn, ZineFooter, ZineHeader, ZinePage } from '@/components/landing/zine'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — LevelUP',
  description: 'Data apa yang LevelUP kumpulkan, untuk apa dipakai, dan bagaimana kamu bisa menghapusnya.',
}

const H = 'mt-8 text-[18px] font-extrabold text-[#161616]'
const P = 'mt-2 text-[15px] leading-relaxed text-stone-700'
const UL = 'mt-2 list-disc pl-5 space-y-1 text-[15px] leading-relaxed text-stone-700'

export default function PrivasiPage() {
  return (
    <ZinePage>
      <ZineHeader />
      <section className="px-5 sm:px-8 pt-12 pb-20 max-w-3xl mx-auto">
        <Heading n="§">Kebijakan Privasi</Heading>
        <Torn seed={40} className="mt-8" inner="bg-[#fffdf7] px-6 sm:px-10 py-10">
          <p className="text-[13px] font-semibold text-stone-500">Berlaku sejak 12 Desember 2026</p>
          <p className={P}>
            Aplikasi LevelUP (levelupgen.com) dikelola oleh LevelUP — The Jeremiah Generation, di bawah PPHTGD. Halaman ini
            menjelaskan data apa yang kami kumpulkan saat kamu memakai aplikasi, untuk apa, dan hak kamu atas data itu.
          </p>

          <h3 className={H}>1. Data yang kami kumpulkan</h3>
          <ul className={UL}>
            <li>Akun: nama, email, dan akun Google (kalau masuk dengan Google) atau password (kalau masuk dengan email).</li>
            <li>Profil: No. WA, jenis kelamin, tanggal dan tempat lahir, alamat dan wilayah, pendidikan, pekerjaan, gereja, LevelUP Kota, dan foto profil.</li>
            <li>Aktivitas: pendaftaran dan tiket event, kehadiran (absen), pengajuan naik level atau pindah kota.</li>
            <li>Konten yang kamu tulis: kesaksian, Feedback App, ucapan ulang tahun, dan Amin pada laporan Air Hidup.</li>
            <li>Perangkat: langganan notifikasi (endpoint push dan jenis browser) kalau kamu mengaktifkan notifikasi.</li>
            <li>Lokasi: saat petugas memindai absen di event, lokasi perangkat petugas dipakai di browser untuk memeriksa radius lokasi event. Lokasi tidak disimpan di server.</li>
            <li>Statistik pemakaian: Vercel Analytics dan analitik milik PPHTGD (analytics.pphtgd.org), termasuk rekaman sesi layar untuk memperbaiki aplikasi.</li>
          </ul>

          <h3 className={H}>2. Untuk apa data dipakai</h3>
          <ul className={UL}>
            <li>Membuat kartu anggota, tiket, dan mencatat kehadiran event.</li>
            <li>Pengurus LevelUP Kota dan Nasional mengelola anggota, event, dan laporan kegiatan.</li>
            <li>Mengirim notifikasi (pengumuman, pengingat event, ulang tahun) kalau kamu mengaktifkannya.</li>
            <li>Mengembangkan dan memperbaiki aplikasi.</li>
          </ul>
          <p className={P}>Kami tidak menjual data kamu dan tidak memakainya untuk iklan.</p>

          <h3 className={H}>3. Pihak ketiga yang memproses data</h3>
          <ul className={UL}>
            <li>Google (Masuk dengan Google).</li>
            <li>Vercel (hosting, penyimpanan foto, dan analitik).</li>
            <li>PPHTGD (verifikasi pengajuan dana kegiatan; hanya data pengajuan, bukan profil anggota).</li>
            <li>Telegram dan WhatsApp untuk notifikasi operasional pengurus (tanpa data pribadi anggota).</li>
          </ul>

          <h3 className={H}>4. Siapa yang bisa melihat data kamu</h3>
          <p className={P}>
            Pengurus LevelUP Kota dapat melihat data anggota kotanya dan pengurus Nasional dapat melihat semua anggota, untuk
            keperluan pelayanan. Kesaksian dan Feedback App yang kamu kirim hanya dibaca tim LevelUP.
          </p>

          <h3 className={H}>5. Penyimpanan dan penghapusan</h3>
          <p className={P}>
            Data disimpan selama akunmu aktif. Kamu bisa menghapus akun kapan saja dari Profil → Hapus Akun, atau lewat{' '}
            <a href="/hapus-akun" className="font-bold underline">halaman Hapus Akun</a>. Saat dihapus, data pribadi (nama,
            email, No. WA, tanggal lahir, alamat, foto, dan sejenisnya) serta kesaksian, feedback, dan langganan notifikasi
            dihapus permanen, dan kamu keluar dari semua sesi. Catatan kehadiran dan tiket event tetap disimpan tanpa identitas
            (sebagai &ldquo;Akun dihapus&rdquo;) supaya angka kehadiran event dan laporan dana lama tidak berubah. Laporan
            kegiatan yang ditulis PIC kota juga tetap sebagai catatan kota.
          </p>

          <h3 className={H}>6. Hak kamu</h3>
          <p className={P}>
            Kamu bisa mengubah data di Profil → Perubahan Data, mematikan notifikasi kapan saja, dan meminta salinan atau
            penghapusan data lewat email di bawah.
          </p>

          <h3 className={H}>7. Anak di bawah umur</h3>
          <p className={P}>
            Aplikasi ditujukan untuk pemuda gereja. Anggota di bawah 18 tahun sebaiknya mendaftar dengan sepengetahuan orang
            tua atau pembimbing.
          </p>

          <h3 className={H}>8. Perubahan kebijakan</h3>
          <p className={P}>Perubahan akan ditampilkan di halaman ini dengan tanggal berlaku yang baru.</p>

          <h3 className={H}>9. Kontak</h3>
          <p className={P}>
            Pertanyaan atau permintaan data:{' '}
            <a href="mailto:pphtgd.levelup@gmail.com" className="font-bold underline">pphtgd.levelup@gmail.com</a>
          </p>
        </Torn>
      </section>
      <ZineFooter />
    </ZinePage>
  )
}
