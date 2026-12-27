import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../config/profile'
import '../experience.css'

gsap.registerPlugin(ScrollTrigger)

/* ── Spark color stops (violet → cyan → pink) ── */
const SPARK_STOPS = [
  { p: 0, rgb: [155, 140, 255] },
  { p: 0.5, rgb: [34, 211, 238] },
  { p: 1, rgb: [244, 114, 182] },
]

function sparkColorAt(progress) {
  const p = Math.max(0, Math.min(1, progress))
  let a = SPARK_STOPS[0]
  let b = SPARK_STOPS[SPARK_STOPS.length - 1]

  for (let i = 0; i < SPARK_STOPS.length - 1; i++) {
    if (p >= SPARK_STOPS[i].p && p <= SPARK_STOPS[i + 1].p) {
      a = SPARK_STOPS[i]
      b = SPARK_STOPS[i + 1]
      break
    }
  }

  const span = b.p - a.p || 1
  const t = (p - a.p) / span
  const rgb = a.rgb.map((v, i) => Math.round(v + (b.rgb[i] - v) * t))

  return {
    hex: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`,
    rgbStr: rgb.join(', '),
  }
}

/* ── Small inline icons ── */
const Icon = {
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M2 13h20" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  ),
  cap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
    </svg>
  ),
}

function StarRow() {
  return (
    <div className="exp-stars" aria-label="5 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.4l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.6l-6 3.3 1.3-6.7-5-4.7 6.8-.9L12 2.4z" />
        </svg>
      ))}
    </div>
  )
}

function buildTimeline() {
  const entries = []

  ;(profile.experience || []).forEach((exp) => {
    const points = exp.points || []
    const exposure = points.find((p) =>
      p.toLowerCase().startsWith('key project exposure')
    )
    const responsibilities = points.filter(
      (p) => !p.toLowerCase().startsWith('key project exposure')
    )

    entries.push({
      type: 'experience',
      kicker: 'Professional Experience',
      title: exp.role,
      org: exp.org,
      period: exp.period,
      quote: exp.description,
      quoteOrg: 'LIMKOKWING · LEAP',
      quoteSub: exp.org,
      responsibilitiesLabel: 'Responsibilities',
      points: responsibilities,
      callout: exposure || null,
      icon: Icon.code,
      color: '#9b8cff',
      colorRgb: '155, 140, 255',
    })
  })

  const edu = profile.education || []
  const eduMeta = [
    {
      icon: Icon.cap,
      color: '#22d3ee',
      colorRgb: '34, 211, 238',
      quote:
        'Built a strong academic foundation in programming, software development, database applications, networking, system analysis and multimedia technologies.',
      quoteOrg: 'LIMKOKWING UNIVERSITY',
      points: [
        'Imperative & Object-Oriented Programming (I & II)',
        'Web Design I & II and Software Engineering',
        'Database Applications, System Analysis & Design',
        'Data Communication, Networking & Cloud Computing',
        'Algorithms, Data Structures & Advanced System Design',
      ],
      label: 'Core Academic Focus',
    },
    {
      icon: Icon.award,
      color: '#f472b6',
      colorRgb: '244, 114, 182',
      quote:
        'Completed secondary education with a solid grounding in analytical problem-solving, mathematics and sciences.',
      quoteOrg: 'LGCSE CERTIFIED',
      points: [
        'Matric qualification completed in 2021',
        'Foundation for Software Engineering studies',
        'Analytical thinking & problem-solving',
      ],
      label: 'Highlights',
    },
  ]

  edu.forEach((e, i) => {
    const meta = eduMeta[i] || eduMeta[0]
    entries.push({
      type: 'education',
      kicker: 'Education & Qualification',
      title: e.qualification,
      org: e.institution,
      period: e.status,
      quote: meta.quote,
      quoteOrg: meta.quoteOrg,
      quoteSub: e.institution,
      responsibilitiesLabel: meta.label,
      points: meta.points,
      callout: null,
      icon: meta.icon,
      color: meta.color,
      colorRgb: meta.colorRgb,
    })
  })

  return entries
}

export default function Experience() {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const beamRef = useRef(null)
  const sparkRef = useRef(null)

  /* ── Beam + star spark: direct scroll sync (always runs) ── */
  useEffect(() => {
    const track = timelineRef.current
    const beam = beamRef.current
    const spark = sparkRef.current
    if (!track || !beam || !spark) return

    let raf = 0

    const update = () => {
      raf = 0
      if (!track.isConnected) return

      const rect = track.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight

      // Start when track top reaches 72% of viewport; finish when track bottom hits 58%
      const start = vh * 0.72
      const end = vh * 0.58 - rect.height
      const denom = start - end || 1
      let p = (start - rect.top) / denom
      p = Math.max(0, Math.min(1, p))

      gsap.set(beam, { scaleY: p })
      gsap.set(spark, { y: p * rect.height })

      const c = sparkColorAt(p)
      spark.style.setProperty('--spark-color', c.hex)
      spark.style.setProperty('--spark-rgb', c.rgbStr)
    }

    const requestUpdate = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()

    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    const lenis = window.__lenis
    if (lenis && typeof lenis.on === 'function') {
      lenis.on('scroll', requestUpdate)
    }

    const timer = setTimeout(requestUpdate, 400)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(requestUpdate)
    }

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (lenis && typeof lenis.off === 'function') {
        lenis.off('scroll', requestUpdate)
      }
    }
  }, [])

  /* ── Row reveals, node activation, card tilt ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-pill', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      })

      gsap.from('.exp-heading', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 42,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })

      gsap.utils.toArray('.timeline-row').forEach((row) => {
        const leftCard = row.querySelector('.spotlight-card')
        const rightCol = row.querySelector('.timeline-detail')
        const node = row.querySelector('.timeline-node')
        const connector = row.querySelector('.timeline-connector')

        if (leftCard) {
          gsap.fromTo(
            leftCard,
            { x: -70, opacity: 0, rotateY: 8 },
            {
              x: 0,
              opacity: 1,
              rotateY: 0,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 76%' },
            }
          )
        }

        if (rightCol) {
          gsap.fromTo(
            rightCol,
            { x: 70, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 76%' },
            }
          )
        }

        if (connector) {
          gsap.fromTo(
            connector,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 74%' },
            }
          )
        }

        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.4, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(2.2)',
              scrollTrigger: { trigger: row, start: 'top 78%' },
            }
          )

          ScrollTrigger.create({
            trigger: row,
            start: 'top 65%',
            end: 'bottom 45%',
            onEnter: () => row.classList.add('is-active'),
            onLeaveBack: () => row.classList.remove('is-active'),
          })
        }

        const bullets = row.querySelectorAll('.exp-bullet')
        if (bullets.length) {
          gsap.fromTo(
            bullets,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 70%' },
            }
          )
        }
      })
    }, sectionRef)

    /* 3D hover tilt */
    const cards = Array.from(
      sectionRef.current.querySelectorAll('.spotlight-card')
    )
    const handlers = []

    cards.forEach((card) => {
      const onMove = (e) => {
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        gsap.to(card, {
          rotateY: x * 10,
          rotateX: -y * 10,
          y: -5,
          duration: 0.45,
          ease: 'power2.out',
          transformPerspective: 900,
        })
      }
      const onLeave = () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
      }
      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
      handlers.push([card, onMove, onLeave])
    })

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400)

    return () => {
      clearTimeout(refreshTimer)
      handlers.forEach(([c, m, l]) => {
        c.removeEventListener('mousemove', m)
        c.removeEventListener('mouseleave', l)
      })
      ctx.revert()
    }
  }, [])

  const entries = buildTimeline()

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="exp-bg-glow exp-bg-glow-1" aria-hidden="true" />
      <div className="exp-bg-glow exp-bg-glow-2" aria-hidden="true" />

      <div className="experience-wrap">
        <div className="experience-header">
          <div className="exp-pill">
            <span className="exp-pill-icon" aria-hidden="true">
              {Icon.briefcase}
            </span>
            <span>My Career Overview</span>
          </div>
          <h2 className="exp-heading">
            Professional Work <span className="accent">Experience</span>
          </h2>
        </div>

        <div className="timeline-track" ref={timelineRef}>
          <div className="timeline-rail" aria-hidden="true" />
          <div className="timeline-beam" ref={beamRef} aria-hidden="true" />

          <div className="timeline-spark" ref={sparkRef} aria-hidden="true">
            <span className="spark-trail" />
            <span className="spark-halo" />
            <span className="spark-star">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6L12 1.5z" />
              </svg>
            </span>
          </div>

          {entries.map((item, idx) => (
            <div
              key={idx}
              className="timeline-row"
              style={{
                '--node-color': item.color,
                '--node-rgb': item.colorRgb,
              }}
            >
              <div className="timeline-left">
                <article className="spotlight-card">
                  <div className="spotlight-top">
                    <StarRow />
                    <span className="spotlight-type">{item.kicker}</span>
                  </div>
                  <p className="spotlight-quote">“{item.quote}”</p>
                  <div className="spotlight-brand">
                    <span className="spotlight-brand-mark" aria-hidden="true">
                      {item.quoteOrg.charAt(0)}
                    </span>
                    <div className="spotlight-brand-text">
                      <strong>{item.quoteOrg}</strong>
                      <span>{item.quoteSub}</span>
                    </div>
                  </div>
                </article>
              </div>

              <div className="timeline-center">
                <div className="timeline-connector" aria-hidden="true" />
                <div className="timeline-node">
                  <span className="timeline-node-ring" aria-hidden="true" />
                  <span className="timeline-node-ring ring-2" aria-hidden="true" />
                  <span className="timeline-node-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
              </div>

              <div className="timeline-right">
                <div className="timeline-detail">
                  <h3 className="detail-role">{item.title}</h3>
                  <div className="detail-date">
                    <span className="detail-date-icon" aria-hidden="true">
                      {Icon.calendar}
                    </span>
                    <span>{item.period}</span>
                  </div>
                  <div className="detail-org">{item.org}</div>
                  <div className="detail-label">{item.responsibilitiesLabel}</div>
                  <ul className="detail-list">
                    {item.points.map((pt, i) => (
                      <li key={i} className="exp-bullet">
                        <span className="bullet-dot" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {item.callout && (
                    <div className="detail-callout exp-bullet">
                      <span className="detail-callout-icon" aria-hidden="true">
                        {Icon.spark}
                      </span>
                      <span>{item.callout}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          <div className="timeline-end" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  )
}