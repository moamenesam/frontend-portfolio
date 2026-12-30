import { useEffect, useState } from 'react'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#object', label: 'Object' },
  { href: '#stack', label: 'Stack' },
  { href: '#about', label: 'About' },
]

export default function Nav() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'border-b border-cream/10 bg-ink/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-mono text-[13px] tracking-tight text-lime">M.</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-mist">
            Moamen Essam
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-mist transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="mailto:moameneisam1@gmail.com"
          className="group flex items-center gap-2 rounded-full border border-cream/15 px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-cream/80 transition-colors hover:border-lime hover:text-lime"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          Say hello
        </a>
      </nav>
    </header>
  )
}
