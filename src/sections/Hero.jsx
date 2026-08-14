import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { HERO_IMAGE } from '../data/products'

const DESKTOP_VIDEO = '/videos/shaxiao-hero-18s.mp4'
const DESKTOP_VIDEO_WEBM = '/videos/shaxiao-hero-18s.webm'

const MOBILE_VIDEO = '/videos/hero-loop.mp4'
const MOBILE_VIDEO_WEBM = '/videos/hero-loop.webm'

const MOBILE_BREAKPOINT = 768

export default function Hero() {
  const containerRef = useRef(null)
  const introRef = useRef(null)

  const desktopVideoRef = useRef(null)
  const mobileVideoRef = useRef(null)
  const mediaRef = useRef(null)

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < MOBILE_BREAKPOINT
  })

  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  const [canUseVideo] = useState(() => {
    if (typeof window === 'undefined') return false

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const connection =
      navigator.connection ||
      navigator.webkitConnection ||
      navigator.mozConnection

    const saveData = connection?.saveData

    const slowNetwork =
      connection?.effectiveType &&
      ['slow-2g', '2g'].includes(connection.effectiveType)

    return !reducedMotion && !saveData && !slowNetwork
  })

  const useDesktopVideo = canUseVideo && !isMobile && !videoFailed
  const useMobileVideo = canUseVideo && isMobile && !videoFailed

  /*
   * Detect desktop/mobile changes.
   */
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }

    handleResize()

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  /*
   * Keep the currently visible media element available
   * for the intro animation.
   */
  useEffect(() => {
    if (useDesktopVideo) {
      mediaRef.current = desktopVideoRef.current
    } else if (useMobileVideo) {
      mediaRef.current = mobileVideoRef.current
    } else {
      mediaRef.current = document.querySelector('.hero-poster')
    }
  }, [useDesktopVideo, useMobileVideo])

  /*
   * Main hero entrance animation.
   */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const media = mediaRef.current

      const tl = gsap.timeline({ delay: 0.15 })

      if (media) {
        tl.fromTo(
          media,
          {
            scale: 1.08,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1.8,
            ease: 'power3.out',
          }
        )
      }

      tl.fromTo(
        '.hero-eyebrow .reveal-inner',
        {
          yPercent: 120,
        },
        {
          yPercent: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.06,
        },
        '-=1.2'
      )

        .fromTo(
          '.hero-line .reveal-inner',
          {
            yPercent: 120,
          },
          {
            yPercent: 0,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.12,
          },
          '-=0.7'
        )

        .fromTo(
          '.hero-sub',
          {
            opacity: 0,
            y: 14,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.5'
        )

        .fromTo(
          '.hero-scroll',
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.8,
          },
          '-=0.3'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [useDesktopVideo, useMobileVideo])

  /*
   * DESKTOP:
   *
   * Scroll position controls the video timeline.
   *
   * Scroll down  -> video forward
   * Scroll up    -> video backward
   *
   * The video itself does NOT autoplay.
   */
  
  /*
   * MOBILE:
   *
   * Existing portrait hero-loop video plays normally.
   */
  useEffect(() => {
    if (!useMobileVideo || !mobileVideoRef.current) return

    const video = mobileVideoRef.current

    const guard = setTimeout(() => {
      if (video.paused) {
        setVideoFailed(true)
      }
    }, 3000)

    const handlePlaying = () => {
      clearTimeout(guard)
      setVideoReady(true)
    }

    video.addEventListener('playing', handlePlaying)

    return () => {
      clearTimeout(guard)
      video.removeEventListener('playing', handlePlaying)
    }
  }, [useMobileVideo])

  /*
   * Desktop video readiness.
   */
  useEffect(() => {
    if (!useDesktopVideo || !desktopVideoRef.current) return

    const video = desktopVideoRef.current

    const handleMetadata = () => {
      setVideoReady(true)
    }

    const handleError = () => {
      setVideoFailed(true)
    }

    video.addEventListener('loadedmetadata', handleMetadata)
    video.addEventListener('error', handleError)

    return () => {
      video.removeEventListener('loadedmetadata', handleMetadata)
      video.removeEventListener('error', handleError)
    }
  }, [useDesktopVideo])

  /*
   * Reset video state when switching between breakpoints.
   */
  useEffect(() => {
    setVideoFailed(false)
    setVideoReady(false)
  }, [isMobile])

  const showVideo = useDesktopVideo || useMobileVideo

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[100svh] w-full overflow-hidden bg-charcoal"
    >
      <div className="absolute inset-0">
        {/* Static fallback / poster */}
        <img
          src={HERO_IMAGE}
          alt="SHAXIAO signature interior"
          className={`hero-poster absolute inset-0 h-full w-full object-cover object-[62%_38%] transition-opacity duration-700 ${
            showVideo && videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* DESKTOP SCROLL-SCRUBBED VIDEO */}
        {useDesktopVideo && (
          <video
          ref={desktopVideoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          >
            <source src={DESKTOP_VIDEO_WEBM} type="video/webm" />
            <source src={DESKTOP_VIDEO} type="video/mp4" />
            </video>
        )}

        {/* MOBILE AUTOPLAY VIDEO */}
        {useMobileVideo && (
          <video
            ref={mobileVideoRef}
            className="absolute inset-0 h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          >
            <source
              src={MOBILE_VIDEO_WEBM}
              type="video/webm"
            />
            <source
              src={MOBILE_VIDEO}
              type="video/mp4"
            />
          </video>
        )}

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/45 to-charcoal/55" />

        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 via-charcoal/10 to-transparent" />

        <div className="absolute inset-0 bg-charcoal/10" />
      </div>

      {/* Hero content */}
      <div
        ref={introRef}
        className="relative z-10 flex h-full flex-col justify-between px-5 pb-10 pt-[110px] md:px-10"
      >
        <div className="hero-eyebrow reveal-line text-ivory/80">
          <span className="reveal-inner block eyebrow">
            SHAXIAO — Furniture · Objects · Spaces
          </span>
        </div>

        <div className="max-w-[1400px]">
          <h1 className="heading-hero text-ivory text-[15vw] sm:text-[11vw] md:text-[8vw] xl:text-[7.2rem]">
            <span className="hero-line reveal-line">
              <span className="reveal-inner block">
                Crafted for
              </span>
            </span>

            <span className="hero-line reveal-line">
              <span className="reveal-inner block">
                the way you
              </span>
            </span>

            <span className="hero-line reveal-line">
              <span className="reveal-inner block italic text-bronze">
                live.
              </span>
            </span>
          </h1>

          <p className="hero-sub mt-6 max-w-md text-sm leading-relaxed text-ivory/70 md:mt-8 md:text-base">
            A contemporary furniture house shaping sculptural sofas, seating and
            objects for residences, hotels and interior projects worldwide.
          </p>
        </div>

        <div className="hero-scroll flex items-center justify-between">
          <div className="flex items-center gap-3 text-ivory/60">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30">
              <span className="pulse-dot h-1 w-1 rounded-full bg-ivory" />
            </span>

            <span className="eyebrow">
              Scroll to explore
            </span>
          </div>

          <span className="hidden eyebrow text-ivory/50 md:block">
            01 / 06 Collections
          </span>
        </div>
      </div>
    </section>
  )
}