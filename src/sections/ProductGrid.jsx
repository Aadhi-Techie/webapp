import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { COLLECTIONS, PRODUCTS } from '../data/products'
import RevealText, { RevealLine } from '../components/RevealText'

export default function ProductGrid({ onSelect, filter, setFilter }) {
  const [local, setLocalFilter] = useState(filter || 'all')

  useEffect(() => {
    if (filter) setLocalFilter(filter)
  }, [filter])

  const list = useMemo(() => {
    if (local === 'all') return PRODUCTS
    return PRODUCTS.filter((p) => p.collection === local)
  }, [local])

  const choose = (id) => {
    setLocalFilter(id)
    setFilter && setFilter(id)
  }

  return (
    <section id="catalogue" className="relative bg-ivory">
      <div className="mx-auto max-w-[1800px] px-5 md:px-10 pt-24 md:pt-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <RevealText as="p" className="eyebrow text-bronze mb-3">
              <RevealLine>Digital Catalogue</RevealLine>
            </RevealText>
            <RevealText as="h2" className="heading-hero text-[10vw] sm:text-5xl md:text-6xl">
              <RevealLine>Browse the collection</RevealLine>
            </RevealText>
          </div>
          <p className="max-w-sm text-charcoal/60 text-sm leading-relaxed">
            Every piece from our current catalogues, in one place — select a
            category or open any product for full specifications.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-6 border-b border-line mb-10 md:mb-14">
          <FilterPill label="All Pieces" active={local === 'all'} onClick={() => choose('all')} />
          {COLLECTIONS.map((c) => (
            <FilterPill key={c.id} label={c.name} active={local === c.id} onClick={() => choose(c.id)} />
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-16 pb-24 md:pb-32">
          {list.map((p, i) => (
            <motion.button
              layout
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.06 }}
              onClick={() => onSelect(p.id)}
              className="group text-left"
            >
              <div className="img-hover relative overflow-hidden bg-stone/40 aspect-[4/5]">
                <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 eyebrow text-[10px] bg-ivory/90 text-charcoal px-2 py-1">
                  {p.category}
                </span>
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-ivory/90 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                    <path d="M4 16L16 4M16 4H7M16 4V13" stroke="#141312" strokeWidth="1.4" />
                  </svg>
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg md:text-xl">{p.name}</h3>
              </div>
              <p className="eyebrow text-charcoal/40 mt-1">{p.materials.split(',')[0]}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function FilterPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`eyebrow whitespace-nowrap px-4 py-2 border transition-all duration-400 ${
        active ? 'bg-charcoal text-ivory border-charcoal' : 'border-line text-charcoal/60 hover:border-charcoal/40'
      }`}
    >
      {label}
    </button>
  )
}
