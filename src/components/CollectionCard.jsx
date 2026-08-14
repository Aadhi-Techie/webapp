import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
} from 'framer-motion'

// Tuned so the tilt settles in roughly 600–800ms — soft enough to feel like
// a physical object easing to rest, not a game-y snap.
const TILT_SPRING = { stiffness: 120, damping: 16, mass: 0.7 }
const RETURN_SPRING = { stiffness: 90, damping: 15, mass: 0.8 }

const MAX_TILT_DEG = 3 // hard cap per spec — kept intentionally subtle

export default function CollectionCard({ collection, index, onSelect }) {
  const ref = useRef(null)
  const [canTilt, setCanTilt] = useState(false)
  const [springConfig, setSpringConfig] = useState(TILT_SPRING)

  // Only enable pointer-driven tilt on devices with a real mouse. Touch
  // devices get the scroll-reveal treatment further down instead.
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setCanTilt(mq.matches)
    const handler = (e) => setCanTilt(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Raw 0..1 pointer position within the card.
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const hovered = useMotionValue(0) // 0 or 1, springs the "lift" state

  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]), springConfig)
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]), springConfig)
  const cardX = useSpring(useTransform(px, [0, 1], [-7, 7]), springConfig)
  const cardY = useSpring(useTransform(py, [0, 1], [-7, 7]), springConfig)

  // Image drifts further than the card + lifts toward the viewer — the
  // "moves slightly forward" parallax layer.
  const imgX = useSpring(useTransform(px, [0, 1], [-14, 14]), springConfig)
  const imgY = useSpring(useTransform(py, [0, 1], [-14, 14]), springConfig)
  const imgZ = useSpring(useTransform(hovered, [0, 1], [0, 26]), springConfig)
  const imgScale = useSpring(useTransform(hovered, [0, 1], [1, 1.03]), springConfig)

  // Soft, natural contact shadow that grows as the card "lifts".
  const shadowY = useSpring(useTransform(hovered, [0, 1], [14, 30]), RETURN_SPRING)
  const shadowBlur = useSpring(useTransform(hovered, [0, 1], [26, 54]), RETURN_SPRING)
  const shadowAlpha = useSpring(useTransform(hovered, [0, 1], [0.22, 0.4]), RETURN_SPRING)
  const boxShadow = useMotionTemplate`0px ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha})`

  const liftY = useSpring(useTransform(hovered, [0, 1], [0, -4]), springConfig)

  // Continuous, gentle scroll-linked depth — a very small image scale/pan as
  // the card crosses the viewport. Subtle on every breakpoint, and it's the
  // *only* motion mobile ever gets (no rotation, no cursor tilt there).
  const scrollScale = useTransform(
  useMotionValue(0),
  [0, 1],
  [1, 1]
)

const scrollY = useTransform(
  useMotionValue(0),
  [0, 1],
  [0, 0]
)
const combinedScale = useTransform([scrollScale, imgScale], ([s, h]) => s * h)

  const handleMove = (e) => {
    if (!canTilt || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const handleEnter = () => {
    if (!canTilt) return
    setSpringConfig(TILT_SPRING)
    hovered.set(1)
  }

  const handleLeave = () => {
    if (!canTilt) return
    setSpringConfig(RETURN_SPRING)
    px.set(0.5)
    py.set(0.5)
    hovered.set(0)
  }

  return (
  <div
    ref={ref}
    className="relative block w-full "
  >

    <motion.button
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(collection.id)}
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 3) * 0.08,
      }}
      style={{ perspective: 1400 }}
      className="group relative block w-full text-left"
    >
      <motion.div
        style={{
          rotateX: canTilt ? rotateX : 0,
          rotateY: canTilt ? rotateY : 0,
          x: canTilt ? cardX : 0,
          y: canTilt ? liftY : 0,
          boxShadow,
          transformStyle: 'preserve-3d',
        }}
        className="relative aspect-[3/4] overflow-hidden border border-ivory/10"
      >
        <motion.img
          src={collection.cover}
          alt={collection.name}
          style={{
            x: canTilt ? imgX : 0,
            y: canTilt ? imgY : scrollY,
            z: canTilt ? imgZ : 0,
            scale: combinedScale,
          }}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-charcoal/20 pointer-events-none" />

        <div className="absolute top-5 left-5 md:top-6 md:left-6 flex items-baseline gap-3 pointer-events-none">
          <span className="eyebrow text-bronze">{collection.index}</span>
        </div>

        <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6 pointer-events-none">
          <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-2">{collection.name}</h3>
          <p className="text-ivory/60 text-xs md:text-sm max-w-[85%] leading-relaxed mb-4">
            {collection.tagline}
          </p>
          <span className="inline-flex items-center gap-3 eyebrow text-ivory/70 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
            View Collection
            <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
              <path d="M0 5H19M19 5L14.5 0.5M19 5L14.5 9.5" stroke="currentColor" />
            </svg>
          </span>
        </div>
      </motion.div>
    </motion.button>
    </div>
  )
}
