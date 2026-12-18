import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Button } from '../components/ui'

const VIEW = 260 // px, square crop viewport shown as a circle
const OUT = 512 // px, exported avatar size

/** Crop-and-position modal shown after a profile photo is chosen. */
export default function PhotoCropper({
  src,
  onCancel,
  onRetry,
  onSave,
}: {
  src: string
  onCancel: () => void
  onRetry: () => void
  onSave: (croppedUrl: string) => void
}) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null)
  const [failed, setFailed] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 }) // offset of image centre from viewport centre
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null)

  // base scale makes the image cover the viewport at zoom = 1
  const base = nat ? VIEW / Math.min(nat.w, nat.h) : 1
  const scale = base * zoom
  const dispW = nat ? nat.w * scale : 0
  const dispH = nat ? nat.h * scale : 0

  const clamp = (x: number, y: number) => {
    const mx = Math.max(0, (dispW - VIEW) / 2)
    const my = Math.max(0, (dispH - VIEW) / 2)
    return { x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) }
  }

  // keep the image covering the circle when zooming out
  useEffect(() => {
    setPos((p) => clamp(p.x, p.y))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, nat])

  const down = (e: PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    drag.current = { px: e.clientX, py: e.clientY, ox: pos.x, oy: pos.y }
  }
  const move = (e: PointerEvent) => {
    if (!drag.current) return
    setPos(clamp(drag.current.ox + e.clientX - drag.current.px, drag.current.oy + e.clientY - drag.current.py))
  }
  const up = () => (drag.current = null)

  const save = () => {
    const img = imgRef.current
    if (!img || !nat) return
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = OUT
    const ctx = canvas.getContext('2d')
    if (!ctx) return setFailed(true)
    // viewport -> source rect
    const sw = VIEW / scale
    const sx = nat.w / 2 - pos.x / scale - sw / 2
    const sy = nat.h / 2 - pos.y / scale - sw / 2
    ctx.drawImage(img, sx, sy, sw, sw, 0, 0, OUT, OUT)
    onSave(canvas.toDataURL('image/jpeg', 0.92))
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-white/40 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Crop your photo"
        className="w-[390px] rounded-3xl bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
      >
        {failed ? (
          <>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fdecee] text-danger">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v6M12 16.5v.5" />
              </svg>
            </div>
            <h2 className="mt-4 text-center text-[22px] font-bold text-ink">Upload failed</h2>
            <p className="mt-2 text-center text-[13px] text-ink-soft">
              We couldn&apos;t read that image. Please try again with a PNG or JPG under 5MB.
            </p>
            <Button className="mt-6" onClick={onRetry}>
              Try Again
            </Button>
            <Button variant="ghost" className="mt-2" onClick={onCancel}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            <h2 className="text-center text-[22px] font-bold text-ink">Crop your photo</h2>
            <p className="mt-2 text-center text-[13px] text-ink-soft">Drag to reposition, zoom to fit.</p>

            <div
              className="relative mx-auto mt-5 touch-none select-none overflow-hidden rounded-full bg-zinc-200"
              style={{ width: VIEW, height: VIEW, cursor: drag.current ? 'grabbing' : 'grab' }}
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
            >
              <img
                ref={imgRef}
                src={src}
                alt=""
                draggable={false}
                onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
                onError={() => setFailed(true)}
                className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
                style={{
                  width: dispW || 'auto',
                  height: dispH || 'auto',
                  transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
                }}
              />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/10" />
            </div>

            <div className="mt-5 flex items-center gap-3 px-2">
              <span className="text-[11px] text-ink-soft">−</span>
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                aria-label="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="h-1 flex-1 cursor-pointer accent-black"
              />
              <span className="text-[11px] text-ink-soft">+</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button disabled={!nat} onClick={save}>
                Save photo
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
