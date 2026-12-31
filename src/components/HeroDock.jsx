import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../config/profile'

const BALL_SIZE = 28
const ARC_HEIGHT = 38
const HOP = 0.4
const REST = 0.14
const HOVER_OFFSET = 8

const ICONS = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.5c0-1.31-.03-3-1.86-3-1.86 0-2.14 1.42-2.14 2.9V21H9z" />
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  ),
}

function hexToRgbParts(hex) {
  let h = String(hex || '#ffffff').replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function hexToRgb(hex) {
  const [r, g, b] = hexToRgbParts(hex)
  return `${r}, ${g}, ${b}`
}

function glowShadow(hex) {
  const [r, g, b] = hexToRgbParts(hex)
  return [
    `0px 0px 0px 3px rgba(${r},${g},${b},0.7)`,
    `0px 0px 24px 4px rgba(${r},${g},${b},1)`,
    `0px 0px 56px 14px rgba(${r},${g},${b},0.5)`,
  ].join(', ')
}

export default function HeroDock() {
  const dockRef = useRef(null)
  const ballRef = useRef(null)

  const items = [
    {
      key: 'email',
      label: 'Email',
      href: `mailto:${profile.email}`,
      color: '#f472b6',
      icon: 'mail',
    },
    {
      key: 'github',
      label: 'GitHub',
      href: profile.github,
      color: '#e2e8f0',
      icon: 'github',
      external: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: profile.linkedin,
      color: '#60a5fa',
      icon: 'linkedin',
      external: true,
    },
  ]

  if (profile.cvUrl) {
    items.push({
      key: 'cv',
      label: 'Download CV',
      href: profile.cvUrl,
      color: '#fbbf24',
      icon: 'download',
      download: true,
    })
  }

  useEffect(() => {
    const dock = dockRef.current
    const ball = ballRef.current
    if (!dock || !ball) return

    ball.style.opacity = '1'
    ball.style.visibility = 'visible'
    ball.style.display = 'block'

    const itemEls = Array.from(dock.querySelectorAll('.hero-dock-item'))
    if (itemEls.length < 2) return

    const n = itemEls.length
    const seq = []
    for (let i = 0; i < n; i++) seq.push(i)
    for (let i = n - 2; i >= 1; i--) seq.push(i)
    seq.push(0)

    let tl = null
    let raf = 0
    let mounted = true

    const build = () => {
      if (!mounted || !dock.isConnected) return

      const dockRect = dock.getBoundingClientRect()
      const centers = itemEls.map((el) => {
        const r = el.getBoundingClientRect()
        const dotColor =
          (el.style.getPropertyValue('--dot') || '#ffffff').trim() ||
          '#ffffff'
        return {
          x: r.left - dockRect.left + r.width / 2,
          y: r.top - dockRect.top - BALL_SIZE / 2 - HOVER_OFFSET,
          color: dotColor,
        }
      })

      if (centers.every((c) => c.x === 0 && c.y === 0)) {
        raf = requestAnimationFrame(build)
        return
      }

      if (tl) tl.kill()

      const first = centers[seq[0]]

      gsap.set(ball, {
        x: first.x,
        y: first.y,
        backgroundColor: first.color,
        boxShadow: glowShadow(first.color),
        scale: 1,
        opacity: 1,
      })

      tl = gsap.timeline({ repeat: -1, defaults: { ease: 'none' } })

      let t = 0
      for (let k = 0; k < seq.length - 1; k++) {
        const cFrom = centers[seq[k]]
        const cTo = centers[seq[k + 1]]
        const peakY = Math.min(cFrom.y, cTo.y) - ARC_HEIGHT

        // horizontal travel
        tl.to(ball, { x: cTo.x, duration: HOP, ease: 'power1.inOut' }, t)
        // vertical arc
        tl.to(ball, { y: peakY, duration: HOP / 2, ease: 'power2.out' }, t)
        tl.to(ball, { y: cTo.y, duration: HOP / 2, ease: 'power2.in' }, t + HOP / 2)
        // color + glow morph at peak
        tl.to(
          ball,
          {
            backgroundColor: cTo.color,
            boxShadow: glowShadow(cTo.color),
            duration: HOP * 0.55,
            ease: 'power1.inOut',
          },
          t + HOP * 0.27
        )
        // subtle uniform pulse at landing (no shape deformation)
        tl.to(
          ball,
          { scale: 1.08, duration: 0.35, ease: 'power1.out' },
          t + HOP - 0.27
        )
        tl.to(
          ball,
          { scale: 1, duration: 0.18, ease: 'back.out(2)' },
          t + HOP + 0.08
        )
        // pulse the button that was just hit
        tl.call(
          () => {
            const el = itemEls[seq[k + 1]]
            if (!el) return
            el.style.setProperty(
              '--pulse',
              `rgba(${hexToRgb(centers[seq[k + 1]].color)}, 0.85)`
            )
            el.classList.remove('is-pulse')
            void el.offsetWidth
            el.classList.add('is-pulse')
          },
          null,
          t + HOP
        )

        t += HOP + REST
      }
    }

    raf = requestAnimationFrame(build)

    const heal = setTimeout(() => {
      if (!mounted || tl) return
      const dockRect = dock.getBoundingClientRect()
      const first = itemEls[0].getBoundingClientRect()
      const dot =
        (itemEls[0].style.getPropertyValue('--dot') || '#f472b6').trim() ||
        '#f472b6'
      gsap.set(ball, {
        x: first.left - dockRect.left + first.width / 2,
        y: first.top - dockRect.top - BALL_SIZE / 2 - HOVER_OFFSET,
        backgroundColor: dot,
        boxShadow: glowShadow(dot),
        scale: 1,
        opacity: 1,
      })
    }, 600)

    const ro = new ResizeObserver(() => {
      if (!mounted) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(build)
    })
    ro.observe(dock)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (mounted) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(build)
        }
      })
    }

    return () => {
      mounted = false
      cancelAnimationFrame(raf)
      clearTimeout(heal)
      ro.disconnect()
      if (tl) tl.kill()
      gsap.killTweensOf(ball)
    }
  }, [])

  return (
    <div className="hero-dock" ref={dockRef} aria-label="Quick links">
      <span className="hero-dock-ball" ref={ballRef} aria-hidden="true" />

      {items.map((it) => (
        <a
          key={it.key}
          className="hero-dock-item"
          href={it.href}
          style={{
            '--dot': it.color,
            '--dot-rgb': hexToRgb(it.color),
          }}
          {...(it.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          {...(it.download ? { download: '' } : {})}
        >
          <span className="hero-dock-icon" aria-hidden="true">
            {ICONS[it.icon]}
          </span>
          <span className="hero-dock-label">{it.label}</span>
        </a>
      ))}
    </div>
  )
}