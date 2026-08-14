import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRODUCTS } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_IDS = [
  'nimbus-modular-sofa',
  'petal-swivel-chair-red',
  'raven-sculptural-chair',
  'monolith-marble-table',
  'aster-upholstered-bed',
  'ursa-sculptural-chaise',
]

const FEATURED = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id))

export default function SignatureCollection({ onSelect }) {
  const wrapRef = useRef(null)
  const stickyRef = useRef(null)
  const [active, setActive] = useState(0)
  const total = FEATURED.length

  useEffect(() => {
  const ctx = gsap.context(() => {
    const panels = gsap.utils.toArray('.sig-panel')

    if (!panels.length) return

    const activeRef = { current: 0 }

    // Start with exactly one panel visible.
    gsap.set(panels, {
      autoAlpha: 0,
      clearProps: 'transform',
    })

    gsap.set(panels[0], {
      autoAlpha: 1,
    })

    ScrollTrigger.create({
      trigger: wrapRef.current,
      start: 'top top',
      end: () => `+=${total * 100}%`,
      pin: stickyRef.current,
      scrub: 0.4,

      onUpdate: (self) => {
        const idx = Math.min(
          total - 1,
          Math.floor(self.progress * total)
        )

        if (idx === activeRef.current) return

        const previous = activeRef.current
        activeRef.current = idx

        const previousPanel = panels[previous]
        const nextPanel = panels[idx]

        // Kill any unfinished transitions.
        gsap.killTweensOf(previousPanel)
        gsap.killTweensOf(nextPanel)

        // Previous panel completely disappears.
        gsap.to(previousPanel, {
          autoAlpha: 0,
          duration: 0.20,
          ease: 'power2.out',
          overwrite: true,
        })

        // New panel starts hidden and fades in.
        gsap.fromTo(
          nextPanel,
          {
            autoAlpha: 0,
          },
          {
            autoAlpha: 1,
            duration: 0.05,
            ease: 'power2.out',
            overwrite: true,
          }
        )

        // Image entrance.
        const nextImage = nextPanel.querySelector(
          `.sig-img-${idx}`
        )

        if (nextImage) {
          gsap.killTweensOf(nextImage)

          gsap.fromTo(
            nextImage,
            {
              scale: 1.06,
              y:12
            },
            {
              scale: 1,
              y:0,
              duration: 0.9,
              ease: 'power3.out',
              overwrite: true,
            }
          )
        }

        setActive(idx)
      },
    })
  }, wrapRef)

  return () => ctx.revert()
}, [total])
  return (
    <section id="signature" ref={wrapRef} className="relative bg-ivory" style={{ height: `${total * 100}svh` }}>
      <div ref={stickyRef} className="h-[100svh] w-full overflow-hidden relative">
        <div className="mx-auto max-w-[1800px] h-full px-5 md:px-10 pt-[110px] pb-10 flex flex-col">
          <div className="flex items-start justify-between">
            <div>
              <p className="eyebrow text-bronze mb-3">Signature Collection</p>
              <h2 className="heading-hero text-4xl md:text-6xl">One piece at a time.</h2>
            </div>
            <span className="font-serif text-2xl md:text-3xl text-charcoal/40 hidden sm:block">
              {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="relative flex-1 mt-6 md:mt-8">
            {FEATURED.map((p, i) => (
              <div
                key={p.id}
                className={`sig-panel sig-panel-${i} absolute inset-0 grid lg:grid-cols-12 gap-6 lg:gap-10 items-center`}
              >
                <div className="lg:col-span-7 relative h-[42vh] lg:h-[62vh] img-hover overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className={`sig-img-${i} w-full h-full object-cover`}
                  />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-5">
                  <span className="font-serif text-6xl md:text-7xl text-bronze/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="heading-hero text-3xl md:text-5xl">{p.name}</h3>
                  <p className="eyebrow text-charcoal/50">{p.category}</p>
                  <p className="text-charcoal/70 leading-relaxed max-w-sm">{p.description}</p>
                  <button onClick={() => onSelect(p.id)} className="btn-outline mt-2 text-charcoal">
                    <span className="btn-line" />
                    <span className="eyebrow">Explore Piece</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-8">
            {FEATURED.map((_, i) => (
              <span
                key={i}
                className={`h-[2px] flex-1 transition-colors duration-500 ${
                  i <= active ? 'bg-bronze' : 'bg-charcoal/10'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
