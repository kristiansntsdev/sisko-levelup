'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button, Card } from '@/components/ui'
import { createAbsen, getPesertaPreview } from '@/lib/actions/absen'
import { getEventLocation, getEventSesi } from '@/lib/actions/event'
import type { EventSesiRow } from '@/lib/event-sesi'
import { decodeQR, type QRPayload } from '@/lib/qr'
import { canUseCamera, createQrReader } from '@/lib/qr-scan'

type ScanStatus = 'loading' | 'scanning' | 'stopped' | 'error' | 'unsupported'
type LocationStatus = 'idle' | 'checking' | 'inside' | 'outside' | 'unavailable'

function haversineM(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

type Preview = {
  payload: QRPayload
  nama: string
  gereja: string
}

function sesiLabel(s: EventSesiRow): string {
  const jam = [s.jam_mulai, s.jam_selesai].filter(Boolean).join('–')
  const badge = s.wajib ? '' : ' · opsional'
  return jam ? `${s.nama} (${jam})${badge}` : `${s.nama}${badge}`
}

export function ScannerClient({ backUrl = '/alk' }: { backUrl?: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const eventId = searchParams.get('eventId') ?? ''
  const initialSesiId = Number(searchParams.get('sesiId') || 0) || null

  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const rafRef = useRef<number>(0)
  const facingModeRef = useRef<'environment' | 'user'>('environment')
  const watchIdRef = useRef<number>(-1)

  const [scanStatus, setScanStatus] = useState<ScanStatus>('loading')
  const [errorMsg, setErrorMsg] = useState('')
  const [preview, setPreview] = useState<Preview | null>(null)
  const [confirming, setConfirming] = useState(false)
  const [confirmError, setConfirmError] = useState('')
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment')
  const [locationStatus, setLocationStatus] = useState<LocationStatus>('idle')
  const [locationDistance, setLocationDistance] = useState<number | null>(null)
  const [sesiList, setSesiList] = useState<EventSesiRow[]>([])
  const [selectedSesiId, setSelectedSesiId] = useState<number | null>(initialSesiId)

  useEffect(() => {
    if (!eventId) return
    let stop = false
    void getEventSesi(Number(eventId)).then((rows) => {
      if (stop) return
      setSesiList(rows)
      if (rows.length === 0) {
        setSelectedSesiId(null)
        return
      }
      setSelectedSesiId((prev) => {
        if (prev != null && rows.some((r) => r.id_sesi === prev)) return prev
        return rows[0].id_sesi
      })
    })
    return () => { stop = true }
  }, [eventId])

  useEffect(() => {
    if (!eventId || !('geolocation' in navigator)) return
    let evLat: number, evLon: number, evRadius: number

    async function init() {
      setLocationStatus('checking')
      const loc = await getEventLocation(Number(eventId))
      if (!loc || !loc.longlatevent) { setLocationStatus('idle'); return }
      const parts = loc.longlatevent.split(',').map(Number)
      if (parts.length < 2 || parts.some(isNaN) || loc.radius <= 0) { setLocationStatus('idle'); return }
      ;[evLat, evLon] = parts
      evRadius = loc.radius
      watchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          const dist = haversineM(pos.coords.latitude, pos.coords.longitude, evLat, evLon)
          setLocationDistance(Math.round(dist))
          setLocationStatus(dist <= evRadius ? 'inside' : 'outside')
        },
        () => setLocationStatus('unavailable'),
        { enableHighAccuracy: true, timeout: 10000 },
      )
    }

    init()
    return () => { if (watchIdRef.current !== -1) navigator.geolocation.clearWatch(watchIdRef.current) }
  }, [eventId])

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }, [])

  const handleQRDetected = useCallback(async (raw: string) => {
    stopCamera()
    const payload = decodeQR(raw)
    if (!payload) {
      setErrorMsg('QR tidak valid.')
      setScanStatus('error')
      return
    }
    if (eventId && payload.ev !== eventId) {
      setErrorMsg(`QR ini untuk event lain (event #${payload.ev}), bukan event #${eventId}.`)
      setScanStatus('error')
      return
    }
    const peserta = await getPesertaPreview(Number(payload.p))
    setPreview({
      payload,
      nama: peserta?.nama ?? `Peserta #${payload.p}`,
      gereja: peserta?.gereja ?? '',
    })
  }, [eventId, stopCamera])

  const startScanning = useCallback(async () => {
    setPreview(null)
    setConfirmError('')
    if (!canUseCamera()) {
      setScanStatus('unsupported')
      return
    }
    setScanStatus('loading')
    let stopped = false
    const readerP = createQrReader()
    readerP.catch(() => {}) // ditangani setelah kamera menyala
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingModeRef.current, width: { ideal: 1280 }, height: { ideal: 720 } },
      })
      streamRef.current = stream
      const video = videoRef.current!
      video.srcObject = stream
      await video.play()
      const readQr = await readerP.catch(() => null)
      if (!readQr) {
        stopCamera()
        setErrorMsg('Gagal memuat pembaca QR. Periksa koneksi lalu coba lagi.')
        setScanStatus('error')
        return
      }
      setScanStatus('scanning')
      async function scan() {
        if (stopped || !readQr) return
        try {
          const raw = await readQr(videoRef.current!)
          if (raw && !stopped) {
            stopped = true
            await handleQRDetected(raw)
            return
          }
        } catch { /* per-frame errors are normal */ }
        rafRef.current = requestAnimationFrame(scan)
      }
      rafRef.current = requestAnimationFrame(scan)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : ''
      setScanStatus('error')
      setErrorMsg(
        msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('denied')
          ? 'Izin kamera ditolak. Aktifkan kamera di pengaturan browser.'
          : 'Tidak dapat mengakses kamera.',
      )
    }
    return () => { stopped = true }
  }, [handleQRDetected, stopCamera])

  useEffect(() => {
    const cleanup = startScanning()
    return () => {
      cleanup?.then?.((fn) => fn?.())
      cancelAnimationFrame(rafRef.current)
      streamRef.current?.getTracks().forEach((t) => t.stop())
    }
  }, [startScanning])

  function handleStop() {
    stopCamera()
    if (videoRef.current) videoRef.current.srcObject = null
    setScanStatus('stopped')
  }

  function handleFlip() {
    stopCamera()
    const next = facingModeRef.current === 'environment' ? 'user' : 'environment'
    facingModeRef.current = next
    setFacingMode(next)
    startScanning()
  }

  async function handleConfirm() {
    if (!preview) return
    if (sesiList.length > 0 && selectedSesiId == null) {
      setConfirmError('Pilih sesi absen dulu.')
      return
    }
    setConfirming(true)
    setConfirmError('')
    try {
      const result = await createAbsen(
        preview.payload,
        sesiList.length > 0 ? selectedSesiId : null,
      )
      if (result.success) {
        router.push(`/alk/data-peserta?nama=${encodeURIComponent(result.nama)}&gereja=${encodeURIComponent(result.gereja)}`)
        return
      }
      if (result.reason === 'already_scanned') {
        setConfirmError('Peserta ini sudah diabsen di sesi ini.')
      } else if (result.reason === 'sesi_required') {
        setConfirmError('Pilih sesi absen dulu.')
      } else if (result.reason === 'sesi_invalid') {
        setConfirmError('Sesi tidak valid. Pilih ulang sesi.')
      } else if (result.reason === 'invalid_payload') {
        setConfirmError('QR tidak lengkap. Minta peserta buka ulang tiketnya.')
      } else if (result.reason === 'nasional_only') {
        setConfirmError('Event nasional hanya bisa di-scan Sekretariat Nasional.')
      } else if (
        result.reason === 'lokasi_required' ||
        result.reason === 'lokasi_invalid' ||
        result.reason === 'lokasi_conflict'
      ) {
        setConfirmError('Event multi-lokasi: scan dari Sekretariat v2.')
      } else if (result.reason === 'unauthorized') {
        setConfirmError('Sesi login habis, silakan login ulang.')
        router.push('/admin')
      } else {
        setConfirmError('Gagal menyimpan absen. Coba lagi.')
      }
    } catch {
      setConfirmError('Gagal menyimpan absen. Cek koneksi lalu coba lagi.')
    }
    setConfirming(false)
  }

  function handleScanAgain() {
    setPreview(null)
    setConfirmError('')
    startScanning()
  }

  const statusText =
    scanStatus === 'scanning' ? 'Arahkan kamera ke QR Code tiket'
    : scanStatus === 'loading' ? 'Memulai kamera...'
    : scanStatus === 'stopped' ? 'Kamera dimatikan'
    : ''

  const selectedSesi = sesiList.find((s) => s.id_sesi === selectedSesiId) ?? null

  return (
    <main className="min-h-screen bg-bg pb-safe flex flex-col">

      {/* Nav */}
      <nav className="w-full sticky top-0 z-10 bg-surface border-b border-border">
        <div className="max-w-sm mx-auto px-5 pt-6 pb-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => { stopCamera(); router.push(backUrl) }}
              className="text-sm text-muted hover:text-fg transition-colors"
            >
              ← Kembali
            </button>
            {eventId && <p className="text-xs text-muted">Event #{eventId}</p>}
          </div>
          {sesiList.length > 0 && (
            <div>
              <p className="text-[12px] font-medium text-fg2 mb-1">Sesi absen</p>
              <select
                value={selectedSesiId ?? ''}
                onChange={(e) => setSelectedSesiId(Number(e.target.value) || null)}
                className="w-full px-3 py-2.5 border-[1.5px] border-border rounded-input text-[14px] bg-surface text-fg outline-none focus:border-accent appearance-none"
              >
                {sesiList.map((s) => (
                  <option key={s.id_sesi} value={s.id_sesi}>{sesiLabel(s)}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </nav>

      {/* Preview — shown after QR detected */}
      {preview && (
        <div className="max-w-sm mx-auto w-full px-5 py-4 flex flex-col gap-3">
          <Card variant="elevated" className="p-4 flex flex-col gap-3">
            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-1">Peserta ditemukan</p>
              <p className="text-lg font-bold text-fg">{preview.nama}</p>
              {preview.gereja && <p className="text-sm text-muted mt-0.5">{preview.gereja}</p>}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green font-medium">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              Event #{preview.payload.ev} sesuai
            </div>
            {selectedSesi && (
              <p className="text-[12px] text-muted">Sesi: <span className="font-semibold text-fg">{selectedSesi.nama}</span></p>
            )}
            {locationStatus === 'outside' && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-[10px] bg-red-light">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <p className="text-[12px] text-red font-semibold">Anda diluar lokasi event, tidak bisa absen.</p>
              </div>
            )}
            {confirmError && <p className="text-sm text-red font-medium">{confirmError}</p>}
            <div className="flex gap-2">
              <Button variant="secondary" fullWidth onClick={handleScanAgain} disabled={confirming}>
                Scan Ulang
              </Button>
              <Button
                fullWidth
                onClick={handleConfirm}
                disabled={confirming || locationStatus === 'outside' || (sesiList.length > 0 && selectedSesiId == null)}
              >
                {confirming ? 'Menyimpan...' : 'Absen Peserta'}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Camera + Controls — vertically centered */}
      {!preview && (
        <div className="flex-1 flex flex-col justify-center gap-4">

          <div className="max-w-sm mx-auto w-full px-5">
            <div className="relative w-full overflow-hidden rounded-card bg-fg" style={{ aspectRatio: '4/3' }}>
              <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" muted playsInline autoPlay />

              {scanStatus === 'loading' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2" style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
                </div>
              )}

              {scanStatus === 'stopped' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-fg">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--subtle)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  <p className="text-sm" style={{ color: 'var(--subtle)' }}>Kamera dimatikan</p>
                </div>
              )}

              {(scanStatus === 'error' || scanStatus === 'unsupported') && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 bg-fg">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--red-light)" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
                  </svg>
                  <p className="text-sm text-center" style={{ color: 'var(--red-light)' }}>
                    {scanStatus === 'unsupported'
                      ? 'Browser ini tidak bisa membuka kamera. Buka di Chrome atau Safari.'
                      : errorMsg}
                  </p>
                </div>
              )}

              {scanStatus === 'scanning' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-3/5 h-3/5">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-accent" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-[3px] border-r-[3px] border-accent" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[3px] border-l-[3px] border-accent" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-accent" />
                    <div className="absolute inset-x-0 top-0 h-0.5 bg-accent opacity-80" style={{ animation: 'scan-line 2s ease-in-out infinite' }} />
                  </div>
                </div>
              )}

              {locationStatus === 'outside' && (
                <div className="absolute bottom-0 inset-x-0 bg-red/85 px-4 py-3 flex items-center gap-2.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  <p className="text-white text-[13px] font-semibold flex-1">Anda sedang diluar lokasi event</p>
                  {locationDistance !== null && (
                    <span className="text-white/80 text-[11px] shrink-0">{locationDistance}m</span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="max-w-sm mx-auto w-full px-5 flex flex-col gap-3">
            {statusText && <p className="text-sm text-muted text-center">{statusText}</p>}

            {scanStatus === 'scanning' && (
              <div className="flex gap-2">
                <Button variant="secondary" fullWidth onClick={handleStop}>
                  Stop Kamera
                </Button>
                <Button variant="secondary" fullWidth onClick={handleFlip}>
                  {facingMode === 'environment' ? '🔄 Kamera Depan' : '🔄 Kamera Belakang'}
                </Button>
              </div>
            )}

            {(scanStatus === 'stopped' || scanStatus === 'error') && (
              <Button variant="secondary" fullWidth onClick={() => startScanning()}>
                Nyalakan Kamera
              </Button>
            )}
          </div>

        </div>
      )}

    </main>
  )
}
