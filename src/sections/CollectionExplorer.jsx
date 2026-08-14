import { COLLECTIONS } from '../data/products'
import RevealText, { RevealLine } from '../components/RevealText'
import CollectionCard from '../components/CollectionCard'

export default function CollectionExplorer({ onSelect }) {
  return (
    <section id="collections" className="relative bg-charcoal text-ivory overflow-hidden">
      <div className="mx-auto max-w-[1800px] px-5 md:px-10 pt-24 md:pt-32 pb-10 md:pb-14">
        <RevealText as="p" className="eyebrow text-bronze mb-4">
          <RevealLine>The Collection</RevealLine>
        </RevealText>
        <RevealText as="h2" className="heading-hero text-[11vw] sm:text-6xl md:text-7xl xl:text-8xl">
          <RevealLine>Explore by category</RevealLine>
        </RevealText>
      </div>

      <div className="mx-auto max-w-[1800px] px-5 md:px-10 pb-24 md:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {COLLECTIONS.map((c, i) => (
            <CollectionCard key={c.id} collection={c} index={i} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </section>
  )
}
