'use server'
import { anonimkanPeserta, type HapusAkunResult } from '@/lib/hapus-akun'
import { sessionPesertaId } from '@/lib/peserta-session'

/** Selalu untuk peserta yang login; tidak pernah menerima id dari client. Client wajib signOut setelah sukses. */
export async function hapusAkunSaya(konfirmasi: string): Promise<HapusAkunResult> {
  const id = await sessionPesertaId()
  if (!id) return { ok: false, error: 'Silakan login ulang.' }
  if (konfirmasi.trim().toUpperCase() !== 'HAPUS') return { ok: false, error: 'Ketik HAPUS untuk melanjutkan.' }
  try {
    return await anonimkanPeserta(id)
  } catch (err) {
    console.error('[hapus-akun] gagal', err)
    return { ok: false, error: 'Gagal menghapus akun, coba lagi.' }
  }
}
