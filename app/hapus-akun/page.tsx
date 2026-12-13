import type { Metadata } from 'next'
import Link from 'next/link'
import { Heading, LIFT, PRESS, Torn, ZineFooter, ZineHeader, ZinePage } from '@/components/landing/zine'

export const metadata: Metadata = {
  title: 'Hapus Akun — LevelUP',
  description: 'Cara menghapus akun LevelUP beserta data pribadimu.',
}

const H = 'mt-8 text-[18px] font-extrabold text-[#161616]'
const P = 'mt-2 text-[15px] leading-relaxed text-stone-700'
const UL = 'mt-2 list-disc pl-5 space-y-1 text-[15px] leading-relaxed text-stone-700'

export default async function HapusAkunPage({ searchParams }: { searchParams: Promise<{ selesai?: string }> }) {
  const { selesai } = await searchParams
  return (
    <ZinePage>
      <ZineHeader />
      <section className="px-5 sm:px-8 pt-12 pb-20 max-w-3xl mx-auto">
        <Heading n="§">Hapus Akun</Heading>
        <Torn seed={41} className="mt-8" inner="bg-[#fffdf7] px-6 sm:px-10 py-10">
          {selesai === '1' && (
            <p className="mb-6 rounded-md bg-[#ffd83d] px-4 py-3 text-[15px] font-bold text-[#161616]">
              Akunmu sudah dihapus. Terima kasih sudah bersama LevelUP.
            </p>
          )}
          <p className={P}>
            Kamu bisa menghapus akun LevelUP dan data pribadimu kapan saja, langsung dari aplikasi atau lewat halaman ini.
          </p>

          <h3 className={H}>Cara menghapus</h3>
          <ol className={`${UL} list-decimal`}>
            <li>Masuk ke akunmu (tombol di bawah).</li>
            <li>Di Profil, pilih <b>Hapus Akun</b>.</li>
            <li>Ketik <b>HAPUS</b> lalu konfirmasi. Kamu akan langsung keluar dari akun.</li>
          </ol>
          <Link href="/login?callbackUrl=/dashboard/profil/hapus-akun" className={`${LIFT} ${PRESS} mt-6 inline-block`}>
            <span className="inline-block bg-[#161616] px-6 py-3 text-[15px] font-bold text-[#ffd83d]">Masuk untuk Hapus Akun</span>
          </Link>

          <h3 className={H}>Data yang dihapus</h3>
          <ul className={UL}>
            <li>Nama, email, password, No. WA, tanggal dan tempat lahir, alamat, gereja, pendidikan, pekerjaan, dan foto profil.</li>
            <li>Kesaksian, Feedback App, ucapan dan Amin yang pernah kamu kirim.</li>
            <li>Langganan notifikasi di semua perangkat dan koneksi login Google.</li>
          </ul>

          <h3 className={H}>Data yang tetap disimpan</h3>
          <p className={P}>
            Catatan tiket dan kehadiran event tetap ada tanpa identitas (tertulis &ldquo;Akun dihapus&rdquo;) supaya angka
            kehadiran dan laporan dana kegiatan yang sudah berjalan tidak berubah. Laporan kegiatan yang ditulis PIC kota
            tetap sebagai catatan kota.
          </p>

          <h3 className={H}>Tidak bisa masuk?</h3>
          <p className={P}>
            Kirim email dari alamat yang kamu pakai mendaftar ke{' '}
            <a href="mailto:pphtgd.levelup@gmail.com?subject=Hapus%20Akun%20LevelUP" className="font-bold underline">pphtgd.levelup@gmail.com</a>
            {' '}dengan judul &ldquo;Hapus Akun LevelUP&rdquo; dan sebutkan nama serta LevelUP Kota kamu.
          </p>
          <p className={P}>
            Lihat juga <Link href="/privasi" className="font-bold underline">Kebijakan Privasi</Link>.
          </p>
        </Torn>
      </section>
      <ZineFooter />
    </ZinePage>
  )
}
