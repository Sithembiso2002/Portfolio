import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../config/profile'
import '../Projects.css'

gsap.registerPlugin(ScrollTrigger)

/* ───────── Slide visuals ───────── */

function SkymalSlide({ slide }) {
  if (slide === 1) {
    return (
      <div className="mockup mockup-skymal">
        <div className="mk-topbar">
          <span className="mk-brand">SKYMAL</span>
          <div className="mk-pills">
            <span>Stays</span>
            <span>Car Rentals</span>
            <span>Tours</span>
          </div>
        </div>
        <div className="mk-card-bg mk-listing-bg">
          <div className="mk-listing-grid">
            {[
              { t: 'Maletsunyane Falls', m: 'Guided hike · 2 days', c: '#7cc4ff' },
              { t: '4x4 Hilux Rental', m: 'Maseru Airport · 4 seats', c: '#a78bfa' },
              { t: 'Senqu Valley Lodge', m: 'Breakfast · 4.8 ★', c: '#34d399' },
              { t: 'Maloti Crossing Tour', m: '3 days · Guide included', c: '#fbbf24' },
            ].map((c, i) => (
              <div key={i} className="mk-listing-card">
                <div className="mk-listing-thumb" style={{ background: c.c }} />
                <strong>{c.t}</strong>
                <span>{c.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (slide === 2) {
    return (
      <div className="mockup mockup-skymal">
        <div className="mk-topbar">
          <span className="mk-brand">SKYMAL</span>
          <div className="mk-pills">
            <span>Stays</span>
            <span>Car Rentals</span>
            <span>Tours</span>
          </div>
        </div>
        <div className="mk-card-bg mk-booking-bg">
          <div className="mk-booking-card">
            <div className="mk-phone-bar">
              <span>SKYMAL Booking</span>
              <span>Step 2 of 3</span>
            </div>
            <h5>Confirm your stay</h5>
            <div className="mk-booking-row">
              <span>Maletsunyane Falls</span>
              <strong>M 1,850</strong>
            </div>
            <div className="mk-booking-row">
              <span>4x4 Airport Transfer</span>
              <strong>M 650</strong>
            </div>
            <div className="mk-booking-row total">
              <span>Total</span>
              <strong>M 2,500</strong>
            </div>
            <div className="mk-phone-btn">Continue to payment</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mockup mockup-skymal">
      <div className="mk-topbar">
        <span className="mk-brand">SKYMAL</span>
        <div className="mk-pills">
          <span>Stays</span>
          <span>Car Rentals</span>
          <span>Tours</span>
        </div>
      </div>
      <div className="mk-hero">
        <div className="mk-card-bg">
          <div className="mk-phone">
            <div className="mk-phone-bar">
              <span>SKYMAL · Lesotho</span>
              <span>4.9 ★</span>
            </div>
            <div className="mk-phone-img" />
            <div className="mk-phone-title">
              Discover Lesotho with trusted local providers
            </div>
            <div className="mk-phone-sub">
              Stays · 4x4 Rentals · Mountain Tours
            </div>
            <div className="mk-phone-btn">Explore Marketplace</div>
          </div>
          <div className="mk-float mk-float-1">
            <strong>Maletsunyane Falls</strong>
            <span>Guided hike · 2 days</span>
          </div>
          <div className="mk-float mk-float-2">
            <strong>4x4 Hilux Rental</strong>
            <span>Maseru Airport · Available</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ForgeTechSlide({ slide }) {
  if (slide === 1) {
    return (
      <div className="mockup mockup-forgetech">
        <div className="mk-browser">
          <div className="mk-browser-bar">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="mk-url">forgetechnobles.com/services</span>
          </div>
          <div className="mk-corp">
            <div className="mk-corp-nav">
              <span>ForgeTech Nobles</span>
              <span>Services</span>
            </div>
            <div className="mk-svc-grid">
              {[
                { t: 'Software Dev', s: 'Web & desktop systems' },
                { t: 'Cloud Solutions', s: 'Deploy & scale' },
                { t: 'Data Analytics', s: 'Insights & reporting' },
                { t: 'IT Support', s: 'Maintenance & setup' },
              ].map((x, i) => (
                <div key={i} className="mk-svc-tile">
                  {x.t}
                  <span>{x.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slide === 2) {
    return (
      <div className="mockup mockup-forgetech">
        <div className="mk-browser">
          <div className="mk-browser-bar">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="mk-url">forgetechnobles.com/dashboard</span>
          </div>
          <div className="mk-corp">
            <div className="mk-corp-nav">
              <span>ForgeTech Nobles</span>
              <span>Client Dashboard</span>
            </div>
            <div className="mk-kpis">
              <div className="mk-kpi">
                <span>Uptime</span>
                <strong>99.9%</strong>
              </div>
              <div className="mk-kpi">
                <span>Deployments</span>
                <strong>128</strong>
              </div>
              <div className="mk-kpi">
                <span>Response</span>
                <strong>1.2s</strong>
              </div>
            </div>
            <div className="mk-bars">
              {[42, 68, 55, 80, 62, 90, 74].map((h, i) => (
                <span
                  key={i}
                  className="mk-bar"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mockup mockup-forgetech">
      <div className="mk-browser">
        <div className="mk-browser-bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="mk-url">forgetechnobles.com</span>
        </div>
        <div className="mk-corp">
          <div className="mk-corp-nav">
            <span>ForgeTech Nobles</span>
            <span>Services · Cloud · Analytics</span>
          </div>
          <div className="mk-corp-hero">
            <div className="mk-corp-badge">ENTERPRISE TECHNOLOGY</div>
            <h4>Software, Cloud & Digital Transformation</h4>
            <p>
              Scalable engineering and IT support built for modern
              organisations.
            </p>
          </div>
          <div className="mk-corp-grid">
            <div className="mk-corp-tile">Software Dev</div>
            <div className="mk-corp-tile">Cloud Solutions</div>
            <div className="mk-corp-tile">Data Analytics</div>
            <div className="mk-corp-tile">IT Support</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ThreeRangesSlide({ slide }) {
  if (slide === 1) {
    return (
      <div className="mockup mockup-threeranges">
        <div className="mk-browser mk-browser-dark">
          <div className="mk-browser-bar">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="mk-url">3rangestrail.co.ls/gallery</span>
          </div>
          <div className="mk-trail">
            <div className="mk-trail-banner">
              <span className="mk-trail-pill">TRAIL GALLERY</span>
              <h4>3 RANGES TRAIL</h4>
            </div>
            <div className="mk-gallery">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="mk-gallery-tile"
                  style={{
                    background: [
                      'linear-gradient(135deg,#6a3b8f,#c84b85)',
                      'linear-gradient(135deg,#1d4e89,#22d3ee)',
                      'linear-gradient(135deg,#7c2d12,#fbbf24)',
                      'linear-gradient(135deg,#14532d,#34d399)',
                      'linear-gradient(135deg,#4c1d95,#f472b6)',
                    ][i],
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (slide === 2) {
    return (
      <div className="mockup mockup-threeranges">
        <div className="mk-browser mk-browser-dark">
          <div className="mk-browser-bar">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="mk-url">3rangestrail.co.ls/trails/drakensberg</span>
          </div>
          <div className="mk-trail">
            <div className="mk-trail-detail">
              <span className="mk-trail-pill">FEATURED ROUTE</span>
              <h4>Drakensberg Ridge</h4>
              <p>3 days · 42 km · Guided</p>
              <div className="mk-trail-rows">
                <div>
                  <span>Departure</span>
                  <strong>Maseru</strong>
                </div>
                <div>
                  <span>Group size</span>
                  <strong>Max 12</strong>
                </div>
                <div>
                  <span>Price</span>
                  <strong>M 1,850</strong>
                </div>
              </div>
              <div
                className="mk-phone-btn"
                style={{ background: '#fff', color: '#5b1534' }}
              >
                Reserve spot
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mockup mockup-threeranges">
      <div className="mk-browser mk-browser-dark">
        <div className="mk-browser-bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="mk-url">3rangestrail.co.ls</span>
        </div>
        <div className="mk-trail">
          <div className="mk-trail-banner">
            <span className="mk-trail-pill">ADVENTURE IN LESOTHO</span>
            <h4>3 RANGES TRAIL</h4>
            <p>Explore highlands, valleys and guided mountain packages.</p>
            <div className="mk-trail-search">Find a trail package...</div>
          </div>
          <div className="mk-trail-cards">
            {['Drakensberg Ridge', 'Senqu Valley Route', 'Maloti Crossing'].map(
              (t, i) => (
                <div key={i} className="mk-trail-card">
                  <div className="mk-trail-thumb" />
                  <strong>{t}</strong>
                  <span>From M 1,850 · Guided</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function MockupSlide({ type, slide }) {
  if (type === 'skymal') return <SkymalSlide slide={slide} />
  if (type === 'forgetech') return <ForgeTechSlide slide={slide} />
  return <ThreeRangesSlide slide={slide} />
}

/* ───────── Project card with carousel ───────── */

function ProjectCard({ project: p, featured = false }) {
  const slideCount = p.images?.length || 3
  const slides = p.images?.length
    ? p.images.map((src) => ({ src }))
    : [0, 1, 2].map((i) => ({ type: p.mockup, slide: i }))

  const [active, setActive] = useState(0)

  useEffect(() => {
    if (slideCount < 2) return

    const id = setInterval(() => {
      setActive((a) => (a + 1) % slideCount)
    }, 3500)

    return () => clearInterval(id)
  }, [slideCount])

  return (
    <article
      className={`project-card ${featured ? 'project-featured' : 'project-secondary'}`}
    >
      <div className="project-media">
        <div className="project-viewport">
          <div
            className="project-slides-track"
            style={{ '--active': String(active) }}
          >
            {slides.map((s, i) => (
              <div
                key={i}
                className={`project-slide ${i === active ? 'is-active' : ''}`}
                aria-hidden={i !== active}
              >
                {s.src ? (
                  <img
                    src={s.src}
                    alt={`${p.shortTitle} screenshot ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <MockupSlide type={s.type} slide={s.slide} />
                )}
              </div>
            ))}
          </div>

          <div
            className="project-slide-dots"
            role="tablist"
            aria-label="Project screenshots"
          >
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show screenshot ${i + 1}`}
                className={`slide-dot ${i === active ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setActive(i)
                }}
              />
            ))}
          </div>
        </div>

        <div className="project-overlay">
          <div className="overlay-inner">
            <h4>{p.shortTitle}</h4>
            <p>{p.summary}</p>
            <div className="overlay-actions">
              <a
                href={p.links.live}
                target="_blank"
                rel="noreferrer"
                className="overlay-btn primary"
              >
                View Live Website ↗
              </a>
              {p.links.github && (
                <a
                  href={p.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="overlay-btn ghost"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="project-meta">
        <h3
          className={
            featured ? 'project-title-large' : 'project-title-small'
          }
        >
          {featured ? p.title : p.shortTitle}
        </h3>
        {featured && <p className="project-desc">{p.summary}</p>}
      </div>
    </article>
  )
}

/* ───────── Projects section ───────── */

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.projects-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })

      gsap.from('.project-card', {
        scrollTrigger: { trigger: '.projects-bento', start: 'top 78%' },
        y: 70,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])


  return (
    <section id="work" className="projects-section" ref={sectionRef}>
      <div className="projects-wrap">
        <div className="projects-top">
          
          <h2 className="projects-header">
            Projects that <span className="accent">Deliver Results</span>
          </h2>
        </div>

                <div className="projects-bento projects-bento-four">
          {profile.projects.map((p) => (
            <ProjectCard key={p.id} project={p} featured={p.featured} />
          ))}
        </div>
      </div>
    </section>
  )
}