const words = ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Supabase', 'Arabic RTL', 'Figma', 'Git']

export default function Ticker() {
  const row = [...words, ...words]
  return (
    <div className="fade-edges overflow-hidden border-y border-cream/10 py-4">
      <div className="marquee-track items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {row.map((w, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="px-6 font-mono text-[11px] uppercase tracking-[0.26em] text-cream/45">
                  {w}
                </span>
                <span aria-hidden className="h-1 w-1 rotate-45 bg-lime/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
