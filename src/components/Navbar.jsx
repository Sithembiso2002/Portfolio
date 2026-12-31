import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile } from '../config/profile'

const NAV_ITEMS = profile.nav
const DEFAULT_ACTIVE =
  NAV_ITEMS.find((n) => n.active)?.href || NAV_ITEMS[0]?.href || ''

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollToTarget(href) {
  const el = document.querySelector(href)
  if (!el) return
  const lenis = window.__lenis
  if (lenis && typeof lenis.scrollTo === 'function') {
    if (lenis.isStopped && typeof lenis.start === 'function') lenis.start()
    lenis.scrollTo(el, { duration: 1.25 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function scrollToTop() {
  const lenis = window.__lenis
  if (lenis && typeof lenis.scrollTo === 'function') {
    if (lenis.isStopped && typeof lenis.start === 'function') lenis.start()
    lenis.scrollTo(0, { duration: 1.1 })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

export default function Navbar() {
  const navRef = useRef(null)
  const linksRef = useRef(null)
  const pillRef = useRef(null)
  const menuRef = useRef(null)
  const linkElsRef = useRef(new Map())
  const menuOpenRef = useRef(false)
  const firstMenuRender = useRef(true)

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(DEFAULT_ACTIVE)
  const activeRef = useRef(active)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    menuOpenRef.current = menuOpen
  }, [menuOpen])

  /* ── Intro entrance ─────────────────── */
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.nav-anim', {
        y: -22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.12,
      })
    }, navRef)
    return () => ctx.revert()
  }, [])

  /* ── Sliding indicator ──────────────── */
  const movePill = useCallback((href, animate = true) => {
    const container = linksRef.current
    const pill = pillRef.current
    const el = linkElsRef.current.get(href)
    if (!container || !pill || !el) return

    const cRect = container.getBoundingClientRect()
    const eRect = el.getBoundingClientRect()
    if (eRect.width === 0) return

    gsap.to(pill, {
      x: eRect.left - cRect.left - container.clientLeft,
      width: eRect.width,
      opacity: 1,
      duration: animate && !prefersReduced() ? 0.45 : 0,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }, [])

  useEffect(() => {
    if (!pillRef.current) return
    gsap.set(pillRef.current, { yPercent: -50 })

    const place = () => movePill(activeRef.current, false)
    const raf = requestAnimationFrame(() => requestAnimationFrame(place))
    const timer = setTimeout(place, 950)

    const onResize = () => place()
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(place)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [movePill])

  useEffect(() => {
    const raf = requestAnimationFrame(() => movePill(active, false))
    return () => cancelAnimationFrame(raf)
  }, [active, scrolled, movePill])

  /* ── Scroll: glass state + hide/show ── */
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      const y = window.scrollY
      setScrolled(y > 24)

      const delta = y - lastY
      if (!menuOpenRef.current) {
        if (y > 180 && delta > 4) setHidden(true)
        else if (delta < -4 || y < 100) setHidden(false)
      }
      lastY = y
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Scroll spy ─────────────────────── */
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) =>
      document.querySelector(n.href)
    ).filter(Boolean)
    if (!sections.length) return

    const ratios = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(
            entry.target,
            entry.isIntersecting ? entry.intersectionRatio : 0
          )
        })
        let best = null
        let bestRatio = 0
        ratios.forEach((ratio, el) => {
          if (ratio > bestRatio) {
            bestRatio = ratio
            best = el
          }
        })
        if (best && best.id) setActive(`#${best.id}`)
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
      }
    )

    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  /* ── Lock page scroll while drawer open ── */
  useEffect(() => {
    const lenis = window.__lenis

    if (menuOpen) {
      if (lenis && typeof lenis.stop === 'function') lenis.stop()
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
    } else {
      if (lenis && typeof lenis.start === 'function') lenis.start()
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }

    return () => {
      if (lenis && typeof lenis.start === 'function') lenis.start()
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* ── Mobile drawer animation (left → right) ── */
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    if (firstMenuRender.current) {
      firstMenuRender.current = false
      if (!menuOpen) return
    }

    const items = menu.querySelectorAll('.nav-mobile-item')
    gsap.killTweensOf(menu)
    gsap.killTweensOf(items)

    if (prefersReduced()) {
      gsap.set(menu, {
        display: menuOpen ? 'flex' : 'none',
        xPercent: menuOpen ? 0 : -100,
      })
      return
    }

    if (menuOpen) {
      gsap.set(menu, { display: 'flex' })
      gsap.fromTo(
        menu,
        { xPercent: -100 },
        { xPercent: 0, duration: 0.5, ease: 'power3.out' }
      )
      gsap.fromTo(
        items,
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.38,
          stagger: 0.055,
          delay: 0.12,
          ease: 'power3.out',
        }
      )
    } else {
      gsap.to(menu, {
        xPercent: -100,
        duration: 0.34,
        ease: 'power2.in',
        onComplete: () =>
          gsap.set(menu, { display: 'none', clearProps: 'transform' }),
      })
    }
  }, [menuOpen])

  /* ── Menu: Escape + resize close ────── */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  /* ── Handlers ───────────────────────── */
  const handleNavClick = (e, href) => {
    e.preventDefault()
    setActive(href)
    setMenuOpen(false)
    scrollToTarget(href)
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', href)
    }
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToTarget('#contact')
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToTop()
  }

  const toggleMenu = () => {
    const next = !menuOpen
    if (next) setHidden(false)
    setMenuOpen(next)
  }

  const closeMenu = () => setMenuOpen(false)

  const navbarClass = [
    'navbar',
    scrolled ? 'is-scrolled' : '',
    hidden && !menuOpen ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={navbarClass} ref={navRef}>
                <a
          href="#"
          className="navbar-logo nav-anim"
          onClick={handleLogoClick}
          aria-label={`${profile.name} — back to top`}
        >
                    <img
                  src="/logo.png"
                  alt="logo"
                  className="navbar-logo-img"
                  width="30"
                  height="30"
                  decoding="async"
                />
          <span>{profile.name}</span>
        </a>

        <nav
          className="nav-links nav-anim"
          ref={linksRef}
          aria-label="Primary"
          onMouseLeave={() => movePill(activeRef.current, true)}
        >
          <span className="nav-indicator" ref={pillRef} aria-hidden="true" />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              ref={(el) => {
                if (el) linkElsRef.current.set(item.href, el)
                else linkElsRef.current.delete(item.href)
              }}
              className={`nav-link ${active === item.href ? 'is-active' : ''}`}
              aria-current={active === item.href ? 'page' : undefined}
              onMouseEnter={() => movePill(item.href, true)}
              onFocus={() => movePill(item.href, true)}
              onBlur={() => movePill(activeRef.current, true)}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-right nav-anim">
          <a
            href="#contact"
            className="navbar-cta"
            onClick={handleContactClick}
          >
            <span>{profile.contactLabel}</span>
          </a>

          <button
            type="button"
            className={`nav-burger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        className={`nav-mobile-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Left slide drawer */}
      <aside
        className="nav-mobile"
        id="mobile-menu"
        ref={menuRef}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="nav-mobile-head">
          <span className="nav-mobile-brand">{profile.name}</span>
          <button
            type="button"
            className="nav-mobile-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <span />
            <span />
          </button>
        </div>

        <nav className="nav-mobile-list" aria-label="Mobile links">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={`nav-mobile-link nav-mobile-item ${
                active === item.href ? 'is-active' : ''
              }`}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              <span>{item.label}</span>
              <span className="nav-mobile-index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </a>
          ))}
          <a
            href="#contact"
            className="nav-mobile-cta nav-mobile-item"
            onClick={handleContactClick}
          >
            {profile.contactLabel}
          </a>
        </nav>
      </aside>
    </>
  )
}