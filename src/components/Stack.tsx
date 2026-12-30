import { stack } from '../data/projects'

export default function Stack() {
  return (
    <section id="stack" className="border-t border-cream/10 py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <span className="label">03 — Stack</span>
          <span className="label text-cream/35">What I actually use</span>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group) => (
            <div key={group.title}>
              <h3 className="display text-[26px] sm:text-[30px]">{group.title}</h3>
              <p className="mt-1 text-[13px] text-mist">{group.note}</p>
              <ul className="mt-6">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline justify-between border-t border-cream/10 py-3 text-[14.5px] text-cream/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-14 max-w-[62ch] text-[13.5px] leading-relaxed text-mist">
          I keep the list to what I have shipped with. Next.js is not on it: I have poked at it, never
          studied it. The data side — SQL Server, Power BI — lives on{' '}
          <a
            href="https://moamenesam.github.io/"
            target="_blank"
            rel="noreferrer"
            className="text-cream link-underline"
          >
            my other portfolio
          </a>
          .
        </p>
      </div>
    </section>
  )
}
