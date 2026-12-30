import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'

/** One accent for the whole site. */
const ACCENT = '#C9F24D'

const faces = [
  { transform: 'rotateY(0deg)', img: projects[0].image, label: 'Mehnty' },
  { transform: 'rotateY(90deg)', img: projects[1].image, label: 'Sentr' },
  { transform: 'rotateY(180deg)', img: projects[2].image, label: 'Safwa' },
  { transform: 'rotateY(-90deg)', img: projects[3].image, label: 'Screens' },
  { transform: 'rotateX(90deg)' },
  { transform: 'rotateX(-90deg)' },
]

export default function Spin() {
  const cube = useRef<HTMLDivElement>(null)
  const rot = useRef({ x: -16, y: 28 })
  const vel = useRef({ x: 0, y: 0.16 })
  const drag = useRef<{ on: boolean; px: number; py: number; dx: number; dy: number }>({
    on: false,
    px: 0,
    py: 0,
    dx: 0,
    dy: 0,
  })
  const [held, setHeld] = useState(false)

  useEffect(() => {
    let raf = 0
    const loop = () => {
      const d = drag.current
      if (!d.on) {
        rot.current.y += vel.current.y
        rot.current.x += vel.current.x
        vel.current.y *= 0.955
        vel.current.x *= 0.94
        if (Math.abs(vel.current.y) < 0.14) vel.current.y += (0.16 - vel.current.y) * 0.04
        rot.current.x = Math.max(-38, Math.min(38, rot.current.x))
      }
      if (cube.current) {
        cube.current.style.transform = `rotateX(${rot.current.x}deg) rotateY(${rot.current.y}deg)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onDown = (e: React.PointerEvent) => {
    const d = drag.current
    d.on = true
    d.px = e.clientX
    d.py = e.clientY
    d.dx = 0
    d.dy = 0
    setHeld(true)
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.on) return
    const dx = e.clientX - d.px
    const dy = e.clientY - d.py
    d.px = e.clientX
    d.py = e.clientY
    d.dx = dx
    d.dy = dy
    rot.current.y += dx * 0.45
    rot.current.x = Math.max(-38, Math.min(38, rot.current.x - dy * 0.32))
  }

  const onUp = () => {
    const d = drag.current
    if (!d.on) return
    d.on = false
    vel.current = { x: -d.dy * 0.06, y: d.dx * 0.08 }
    setHeld(false)
  }

  return (
    <section id="object" className="relative overflow-hidden border-t border-cream/10 py-24 sm:py-32">
      <div className="shell grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span className="label">02 — Object</span>
          <h2 className="mt-6 display text-[clamp(40px,6vw,76px)]">
            Take it
            <br />
            <span className="text-cream/55">for a spin.</span>
          </h2>
          <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-mist">
            A cube of the work, built in CSS 3D: drag it, throw it, and it keeps turning on its own. No
            model files, no plugin, and it still answers on a phone.
          </p>

          <p className="label mt-10 text-cream/35">
            {held ? 'Rotating by hand' : 'Idle drift · grab to control'}
          </p>
        </div>

        <div
          className="cube-stage relative flex h-[420px] touch-none select-none items-center justify-center sm:h-[520px]"
          style={{ ['--cube-accent' as string]: ACCENT }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          role="img"
          aria-label="Interactive 3D cube showing the project screens. Drag to rotate."
        >
          <div
            aria-hidden
            className="pointer-events-none absolute h-[300px] w-[300px] rounded-full opacity-40 blur-[90px] sm:h-[380px] sm:w-[380px]"
            style={{ background: ACCENT }}
          />
          <div className="cube cursor-grab active:cursor-grabbing" ref={cube}>
            {faces.map((f, i) => (
              <div
                key={i}
                className="cube-face"
                style={{ transform: `${f.transform} translateZ(calc(var(--cube-s) / 2))` }}
              >
                {f.img ? (
                  <>
                    <img src={f.img} alt="" className="h-full w-full object-cover object-top opacity-80" />
                    <span className="absolute bottom-3 left-3 z-10 text-[11px] text-cream/90">{f.label}</span>
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="display text-[clamp(38px,7vw,64px)] text-cream/85">
                      {i === 4 ? 'M.' : 'React'}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute bottom-6 h-6 w-[62%] rounded-[50%] blur-xl"
            style={{ background: `${ACCENT}22` }}
          />
        </div>
      </div>
    </section>
  )
}
