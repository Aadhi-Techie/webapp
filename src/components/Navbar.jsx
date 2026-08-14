import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE } from '../data/config'

const LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Spaces', href: '#spaces' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ dark }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const scrollTo = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const textTone = scrolled || dark === false ? 'text-charcoal' : 'text-ivory'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-luxury ${
          scrolled ? 'bg-ivory/90 backdrop-blur-md border-b border-line' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1800px] px-5 md:px-10 h-[76px] md:h-[92px] flex items-center justify-between">
         <a
         href="#top"
         onClick={(e) => {
          e.preventDefault()
          scrollTo('#top')
          }}
          className="flex items-center shrink-0 without-border"
          aria-label="SHAXIAO Furniture"
          >
            <img
            src="/assets/logo/shaxiao-logo-transparent.svg"
            alt="SHAXIAO Furniture"
            className="h-16 md:h-20 w-auto object-contain"
            />
            </a>
          <nav className="hidden lg:flex items-center gap-10">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className={`eyebrow ${textTone} opacity-80 hover:opacity-100 transition-opacity duration-300`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollTo('#contact')}
              className={`hidden md:inline-flex eyebrow ${textTone} border-b border-current pb-1 hover:opacity-70 transition-opacity`}
            >
              Enquire
            </button>
            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className={`flex flex-col gap-[6px] w-8 items-end lg:hidden ${textTone}`}
            >
              <span className="w-8 h-[1px] bg-current" />
              <span className="w-5 h-[1px] bg-current" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] bg-charcoal text-ivory flex flex-col"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mx-auto max-w-[1800px] w-full px-6 h-[76px] flex items-center justify-between">
              <span className="font-serif text-xl tracking-[0.14em]">{SITE.name}</span>
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-3xl font-serif leading-none">
                ×
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-6 gap-2">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="text-left font-serif text-5xl xs:text-6xl py-3 border-b border-ivory/10"
                >
                  {l.label}
                </motion.button>
              ))}
            </div>
            <div className="px-6 pb-10 flex flex-col gap-1 text-ivory/50 eyebrow">
              <span>{SITE.location}</span>
              <span>{SITE.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
