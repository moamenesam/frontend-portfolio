const links = [
  { label: 'GitHub', href: 'https://github.com/moamenesam' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/moamen-essam' },
  { label: 'WhatsApp', href: 'https://wa.me/201090940804' },
  { label: 'Data portfolio', href: 'https://moamenesam.github.io/' },
]

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-cream/10 pt-24">
      <div className="shell">
        <span className="label">05 — Contact</span>

        <h2 className="mt-6 display text-[clamp(46px,9vw,120px)]">
          Let&rsquo;s build
          <br />
          <span className="italic text-cream/80">something.</span>
        </h2>

        <div className="mt-12 grid gap-10 border-t border-cream/10 pt-10 lg:grid-cols-[1.1fr_0.9fr]">
          <a
            href="mailto:moameneisam1@gmail.com"
            className="group inline-flex items-baseline gap-4 self-start"
          >
            <span className="display text-[clamp(24px,3.6vw,42px)] text-cream link-underline">
              moameneisam1@gmail.com
            </span>
            <span
              aria-hidden
              className="font-mono text-[12px] text-mist transition-transform duration-300 group-hover:translate-x-1 group-hover:text-lime"
            >
              ↗
            </span>
          </a>

          <ul className="grid grid-cols-2 gap-y-4 sm:gap-y-3 lg:justify-items-end">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-cream"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="label">© 2026 Moamen Essam</span>
          <span className="label text-cream/30">
            React · TypeScript · Tailwind CSS · Spline · Framer Motion
          </span>
        </div>
      </div>
    </footer>
  )
}
