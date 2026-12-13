// Pembaca QR dari frame kamera (hanya dipakai di browser).
// BarcodeDetector native hanya ada di Chrome Android/macOS/ChromeOS: Chrome
// Windows/Linux, iPhone (semua browser iOS = WebKit) dan Android tanpa Google
// Play Services tidak punya / tidak mendukung qr_code. Di sana pakai jsQR
// (dimuat saat dibutuhkan saja).

export type QrReader = (video: HTMLVideoElement) => Promise<string | null>

type NativeDetector = { detect(src: HTMLVideoElement): Promise<{ rawValue: string }[]> }
type NativeDetectorCtor = {
  new (opts: { formats: string[] }): NativeDetector
  getSupportedFormats?: () => Promise<string[]>
}

// Frame diperkecil dulu: jsQR jalan di main thread, 1280x720 penuh terlalu berat
// untuk tiap frame. 800px masih cukup untuk QR tiket yang didekatkan ke kamera.
const JSQR_MAX_EDGE = 800
const JSQR_MIN_GAP_MS = 120

export function canUseCamera() {
  return typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia
}

async function nativeReader(): Promise<QrReader | null> {
  const Ctor = (globalThis as { BarcodeDetector?: NativeDetectorCtor }).BarcodeDetector
  if (!Ctor) return null
  try {
    const formats = Ctor.getSupportedFormats ? await Ctor.getSupportedFormats() : ['qr_code']
    if (!formats.includes('qr_code')) return null
    const detector = new Ctor({ formats: ['qr_code'] })
    return async (video) => (await detector.detect(video))[0]?.rawValue ?? null
  } catch {
    return null
  }
}

async function jsqrReader(): Promise<QrReader> {
  const { default: jsQR } = await import('jsqr')
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Canvas 2D tidak tersedia')
  let last = 0
  return async (video) => {
    const now = performance.now()
    if (now - last < JSQR_MIN_GAP_MS) return null
    last = now
    const w = video.videoWidth
    const h = video.videoHeight
    if (!w || !h) return null
    const scale = Math.min(1, JSQR_MAX_EDGE / Math.max(w, h))
    const cw = Math.round(w * scale)
    const ch = Math.round(h * scale)
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw
      canvas.height = ch
    }
    ctx.drawImage(video, 0, 0, cw, ch)
    const img = ctx.getImageData(0, 0, cw, ch)
    return jsQR(img.data, cw, ch, { inversionAttempts: 'dontInvert' })?.data || null
  }
}

export async function createQrReader(): Promise<QrReader> {
  return (await nativeReader()) ?? (await jsqrReader())
}
