import { SITE } from '../data/config'

const COLS = [
  {
    title: 'Menu',
    links: [
      { label: 'Collections', href: '#collections' },
      { label: 'Spaces', href: '#spaces' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Collections',
    links: [
      { label: 'Sofas', href: '#collections' },
      { label: 'Lounge Chairs', href: '#collections' },
      { label: 'Dining', href: '#collections' },
      { label: 'Bedroom', href: '#collections' },
    ],
  },
]

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1800px] px-5 md:px-10 pt-16 md:pt-24 pb-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-6 pb-16 md:pb-24 border-b border-ivory/10">
          <div className="md:col-span-5">
            <span className="font-serif text-3xl tracking-[0.1em]">{SITE.name}</span>
            <p className="mt-5 text-ivory/50 max-w-xs leading-relaxed">
              A contemporary furniture house — sculptural sofas, seating and
              objects for considered interiors.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p className="eyebrow text-ivory/40 mb-5">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => scrollTo(l.href)}
                      className="text-ivory/70 hover:text-bronze transition-colors duration-300"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/40 mb-5">International Enquiries</p>
            <ul className="space-y-3 text-ivory/70">
              <li>{SITE.email}</li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-ivory/40 text-xs">
          <span>© {new Date().getFullYear()} {SITE.name}. Concept showroom — all rights reserved.</span>
          <span>Furniture · Objects · Spaces</span>
        </div>
      </div>
    </footer>
  )
}
