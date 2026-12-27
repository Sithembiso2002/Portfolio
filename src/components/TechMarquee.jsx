import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import '../tech-marquee.css'

/* ── Monochrome inline logos (inherit currentColor) ── */
const TechIcon = ({ name }) => {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.6 14.8-5.4-7.9v7.1H8.6V6.8h1.7l5 7.3V6.8h1.6v10h-1.3z" />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18v18H3V3zm10.1 8.2v-1.4H7.8v1.4h2.1v5.6h1.6v-5.6h2.1c.9 0 1.6.3 1.6 1.1 0 .7-.5 1-1.3 1l1.6 3.5h1.8l-1.3-2.8c.9-.3 1.5-1 1.5-2.1 0-1.8-1.3-2.7-3.2-2.7z" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18v18H3V3zm11.4 13.9c.9.5 2 .8 3 .8 1.7 0 2.8-.8 2.8-2.1 0-1.2-.7-1.8-2.2-2.3l-.8-.3c-.9-.3-1.2-.5-1.2-.9 0-.4.3-.7 1-.7.7 0 1.5.2 2.1.7v-1.8c-.7-.3-1.4-.4-2.1-.4-1.8 0-2.9.9-2.9 2.2 0 1.2.7 1.8 2.1 2.3l.8.3c.9.3 1.2.5 1.2 1 0 .5-.4.8-1.1.8-.9 0-1.8-.3-2.5-.9v-1.7zm-4.8 1c.6.6 1.5 1 2.5 1 1.7 0 2.8-.9 2.8-2.7V9.7h-1.8v5.3c0 .9-.3 1.2-.9 1.2-.5 0-.9-.2-1.3-.6l-1.3 1.3z" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      )
    case 'Vite':
      return (
        <svg {...common}>
          <polygon points="3 4 12 20 21 4 15 4 12 10 9 4 3 4" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'HTML5':
      return (
        <svg {...common}>
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" />
          <path d="M8 8h8l-.3 3H9.5l.2 2h5.6l-.4 4-2.9.9-2.9-.9-.2-2" />
        </svg>
      )
    case 'CSS3':
      return (
        <svg {...common}>
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" />
          <path d="M15.5 8H8.5l.2 2.5h6.5l-.5 4.5-2.7.8-2.7-.8-.2-1.8" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg {...common}>
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
          <path d="M9 16V8.5l6 7.5V8" />
        </svg>
      )
    case 'NestJS':
      return (
        <svg {...common}>
          <path d="M12 2.5 19 6v6c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3.5z" />
          <path d="M9.5 16V8.5l5 7.5V8.5" />
        </svg>
      )
    case 'REST APIs':
      return (
        <svg {...common}>
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.5 11 15.5 7M8.5 13l7 4" />
        </svg>
      )
    case 'PHP':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 5C6.5 5 2 8.1 2 12s4.5 7 10 7 10-3.1 10-7-4.5-7-10-7zm-4.6 9.2H6.1V9.8h2.4c1.4 0 2.3.6 2.3 1.8s-.9 1.8-2.3 1.8h-1.1v.8zm6.3 0h-1.3V9.8h1.3v1.7h1.5V9.8h1.3v4.4h-1.3v-1.7h-1.5v1.7zm5-4.4h-2.4v4.4h1.3v-1.3h1.1c1.4 0 2.3-.6 2.3-1.8 0-1.1-.9-1.3-2.3-1.3z" />
        </svg>
      )
    case 'Python':
      return (
        <svg {...common}>
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h4.5v1.5H5.8C4 10.5 3 12 3 14.5S4 18.5 6 18.5h2v-3c0-1.8 1.2-3 3-3h4c1.5 0 2.5-1 2.5-2.5V6.5C17.5 4.5 15.5 3 12 3z" />
          <path d="M12 21c3 0 4.5-1.2 4.5-3.5V15H12v-1.5h6.2c1.8 0 2.8-1.5 2.8-4s-1-4-3-4h-2v3c0 1.8-1.2 3-3 3H9c-1.5 0-2.5 1-2.5 2.5v3.5c0 2 2 3.5 5.5 3.5z" />
        </svg>
      )
    case 'Java':
      return (
        <svg {...common}>
          <path d="M8 16c-1.5.8-2 1.5-1.5 2.2.7 1 3.5 1.3 6.5.8 3-.5 4.5-1.8 4.2-2.8-.2-.7-1.3-1.2-2.2-1.4" />
          <path d="M9 13c-1.2.7-1.5 1.5-1 2 .6.8 2.8 1 5 .6 2.2-.4 3.5-1.2 3.2-2.1-.2-.6-1-1-1.8-1.2" />
          <path d="M10.5 4c-1 1.4-1.4 2.8-.8 4 .5 1 1.6 1.6 1.4 2.7-.2.9-1.2 1.4-1.2 1.4" />
        </svg>
      )
    case 'C++':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M14.5 9.2a4.5 4.5 0 1 0 0 5.6" />
          <path d="M17 10v4M15 12h4M20.5 10v4M18.5 12h4" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      )
    case 'MySQL':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
          <path d="M9 16.5h6" />
        </svg>
      )
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.3 2 4 13.6h7.5L9.8 22 20 10.4h-7.6L13.3 2z" />
        </svg>
      )
    case 'SQL':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="6" rx="3" />
          <rect x="3" y="14" width="18" height="6" rx="3" />
          <line x1="12" y1="10" x2="12" y2="14" />
        </svg>
      )
    case 'Docker':
      return (
        <svg {...common}>
          <path d="M3 14c1 2.5 3.5 4 6.5 4h4c3.5 0 6.5-2 7.5-5.5-1.5-.5-2.5-.2-3.2.4" />
          <rect x="5" y="10" width="2.5" height="2.5" />
          <rect x="8.5" y="10" width="2.5" height="2.5" />
          <rect x="12" y="10" width="2.5" height="2.5" />
          <rect x="8.5" y="6.8" width="2.5" height="2.5" />
          <rect x="12" y="6.8" width="2.5" height="2.5" />
        </svg>
      )
    case 'Git':
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="10" r="2.2" />
          <path d="M6 8.2v7.6M18 12.2c0 2.5-2 3.5-6 3.5" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .8A11.2 11.2 0 0 0 .8 12a11.2 11.2 0 0 0 7.65 10.63c.56.1.77-.24.77-.54v-1.9c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.52-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.1-2.96 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.6 1.54.22 2.68.1 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.12 5.52.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 23.2 12 11.2 11.2 0 0 0 12 .8z" />
        </svg>
      )
    case 'Linux':
      return (
        <svg {...common}>
          <path d="M12 3c-2 0-3.2 1.6-3.2 3.8 0 1.7-.5 2.8-1.8 4.4-1.2 1.5-1.5 2.8-1 3.8.4.8 1.3.8 2 .2.4 1.6 1.8 3.3 4 3.3s3.6-1.7 4-3.3c.7.6 1.6.6 2-.2.5-1 .2-2.3-1-3.8-1.3-1.6-1.8-2.7-1.8-4.4C15.2 4.6 14 3 12 3z" />
          <circle cx="10.5" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12 3 22 20 2 20" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      )
  }
}

const TECH_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Vite',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Supabase',
  'MySQL',
  'REST APIs',
  'PHP',
  'Python',
  'Java',
  'C++',
  'HTML5',
  'CSS3',
  'Docker',
  'Git',
  'GitHub',
  'Linux',
  'Vercel',
  'SQL',
]

export default function TechMarquee() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const section = sectionRef.current
    if (!track || !section) return

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        ease: 'none',
        duration: 42,
        repeat: -1,
      })

      const slow = () => gsap.to(tween, { timeScale: 0.35, duration: 0.5, overwrite: true })
      const normal = () => gsap.to(tween, { timeScale: 1, duration: 0.5, overwrite: true })

      section.addEventListener('mouseenter', slow)
      section.addEventListener('mouseleave', normal)

      return () => {
        section.removeEventListener('mouseenter', slow)
        section.removeEventListener('mouseleave', normal)
        tween.kill()
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="tech-marquee-section"
      ref={sectionRef}
      aria-label="Tech stack"
    >
      <div className="tech-marquee-fade tech-marquee-fade-left" aria-hidden="true" />
      <div className="tech-marquee-fade tech-marquee-fade-right" aria-hidden="true" />

      <div className="tech-marquee-viewport">
        <div className="tech-marquee-track" ref={trackRef}>
          {/* First copy */}
          {TECH_ITEMS.map((name, i) => (
            <div className="tech-marquee-item" key={`a-${i}`}>
              <span className="tech-marquee-icon" aria-hidden="true">
                <TechIcon name={name} />
              </span>
              <span className="tech-marquee-name">{name}</span>
            </div>
          ))}

          {/* Duplicate copy for seamless loop */}
          {TECH_ITEMS.map((name, i) => (
            <div className="tech-marquee-item" key={`b-${i}`} aria-hidden="true">
              <span className="tech-marquee-icon">
                <TechIcon name={name} />
              </span>
              <span className="tech-marquee-name">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}