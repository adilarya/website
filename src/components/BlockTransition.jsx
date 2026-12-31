import { useLayoutEffect as useEffect, useRef } from 'react'

// Full-screen takeover drawn on one canvas. The site and the terminal are both
// black, so plain black blocks would be invisible: each block arrives white and
// then burns down to black, which reads as a bright ring sweeping out from the
// click. Mode 'in' covers the page; 'out' plays the same wave to uncover it.
const CELL = 46
const POP = 130    // ms for a block to grow (or shrink)
const BURN = 240   // ms to fade between white and black
const SPREAD = 520 // ms for the wave to reach the farthest corner
const LIFE = POP + BURN

const SHADES = [255, 255, 236, 205, 160] // slight variation so it isn't a flat sheet

function buildCells(origin, vw, vh) {
  const far = Math.max(
    Math.hypot(origin.x, origin.y),
    Math.hypot(vw - origin.x, origin.y),
    Math.hypot(origin.x, vh - origin.y),
    Math.hypot(vw - origin.x, vh - origin.y),
  ) || 1
  const cells = []
  for (let x = 0; x < vw; x += CELL) {
    for (let y = 0; y < vh; y += CELL) {
      const d = Math.hypot(x + CELL / 2 - origin.x, y + CELL / 2 - origin.y) / far
      cells.push({
        x, y,
        delay: d * SPREAD + Math.random() * 60,
        shade: SHADES[(Math.random() * SHADES.length) | 0],
      })
    }
  }
  return cells
}

const clamp01 = (v) => Math.min(1, Math.max(0, v))

export default function BlockTransition({ mode, origin, onComplete }) {
  const ref = useRef(null)
  const done = useRef(onComplete)
  done.current = onComplete
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(() => done.current(), 60)
      return () => clearTimeout(t)
    }
    const canvas = ref.current
    const vw = window.innerWidth, vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = vw * dpr
    canvas.height = vh * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    const cells = buildCells(origin, vw, vh)
    const total = SPREAD + 60 + LIFE

    const draw = (now) => {
      ctx.clearRect(0, 0, vw, vh)
      for (const c of cells) {
        const t = now - c.delay
        // in: grow white, burn to black. out: black heats to white, then shrinks.
        const size = mode === 'in' ? clamp01(t / POP) : 1 - clamp01((t - BURN) / POP)
        if (size <= 0) continue
        const heat = mode === 'in' ? 1 - clamp01((t - POP) / BURN) : clamp01(t / BURN)
        const v = Math.round(c.shade * heat * heat)
        ctx.fillStyle = `rgb(${v},${v},${v})`
        const s = size === 1 ? CELL + 0.5 : CELL * size // overlap hides seams once full
        const o = size === 1 ? 0 : (CELL - s) / 2
        ctx.fillRect(c.x + o, c.y + o, s, s)
      }
    }

    draw(0) // before first paint, so 'out' never flashes the new page
    let raf, start
    const tick = (now) => {
      start ??= now
      draw(now - start)
      if (now - start < total) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    // a timer, not the last frame, so a background tab still finishes
    const t = setTimeout(() => done.current(), total + 40)
    return () => { cancelAnimationFrame(raf); clearTimeout(t) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (reduced) return <div className="fixed inset-0 z-[100] bg-black" aria-hidden="true" />
  return <canvas ref={ref} className="fixed inset-0 z-[100] h-full w-full" aria-hidden="true" />
}
