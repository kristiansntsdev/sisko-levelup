'use client'
/* eslint-disable @typescript-eslint/no-unused-vars */
// Hapus akun tidak berjalan di demo: akun demo tidak boleh hilang.
type Result = { ok: true } | { ok: false; error: string }

export async function hapusAkunSaya(_konfirmasi: string): Promise<Result> {
  return { ok: false, error: 'Belum tersedia di demo.' }
}
