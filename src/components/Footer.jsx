import { useEffect, useRef } from 'react'
import { profile } from '../config/profile'
import '../footer.css'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const TIMEZONE = 'Africa/Maseru'

function formatLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: TIMEZONE,
    }).format(new Date())
  } catch {
    return ''
  }
}

function scrollToAnchor(href) {
  if (href === '#top' || href === '#') {
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(0, { duration: 1.1 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  const el = document.querySelector(href)
  if (!el) return
  if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
    window.__lenis.scrollTo(el, { duration: 1.25 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Footer() {
  const timeRef = useRef(null)
  const yearRef = useRef(null)

  useEffect(() => {
    const updateTime = () => {
      if (timeRef.current) timeRef.current.textContent = formatLocalTime()
    }
    updateTime()
    const id = setInterval(updateTime, 30000)

    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear())
    }

    return () => clearInterval(id)
  }, [])

  const handleAnchor = (e, href) => {
    e.preventDefault()
    scrollToAnchor(href)
  }

  return (
    <footer className="footer">
      <div className="footer-wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a
              href="#top"
              className="footer-name"
              onClick={(e) => handleAnchor(e, '#top')}
            >
              {profile.name}
            </a>
            <p className="footer-role">{profile.title}</p>
            <p className="footer-loc">
              <span>{profile.location}</span>
              <span className="footer-loc-sep" aria-hidden="true">
                ·
              </span>
              <span className="footer-time" ref={timeRef} />
              <span className="footer-tz">SAST</span>
            </p>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3 className="footer-col-title">Navigate</h3>
            <ul className="footer-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => handleAnchor(e, l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="External links">
            <h3 className="footer-col-title">Elsewhere</h3>
            <ul className="footer-links">
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                  <span className="footer-ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                  <span className="footer-ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>Email</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © <span ref={yearRef} /> {profile.name}. All rights reserved.
          </span>
          <span className="footer-built">
            Built with React, Three.js &amp; GSAP
          </span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={() => scrollToAnchor('#top')}
            aria-label="Back to top"
          >
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        {profile.shortName}
      </div>
    </footer>
  )
}