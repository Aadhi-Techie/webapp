import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf
    const start = performance.now()
    const duration = 1400
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      setProgress(p)
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onDone && onDone()
        }, 280)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[999] bg-charcoal flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } }}
        >
          <motion.span
            className="font-serif text-ivory text-3xl md:text-4xl tracking-[0.2em]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            SHAXIAO
          </motion.span>
          <div className="mt-8 w-40 h-[1px] bg-ivory/20 overflow-hidden">
            <motion.div
              className="h-full bg-bronze"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <span className="mt-4 text-ivory/40 eyebrow">{Math.round(progress * 100)}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
