/**
 * Hapus akun anggota = ANONIMKAN (keputusan user, syarat Google Play): data pribadi + konten pribadi dihapus, login
 * diputus, tapi baris `peserta` (id, usercode, userlevel), `registrasi` dan `absen` tetap supaya Total Hadir event,
 * jumlah peserta di pengajuan dana dan Surat Keuangan tidak berubah. Hanya server; pemanggil WAJIB memastikan id = sesi.
 */
import { del } from '@vercel/blob'
import { db } from '@/lib/db'
import { isOurBlob } from '@/lib/profile-photo'
import { hapusYatim } from '@/lib/push/lepas'
import { setActionLabel } from '@/lib/request-context'

export const NAMA_AKUN_DIHAPUS = 'Akun dihapus'

export type HapusAkunResult = { ok: true } | { ok: false; error: string }

export async function anonimkanPeserta(id: number): Promise<HapusAkunResult> {
  const peserta = await db.peserta.findUnique({ where: { id_peserta: id }, select: { foto: true, status: true } })
  if (!peserta) return { ok: false, error: 'Data anggota tidak ditemukan.' }
  setActionLabel('peserta.hapus-akun')
  const idStr = String(id)

  await db.$transaction(async (tx) => {
    await tx.peserta.update({
      where: { id_peserta: id },
      data: {
        nama: NAMA_AKUN_DIHAPUS, email: '', password: '', nowa: '', gender: '', alamat: '', tgllahir: '', tempatlahir: '',
        gereja: '', kotalevelup: '', foto: '', pendidikan: '', jurusan: '', pekerjaan: '', provinsi: '', kabupaten: '',
        kecamatan: '', desa: '', id_tempat_kerja: null, status: 'suspend',
      },
    })
    // Login: baris yang juga pengurus hanya dilepas dari peserta (sesi pengurus tetap jalan), selain itu dihapus
    // supaya login Google berikutnya dengan email yang sama dianggap akun baru (/daftar).
    await tx.auth_users.deleteMany({ where: { id_peserta: id, id_pengurus: null } })
    await tx.auth_users.updateMany({ where: { id_peserta: id }, data: { id_peserta: null } })
    await tx.kesaksian.deleteMany({ where: { id_peserta: idStr } })
    await tx.feedback_app.deleteMany({ where: { id_peserta: idStr } })
    await tx.pindah_kota.deleteMany({ where: { id_peserta: idStr } })
    await tx.upgrade.deleteMany({ where: { id_peserta: idStr } })
    await tx.beta_akses.deleteMany({ where: { id_peserta: id } })
    // Email di baris absen dikosongkan; baris absennya tetap (hitungan hadir).
    await tx.absen.updateMany({ where: { OR: [{ id_peserta_int: id }, { id_peserta: idStr }] }, data: { email: '' } })
  })

  // Tabel raw SQL (tanpa FK, tidak ikut audit log). Gagal di sini tidak membatalkan anonimisasi di atas; di-log.
  try {
    const postingan = await db.$queryRaw<{ id: number }[]>`
      SELECT id_pengumuman AS id FROM pengumuman WHERE target_tipe = 'ultah' AND target_nilai LIKE ${`${id}:%`}`
    for (const { id: idP } of postingan) {
      await db.$executeRaw`DELETE FROM ultah_ucapan WHERE id_pengumuman = ${idP}`
      await db.$executeRaw`DELETE FROM ultah_like WHERE id_pengumuman = ${idP}`
      await db.$executeRaw`DELETE FROM pengumuman WHERE id_pengumuman = ${idP}`
    }
    const aktivasi = JSON.stringify({ semua: false, kota: [], peserta: [id] })
    await db.$executeRaw`DELETE FROM pengumuman WHERE target_tipe = 'aktivasi' AND target_json = ${aktivasi}`
    await db.$executeRaw`DELETE FROM ultah_ucapan WHERE id_dari = ${id}`
    await db.$executeRaw`DELETE FROM ultah_like WHERE id_peserta = ${id} OR id_target = ${id}`
    await db.$executeRaw`DELETE FROM ww_amin WHERE id_peserta = ${id}`
    await db.$executeRaw`DELETE FROM ww_peserta WHERE id_peserta = ${id}`
    await db.$executeRaw`UPDATE push_subscription SET id_peserta = NULL WHERE id_peserta = ${id}`
    await hapusYatim()
    await db.$executeRaw`DELETE FROM push_kirim WHERE kunci LIKE ${`ultah-diri:%:${id}`} OR kunci LIKE ${`air:%:${id}:%`}`
  } catch (err) {
    console.error('[hapus-akun] pembersihan tabel raw gagal', err)
  }

  if (isOurBlob(peserta.foto)) {
    const token = process.env.BLOB_READ_WRITE_TOKEN
    if (token) await del(peserta.foto, { token }).catch((err) => console.error('[hapus-akun] foto tidak terhapus', err))
  }
  return { ok: true }
}
