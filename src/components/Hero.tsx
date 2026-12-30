import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import SplineStage from './SplineStage'
import { asset } from '../data/projects'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function Hero() {
  const wrap = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })

  const robotOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const robotScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92])
  const humanOpacity = useTransform(scrollYProgress, [0.22, 0.62], [0, 1])
  const humanClip = useTransform(scrollYProgress, [0.22, 0.72], [100, 0])
  const humanY = useTransform(scrollYProgress, [0.22, 0.8], [70, 0])
  const clipPath = useTransform(humanClip, (v) => `inset(${v}% 0% 0% 0%)`)

  return (
    <section ref={wrap} id="top" className="relative h-[155svh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-1/3 h-[520px] w-[520px] rounded-full bg-lime/[0.07] blur-[150px]"
        />

        <div className="shell relative z-10 grid flex-1 grid-cols-1 items-center gap-6 pb-6 pt-24 lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 lg:pt-20">
          <div>
            <motion.p
              className="label"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            >
              Front-end developer · Minia, Egypt
            </motion.p>

            <h1 className="mt-6 display text-[clamp(58px,12vw,138px)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, ease: EASE, delay: 0.16 }}
                >
                  Moamen
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block pl-[0.04em] italic text-cream/85"
                  initial={{ y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, ease: EASE, delay: 0.28 }}
                >
                  Essam
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="mt-7 max-w-[46ch] text-[15px] leading-relaxed text-mist sm:text-base"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            >
              I build interfaces in React and TypeScript: Arabic-first products, dashboards, and the
              small details that make a screen feel finished.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.62 }}
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3 text-[13px] font-medium text-ink transition-colors hover:bg-lime"
              >
                See the work
                <span aria-hidden className="transition-transform group-hover:translate-y-[2px]">
                  ↓
                </span>
              </a>
              <a
                href="mailto:moameneisam1@gmail.com"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/70 link-underline"
              >
                moameneisam1@gmail.com
              </a>
            </motion.div>
          </div>

          <motion.div
            className="relative mx-auto w-full max-w-[520px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          >
            <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[560px]">
              <motion.div
                className="absolute inset-0"
                style={reduce ? undefined : { opacity: robotOpacity, scale: robotScale }}
              >
                <SplineStage className="h-full w-full" />
              </motion.div>

              <motion.div
                className="absolute inset-x-0 bottom-0 top-2 flex items-end justify-center"
                style={reduce ? undefined : { opacity: humanOpacity, clipPath, y: humanY }}
                initial={false}
              >
                <img
                  src={asset('portrait.png')}
                  alt="Moamen Essam"
                  className="h-full w-auto object-contain [filter:grayscale(1)_contrast(1.06)_brightness(0.96)]"
                  draggable={false}
                />
              </motion.div>

              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-4 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent"
              />
            </div>

            <div className="label mt-1 flex items-center justify-between">
              <span>3D scene · drag it</span>
              <span className="relative hidden text-cream/35 sm:block">
                <motion.span className="absolute right-0 top-0 whitespace-nowrap" style={reduce ? undefined : { opacity: robotOpacity }}>
                  Scroll to meet the human
                </motion.span>
                <motion.span className="absolute right-0 top-0 whitespace-nowrap" style={reduce ? undefined : { opacity: humanOpacity }}>
                  Moamen Essam · Minia
                </motion.span>
              </span>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 border-t border-cream/10">
          <div className="shell flex items-center justify-between gap-6 py-4">
            <span className="label">Open to front-end work</span>
            <span className="label hidden sm:block">React · TypeScript · Tailwind</span>
            <span className="label flex items-center gap-2">
              Scroll
              <span aria-hidden className="inline-block h-px w-8 bg-cream/30" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
