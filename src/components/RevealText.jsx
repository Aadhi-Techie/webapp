import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Wraps children lines and reveals them with a slow upward mask-clip motion
 * triggered on scroll into view. Pass `as` to control wrapper element.
 */
export default function RevealText({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
  start = 'top 85%',
  once = true,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const lines = el.querySelectorAll('.reveal-inner')
    gsap.set(lines, { yPercent: 110 })
    const trigger = gsap.to(lines, {
      yPercent: 0,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.08,
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        once,
      },
    })
    return () => {
      trigger.scrollTrigger && trigger.scrollTrigger.kill()
      trigger.kill()
    }
  }, [delay, start, once])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

export function RevealLine({ children, className = '' }) {
  return (
    <span className={`reveal-line ${className}`}>
      <span className="reveal-inner block">{children}</span>
    </span>
  )
}
