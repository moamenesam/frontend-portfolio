import { useState } from 'react'
import { motion } from 'framer-motion'
import { earlier, projects } from '../data/projects'

export default function Work() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-6 border-b border-cream/10 pb-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="label">01 — Selected work</span>
            <h2 className="mt-5 display text-[clamp(40px,6vw,76px)]">
              Four products,
              <br />
              <span className="italic text-cream/80">all running.</span>
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-mist lg:justify-self-end">
            Each one is live. Open any of them: they are the real builds, not mockups.
          </p>
        </div>

        <div onMouseLeave={() => setActive(null)}>
          {projects.map((p, i) => (
            <a
              key={p.name}
              href={p.links[0].href}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative grid grid-cols-[2.2rem_1fr] items-start gap-x-3 border-b border-cream/10 py-9 sm:grid-cols-[3.2rem_1fr_auto] sm:gap-x-8 sm:py-11"
            >
              <span className="absolute inset-x-[-1.5rem] inset-y-0 -z-10 bg-cream/[0.025] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="label pt-2 text-cream/40">{p.index}</span>

              <div className="transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="display text-[clamp(30px,4.6vw,54px)]">{p.name}</h3>
                  <span className="label pb-1">{p.kicker}</span>
                </div>
                <p className="mt-3 max-w-[56ch] text-[14.5px] leading-relaxed text-mist">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-cream/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/55"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <img
                  src={p.image}
                  alt={`${p.name} screen`}
                  className="mt-6 block w-full border border-cream/10 sm:hidden"
                  loading="lazy"
                />
              </div>

              <div className="col-span-2 mt-5 flex items-center justify-between gap-6 transition-opacity duration-300 group-hover:opacity-0 sm:col-span-1 sm:mt-2 sm:flex-col sm:items-end">
                <span className="label">{p.year}</span>
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-[13px] text-cream/60 transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-10">
          <span className="label shrink-0">Earlier</span>
          <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2">
            {earlier.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] text-mist transition-colors hover:text-cream link-underline"
                >
                  {e.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
        animate={{ opacity: active !== null ? 1 : 0, x: active !== null ? 0 : 18 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <div className="h-[208px] w-[320px] overflow-hidden border border-cream/15 bg-coal shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
          {projects.map((p, i) => (
            <img
              key={p.name}
              src={p.image}
              alt=""
              className={`h-full w-full object-cover object-top ${i === active ? 'block' : 'hidden'}`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
