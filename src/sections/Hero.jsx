import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { HERO_IMAGE } from '../data/products'

const HERO_VIDEO = '/videos/hero-loop.mp4'

export default function Hero() {
  const mediaRef = useRef(null) // whichever of video/img is currently the animated element
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const introRef = useRef(null)

  // Decide up front whether video should even be attempted:
  // - respects prefers-reduced-motion (accessibility)
  // - respects Data Saver / very slow connections (perf / mobile fallback)
  const [canUseVideo] = useState(() => {
    if (typeof window === 'undefined') return false
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const conn = navigator.connection || navigator.webkitConnection || navigator.mozConnection
    const saveData = conn?.saveData
    const slowNet = conn?.effectiveType && ['slow-2g', '2g'].includes(conn.effectiveType)
    return !reducedMotion && !saveData && !slowNet
  })

  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const showVideo = canUseVideo && !videoFailed

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 })
      tl.fromTo(mediaRef.current, { scale: 1.22, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.2, ease: 'power3.out' })
        .fromTo(
          '.hero-eyebrow .reveal-inner',
          { yPercent: 120 },
          { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.06 },
          '-=1.5'
        )
        .fromTo(
          '.hero-line .reveal-inner',
          { yPercent: 120 },
          { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12 },
          '-=0.7'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.3'
        )

      // slow parallax on scroll — applied to whichever media element is mounted
      gsap.to(mediaRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [showVideo])

  // Playback is driven natively by the `autoplay` attribute (muted + playsInline
  // makes this reliable across browsers) — we do NOT also call .play() manually,
  // since a second competing play() call while the browser is still fetching the
  // resource can abort the in-flight request in some Chromium builds.
  // We still guard against a silently-blocked autoplay: if nothing has started
  // playing after a short grace period, fall back to the static poster image.
  useEffect(() => {
    if (!showVideo || !videoRef.current) return
    const v = videoRef.current
    const guard = setTimeout(() => {
      if (v.paused) setVideoFailed(true)
    }, 3000)
    const onPlaying = () => clearTimeout(guard)
    v.addEventListener('playing', onPlaying)
    return () => {
      clearTimeout(guard)
      v.removeEventListener('playing', onPlaying)
    }
  }, [showVideo])

  return (
    <section id="top" ref={containerRef} className="relative h-[100svh] w-full overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        {/* Poster image — always in the DOM so there is zero layout shift and an
            instant fallback if video is disabled, blocked, or errors out. */}
        <img
          ref={showVideo ? null : mediaRef}
          src={HERO_IMAGE}
          alt="SHAXIAO signature interior"
          className={`w-full h-full object-cover object-[62%_38%] absolute inset-0 transition-opacity duration-700 ${
            showVideo && videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {showVideo && (
          <video
            ref={(el) => {
              videoRef.current = el
              mediaRef.current = el
            }}
            className="w-full h-full object-cover object-center absolute inset-0"
            poster={HERO_IMAGE}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src="/videos/hero-loop.webm" type="video/webm" />
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/45 to-charcoal/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 via-charcoal/10 to-transparent" />
        <div className="absolute inset-0 bg-charcoal/10" />
      </div>

      <div ref={introRef} className="relative z-10 h-full flex flex-col justify-between px-5 md:px-10 pt-[110px] pb-10">
        <div className="hero-eyebrow reveal-line text-ivory/80">
          <span className="reveal-inner block eyebrow">SHAXIAO — Furniture · Objects · Spaces</span>
        </div>

        <div className="max-w-[1400px]">
          <h1 className="heading-hero text-ivory text-[15vw] sm:text-[11vw] md:text-[8vw] xl:text-[7.2rem]">
            <span className="hero-line reveal-line"><span className="reveal-inner block">Crafted for</span></span>
            <span className="hero-line reveal-line"><span className="reveal-inner block">the way you</span></span>
            <span className="hero-line reveal-line"><span className="reveal-inner block italic text-bronze">live.</span></span>
          </h1>
          <p className="hero-sub mt-6 md:mt-8 max-w-md text-ivory/70 text-sm md:text-base leading-relaxed">
            A contemporary furniture house shaping sculptural sofas, seating and
            objects for residences, hotels and interior projects worldwide.
          </p>
        </div>

        <div className="hero-scroll flex items-center justify-between">
          <div className="flex items-center gap-3 text-ivory/60">
            <span className="w-8 h-8 rounded-full border border-ivory/30 flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-ivory pulse-dot" />
            </span>
            <span className="eyebrow">Scroll to explore</span>
          </div>
          <span className="hidden md:block eyebrow text-ivory/50">01 / 06 Collections</span>
        </div>
      </div>
    </section>
  )
}
