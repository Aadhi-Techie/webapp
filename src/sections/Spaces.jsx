import { motion } from 'framer-motion'
import RevealText, { RevealLine } from '../components/RevealText'

const SPACES = [
  {
    id: 'residential',
    title: 'Residential',
    copy: 'Living rooms, bedrooms and private interiors furnished with considered, livable pieces.',
    image: '/assets/sofa/12.webp',
    span: 'lg:col-span-7',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    copy: 'Lobbies, suites and lounges — furniture built for presence and daily use.',
    image: '/assets/single/10.webp',
    span: 'lg:col-span-5',
  },
  {
    id: 'villas',
    title: 'Villas',
    copy: 'Large-format living for expansive interiors and outdoor-facing rooms.',
    image: '/assets/sofa/27.webp',
    span: 'lg:col-span-5',
  },
  {
    id: 'projects',
    title: 'Interior Projects',
    copy: 'Working directly with designers and studios on bespoke furnishing programmes.',
    image: '/assets/bed/25.webp',
    span: 'lg:col-span-7',
  },
]

export default function Spaces() {
  return (
    <section id="spaces" className="relative bg-ivory">
      <div className="mx-auto max-w-[1800px] px-5 md:px-10 pt-24 md:pt-32 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <RevealText as="p" className="eyebrow text-bronze mb-3">
              <RevealLine>Where we live</RevealLine>
            </RevealText>
            <RevealText as="h2" className="heading-hero text-[11vw] sm:text-6xl md:text-7xl">
              <RevealLine>Furniture for spaces</RevealLine>
            </RevealText>
          </div>
          <p className="max-w-sm text-charcoal/60 text-sm leading-relaxed">
            SHAXIAO does not simply furnish rooms — we shape complete
            residential, hospitality and villa environments alongside
            designers, developers and private clients.
          </p>
        </div>
      </div>

      <div className="px-5 md:px-10 pb-24 md:pb-32">
        <div className="grid lg:grid-cols-12 gap-4 md:gap-6">
          {SPACES.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className={`relative group overflow-hidden h-[52vh] md:h-[60vh] ${s.span}`}
            >
              <img
                src={s.image}
                alt={s.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1400ms] ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <h3 className="heading-hero text-ivory text-3xl md:text-4xl mb-2">{s.title}</h3>
                <p className="text-ivory/70 text-sm max-w-sm leading-relaxed">{s.copy}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
