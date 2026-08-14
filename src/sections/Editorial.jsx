import RevealText, { RevealLine } from '../components/RevealText'

const WORDS = [
  {
    word: 'Form',
    copy: 'Sculptural silhouettes designed first as objects, then as furniture.',
    image: '/assets/single/06.webp',
  },
  {
    word: 'Material',
    copy: 'Natural marble, full-grain leather and considered upholstery.',
    image: '/assets/coffee/17.webp',
  },
  {
    word: 'Space',
    copy: 'Every piece designed in relation to the room around it.',
    image: '/assets/bed/04.webp',
  },
]

export default function Editorial() {
  return (
    <section id="about" className="relative bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1800px] px-5 md:px-10 pt-24 md:pt-40 pb-24 md:pb-32">
        <RevealText as="p" className="eyebrow text-bronze mb-6 text-center">
          <RevealLine>Our Philosophy</RevealLine>
        </RevealText>

        <div className="flex flex-col divide-y divide-ivory/10 border-y border-ivory/10">
          {WORDS.map((w, i) => (
            <EditorialRow key={w.word} w={w} index={i} />
          ))}
        </div>

        <div className="mt-16 md:mt-24 max-w-2xl mx-auto text-center">
          <p className="text-ivory/60 leading-relaxed">
            SHAXIAO designs and produces furniture across sofas, seating,
            dining, tables and bedroom collections — built for interiors that
            favour proportion and restraint over decoration.
          </p>
        </div>
      </div>
    </section>
  )
}

function EditorialRow({ w, index }) {
  return (
    <div className="group relative py-8 md:py-12 grid md:grid-cols-12 items-center gap-6 overflow-hidden">
      <span className="md:col-span-1 eyebrow text-ivory/30">0{index + 1}</span>
      <h3 className="md:col-span-5 heading-hero text-[16vw] leading-[0.85] sm:text-7xl md:text-8xl group-hover:text-bronze transition-colors duration-500">
        {w.word}
      </h3>
      <p className="md:col-span-4 text-ivory/60 max-w-sm">{w.copy}</p>
      <div className="md:col-span-2 relative h-24 md:h-28 w-full overflow-hidden opacity-70 group-hover:opacity-100 transition-opacity duration-500">
        <img src={w.image} alt={w.word} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
      </div>
    </div>
  )
}
