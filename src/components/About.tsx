import { asset } from '../data/projects'

const facts = [
  ['Based in', 'Minia, Egypt'],
  ['Studying', '3rd year, Computers & AI — Lotus University'],
  ['Focus', 'AI & data science'],
  ['Languages', 'Arabic (native) · English (intermediate)'],
]

export default function About() {
  return (
    <section id="about" className="border-t border-cream/10 py-24 sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <span className="label">04 — About</span>
          <h2 className="mt-5 display text-[clamp(40px,6vw,72px)]">
            Front-end first.
            <br />
            <span className="italic text-cream/80">Data next.</span>
          </h2>
          <div className="relative mt-10 hidden w-[220px] lg:block">
            <img
              src={asset('portrait.png')}
              alt="Moamen Essam"
              className="w-full [filter:grayscale(1)_contrast(1.05)]"
              loading="lazy"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
          </div>
        </div>

        <div>
          <p className="text-[16.5px] leading-[1.75] text-cream/85">
            I started with HTML and CSS, moved to React, and kept going until the screens turned into
            products: a marketplace with three roles and a real backend, a centre-management app that
            runs a working day, a bakery that takes orders on WhatsApp.
          </p>
          <p className="mt-6 text-[16.5px] leading-[1.75] text-mist">
            Most of it is in Arabic, so right-to-left layout, long words and phone screens are the
            default, not an afterthought. These days I study AI and data science, which is why the
            dashboards came next.
          </p>

          <dl className="mt-12">
            {facts.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-t border-cream/10 py-4 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="label">{k}</dt>
                <dd className="text-[14.5px] text-cream/85">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
