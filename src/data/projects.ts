export type ProjectLink = { label: string; href: string }

export type Project = {
  index: string
  name: string
  kicker: string
  summary: string
  stack: string[]
  image: string
  year: string
  links: ProjectLink[]
}

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const projects: Project[] = [
  {
    index: '01',
    name: 'Mehnty',
    kicker: 'Marketplace · three roles',
    summary:
      'Customers post a home job, technicians send a price, an admin checks ID and criminal-record papers before anyone can take work. Built end to end in English and Arabic.',
    stack: ['React', 'Supabase', 'Realtime', 'EN / AR'],
    image: asset('work/mehnty.jpg'),
    year: '2026',
    links: [
      { label: 'Live app', href: 'https://moamenesam.github.io/mehnty-sb/' },
      { label: 'Local-data build', href: 'https://moamenesam.github.io/mehnty-app/' },
    ],
  },
  {
    index: '02',
    name: 'Sentr',
    kicker: 'Centre management',
    summary:
      'A tutoring centre runs its day on it: groups, attendance, monthly payments and late fees on one phone screen, Arabic first and built for a slow connection.',
    stack: ['React', 'Arabic RTL', 'Installable'],
    image: asset('work/sentr.jpg'),
    year: '2026',
    links: [{ label: 'Open app', href: 'https://moamenesam.github.io/sentr/' }],
  },
  {
    index: '03',
    name: 'Safwa Bakery',
    kicker: 'Ordering site',
    summary:
      'A bakery menu with quantity steppers, an order that leaves straight for WhatsApp, and a printable price list for the counter.',
    stack: ['Supabase', 'Arabic RTL', 'WhatsApp orders'],
    image: asset('work/safwa.jpg'),
    year: '2026',
    links: [{ label: 'Open site', href: 'https://safwa-bakery.vercel.app/' }],
  },
  {
    index: '04',
    name: 'Mehnty Screens',
    kicker: 'Design system',
    summary:
      'Every screen of Mehnty as a click-through walkthrough: 170 screens across customer, technician and admin, in both languages.',
    stack: ['React', 'Design system', 'EN / AR'],
    image: asset('work/mehnty-screens.jpg'),
    year: '2026',
    links: [{ label: 'Walkthrough', href: 'https://moamenesam.github.io/mehnty-web/' }],
  },
]

export const earlier: ProjectLink[] = [
  { label: 'Clinic System — HTML, CSS, JS', href: 'https://mo-clinicsystem.netlify.app' },
  { label: 'Yala Sharm — tourism site, Bootstrap', href: 'https://moamen-yala-sharm-184c67.netlify.app' },
  { label: 'Portfolio v1 — React', href: 'https://moamenessam-profile-dev.netlify.app' },
]

export const stack = [
  {
    title: 'Interface',
    note: 'The part people touch.',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'],
  },
  {
    title: 'Data & integration',
    note: 'Where the screen gets its facts.',
    items: ['REST APIs', 'Supabase (auth, realtime)', 'JSON', 'SQL Server'],
  },
  {
    title: 'Design & delivery',
    note: 'How it ships.',
    items: ['Figma (working knowledge)', 'Responsive layout', 'RTL & bilingual UI', 'Git & GitHub'],
  },
]
