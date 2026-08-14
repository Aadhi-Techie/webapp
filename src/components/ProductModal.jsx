import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PRODUCTS } from '../data/products'
import { buildEnquiryLink } from '../data/config'

export default function ProductModal({ productId, onClose, onSelect }) {
  const product = PRODUCTS.find((p) => p.id === productId)
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    setActiveImg(0)
  }, [productId])

  useEffect(() => {
    document.body.style.overflow = product ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])

  if (!product) return null

  const related = PRODUCTS.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 3)

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[200] bg-ivory overflow-y-auto"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="sticky top-0 z-10 bg-ivory/90 backdrop-blur-md border-b border-line">
            <div className="mx-auto max-w-[1800px] px-5 md:px-10 h-[76px] flex items-center justify-between">
              <span className="eyebrow text-charcoal/50">{product.category}</span>
              <button onClick={onClose} aria-label="Close" className="flex items-center gap-2 eyebrow group">
                Close
                <span className="text-xl leading-none group-hover:rotate-90 transition-transform duration-500">×</span>
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-[1800px] px-5 md:px-10 py-10 md:py-16 grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/5] md:aspect-[5/4] overflow-hidden bg-stone/40">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={product.gallery[activeImg] || product.image}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
              {product.gallery.length > 1 && (
                <div className="flex gap-3 mt-4">
                  {product.gallery.map((g, i) => (
                    <button
                      key={g + i}
                      onClick={() => setActiveImg(i)}
                      className={`w-20 h-20 md:w-24 md:h-24 overflow-hidden border transition-all duration-300 ${
                        activeImg === i ? 'border-charcoal' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={g} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="lg:col-span-5 flex flex-col">
              <p className="eyebrow text-bronze mb-4">{product.category}</p>
              <h1 className="heading-hero text-4xl md:text-5xl mb-6">{product.name}</h1>
              <p className="text-charcoal/70 leading-relaxed mb-8 max-w-md">{product.description}</p>

              <div className="hairline text-charcoal mb-8" />

              <dl className="space-y-5 mb-10">
                <div className="grid grid-cols-3 gap-4">
                  <dt className="eyebrow text-charcoal/40 col-span-1">Dimensions</dt>
                  <dd className="col-span-2 text-sm text-charcoal/80">{product.dimensions}</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="eyebrow text-charcoal/40 col-span-1">Materials</dt>
                  <dd className="col-span-2 text-sm text-charcoal/80">{product.materials}</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="eyebrow text-charcoal/40 col-span-1">Collection</dt>
                  <dd className="col-span-2 text-sm text-charcoal/80 capitalize">{product.collection}</dd>
                </div>
              </dl>

              <a
                href={buildEnquiryLink(`Hello SHAXIAO, I'd like to request a quote for "${product.name}".`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-charcoal text-ivory px-8 py-4 eyebrow hover:bg-bronze transition-colors duration-400 w-full sm:w-auto"
              >
                Request Quote
              </a>
              <p className="mt-4 text-xs text-charcoal/40 leading-relaxed max-w-sm">
                Dimensions shown are approximate. Finishes, upholstery and exact
                measurements are confirmed at time of order.
              </p>
            </div>
          </div>

          {related.length > 0 && (
            <div className="border-t border-line">
              <div className="mx-auto max-w-[1800px] px-5 md:px-10 py-14 md:py-20">
                <p className="eyebrow text-charcoal/40 mb-8">You may also like</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {related.map((p) => (
                    <button key={p.id} onClick={() => onSelect(p.id)} className="text-left group">
                      <div className="img-hover overflow-hidden aspect-[4/5] bg-stone/40">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="font-serif text-lg mt-3">{p.name}</h4>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
