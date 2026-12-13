/* eslint-disable */
// GENERATED from app/dashboard/profil/hapus-akun/page.tsx by scripts/gen-demo-preview.mjs — do not edit; change the source or the generator and re-run.
'use client'
import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { signOut, useSession } from '@/components/demo-preview/shim/session'
import { hapusAkunSaya } from '@/components/demo-preview/shim/actions/hapus-akun'
import { ANTON, BTN, BTN_OUTLINE, ERROR, IconButton, MONO, PANEL, PAPER_INPUT, PaperHeader, PaperMain, Strip } from '@/components/pwa/paper-ui'

export default function HapusAkunPage() {
  const router = useRouter()
  const { status } = useSession()
  const [konfirmasi, setKonfirmasi] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/demo-preview/login?callbackUrl=/demo-preview/dashboard/profil/hapus-akun')
  }, [status, router])

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (konfirmasi.trim().toUpperCase() !== 'HAPUS') {
      setError('Ketik HAPUS untuk melanjutkan.')
      return
    }
    setError('')
    setBusy(true)
    try {
      const res = await hapusAkunSaya(konfirmasi)
      if (!res.ok) {
        setError(res.error)
        setBusy(false)
        return
      }
      // Sesi lama tidak boleh hidup lagi; sesi pengurus (cookie lain) tidak ikut terhapus.
      await signOut({ callbackUrl: '/hapus-akun?selesai=1' })
    } catch {
      setError('Gagal menghapus akun. Coba lagi.')
      setBusy(false)
    }
  }

  const back = <IconButton icon="chevronLeft" label="Kembali" onClick={() => router.push('/demo-preview/dashboard/profil')} className="-rotate-3" />

  return (
    <PaperMain>
      <PaperHeader title="Hapus Akun" leading={back}>
        <p className={`${MONO} mt-1 text-[12px] leading-relaxed text-[#44403c]`}>Tindakan ini tidak bisa dibatalkan.</p>
      </PaperHeader>
      <form onSubmit={submit} className="px-5 mt-6 space-y-4 pb-8">
        <section className={`px-5 py-5 space-y-3 ${PANEL}`}>
          <h2 className={`${ANTON} text-[18px] tracking-[.02em]`}>Yang dihapus</h2>
          <p className={`${MONO} text-[12px] leading-relaxed text-[#44403c]`}>
            Nama, email, No. WA, tanggal lahir, alamat, gereja, foto, kesaksian, feedback, ucapan, Amin, dan notifikasi di semua perangkatmu. Kamu langsung keluar dari akun.
          </p>
          <h2 className={`${ANTON} text-[18px] tracking-[.02em]`}>Yang tetap</h2>
          <p className={`${MONO} text-[12px] leading-relaxed text-[#44403c]`}>
            Catatan tiket dan kehadiran event tetap ada tanpa identitas (&ldquo;Akun dihapus&rdquo;) supaya angka kehadiran dan laporan dana tidak berubah.
          </p>
        </section>
        <label className="block">
          <span className={`${MONO} block text-[12px] font-bold mb-1.5`}>Ketik HAPUS untuk konfirmasi</span>
          <input
            value={konfirmasi}
            onChange={(e) => setKonfirmasi(e.target.value)}
            autoCapitalize="characters"
            autoComplete="off"
            className={PAPER_INPUT}
            placeholder="HAPUS"
          />
        </label>
        {error && <p role="alert" className={ERROR}>{error}</p>}
        <button type="submit" disabled={busy || konfirmasi.trim().toUpperCase() !== 'HAPUS'} className={BTN}>
          <Strip tone="red">{busy ? 'Menghapus…' : 'Hapus Akun Saya'}</Strip>
        </button>
        <button type="button" onClick={() => router.push('/demo-preview/dashboard/profil')} className={BTN_OUTLINE}>
          Batal
        </button>
      </form>
    </PaperMain>
  )
}
