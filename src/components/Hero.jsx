import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile } from '../config/profile'
import GridPattern from './GridPattern'
import FallingStars from './FallingStars'
import RoomScene from './RoomScene'
import SunBadge from './SunBadge'
import HeroDock from './HeroDock'

const WORDS = profile.heroWords
const CYCLE_MS = 2800

export default function Hero() {
  const heroRef = useRef(null)
  const wordRef = useRef(null)
  const badgeRef = useRef(null)
  const btnRef = useRef(null)
  const roomRef = useRef(null)

  const [wordIndex, setWordIndex] = useState(0)
  const prevWordIndex = useRef(0)

  // Intro timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(
        '.heading-line',
        { y: 70, opacity: 0, duration: 1, stagger: 0.12 },
        0.15
      )
        .from('.hero-subtitle', { y: 28, opacity: 0, duration: 0.8 }, 0.55)
        .from(
          '.hero-actions > *',
          { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 },
          0.7
        )
        .from(
          roomRef.current,
          { opacity: 0, x: 50, scale: 0.96, duration: 1.4 },
          0.25
        )
        .from('.hero-grid-pattern', { opacity: 0, duration: 1.6 }, 0.2)
        .from('.hero-stars', { opacity: 0, duration: 1.8 }, 0.1)
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Cycle the dynamic word
  useEffect(() => {
    const id = setInterval(() => {
      if (!wordRef.current) return

      gsap.to(wordRef.current, {
        y: -55,
        opacity: 0,
        rotateX: 75,
        filter: 'blur(6px)',
        duration: 0.42,
        ease: 'power2.in',
        onComplete: () => setWordIndex((p) => (p + 1) % WORDS.length),
      })

      if (badgeRef.current) {
        gsap.to(badgeRef.current, {
          rotate: '+=90',
          scale: 1.08,
          duration: 0.45,
          ease: 'power2.inOut',
          yoyo: true,
          repeat: 1,
        })
      }
    }, CYCLE_MS)

    return () => {
      clearInterval(id)
      gsap.killTweensOf(wordRef.current)
      gsap.killTweensOf(badgeRef.current)
    }
  }, [])

  // Animate the incoming word
  useEffect(() => {
    if (prevWordIndex.current === wordIndex) return
    prevWordIndex.current = wordIndex
    if (!wordRef.current) return

    gsap.fromTo(
      wordRef.current,
      { y: 55, opacity: 0, rotateX: -75, filter: 'blur(6px)' },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        filter: 'blur(0px)',
        duration: 0.65,
        ease: 'back.out(1.6)',
      }
    )
  }, [wordIndex])

  // Magnetic CTA button
  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return

    const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' })

    const onMove = (e) => {
      const r = btn.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * 0.18)
      yTo((e.clientY - (r.top + r.height / 2)) * 0.25)
    }
    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    btn.addEventListener('mousemove', onMove)
    btn.addEventListener('mouseleave', onLeave)

    return () => {
      btn.removeEventListener('mousemove', onMove)
      btn.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <GridPattern />

      <div className="hero-stars">
        <FallingStars />
      </div>

      <div className="hero-inner">
        <div className="hero-left">
          <h1 className="hero-heading">
            <span className="heading-line line-1">
              <span className="shaping-text">Shaping</span>
              <span className="word-badge" ref={badgeRef}>
                <SunBadge />
              </span>
              <span className="word-viewport">
                <span className="dynamic-word" ref={wordRef}>
                  {WORDS[wordIndex]}
                </span>
              </span>
            </span>

            <span className="heading-line">into Real Projects</span>
            <span className="heading-line">that Deliver Results</span>
          </h1>

          <p className="hero-subtitle">{profile.greeting}</p>

          <div className="hero-actions">
            <a href="#work" className="hero-btn" ref={btnRef}>
              {profile.cta}
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="hero-btn-secondary">
                Download CV
              </a>
            )}
          </div>
        </div>

        <div className="hero-right" ref={roomRef}>
          <RoomScene />
        </div>
      </div>

      <HeroDock />
    </section>
  )
}