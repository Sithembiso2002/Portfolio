import { useEffect, useRef, useState } from 'react'
import { profile } from '../config/profile'
import '../about.css'

const AUTO_MS = 4200

const PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    label: 'Workspace',
    caption: 'Building practical, user-focused digital solutions.',
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    label: 'Architecture',
    caption: 'Structured systems designed to scale and stay maintainable.',
  },
  {
    src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    label: 'Infrastructure',
    caption: 'Cloud-native thinking and data-driven infrastructure.',
  },
]

const FOCUS = [
  'Backend Development',
  'Software Architecture',
  'Database Systems',
  'Cloud-Native Technologies',
]

const CLOUD_FOCUS = [
  'Cloud Computing',
  'Cloud Storage',
  'Deployment',
  'Networking',
  'Cloud-Native Architecture',
]

const STEPS = ['Requirements', 'Design', 'Build', 'Deploy']

const VALUES = [
  'Continuous Learning',
  'Collaboration',
  'Accountability',
  'Real-World Solutions',
]

export default function About() {
  const [activePhoto, setActivePhoto] = useState(0)
  const timerRef = useRef(null)

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActivePhoto((p) => (p + 1) % PHOTOS.length)
    }, AUTO_MS)
  }

  useEffect(() => {
    startTimer()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectPhoto = (i) => {
    setActivePhoto(i)
    startTimer()
  }

  const initials = (profile.name || 'SS')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="about-wrap">
        <div className="about-top">
          <div>
            <span className="about-eyebrow">Profile</span>
            <h2 id="about-heading" className="about-heading">
              About me
            </h2>
          </div>
          <p className="about-lead">
            Software Engineering graduate building practical, scalable and
            user-focused systems — from backend logic and databases to cloud
            infrastructure and clean web interfaces.
          </p>
        </div>

        <div className="about-board">
          {/* Auto-sliding photo card */}
          <div className="about-visual-card">
            <div className="about-photo-stack">
              <div
                className="about-photo-track"
                style={{ '--active': activePhoto }}
              >
                {PHOTOS.map((p, i) => (
                  <div
                    key={p.label}
                    className={`about-photo-slide ${
                      i === activePhoto ? 'is-active' : ''
                    }`}
                    style={{ backgroundImage: `url(${p.src})` }}
                    aria-hidden={i !== activePhoto}
                  />
                ))}
              </div>

              <div className="about-photo-overlay" aria-hidden="true" />

              <div className="about-id-badge">
                <div className="about-id-avatar" aria-hidden="true">
                  {initials}
                </div>
                <div className="about-id-text">
                  <strong>{profile.name}</strong>
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="about-photo-caption">
                <span className="about-photo-label">
                  {PHOTOS[activePhoto].label}
                </span>
                <p>{PHOTOS[activePhoto].caption}</p>
              </div>
            </div>

            <div
              className="about-photo-tabs"
              role="tablist"
              aria-label="Profile photos"
            >
              {PHOTOS.map((p, i) => (
                <button
                  key={p.label}
                  type="button"
                  role="tab"
                  aria-selected={i === activePhoto}
                  className={`about-photo-tab ${
                    i === activePhoto ? 'is-active' : ''
                  }`}
                  onClick={() => selectPhoto(i)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="about-cards">
            <article className="about-card">
              <span className="about-card-label">Background</span>
              <p>
                Software Engineering graduate from Limkokwing University of
                Creative Technology, Lesotho — Diploma in Multimedia with
                Software Engineering.
              </p>
              <p className="about-card-meta">
                Programming · Databases · Networking · System Analysis
              </p>
            </article>

            <article className="about-card">
              <span className="about-card-label">Focus</span>
              <ul className="about-list">
                {FOCUS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>

            <article className="about-card about-card-cloud">
              <div className="about-cloud-head">
                <span className="about-card-label">Cloud Focus</span>
                <span className="about-cloud-meta">
                  Cloud-Native · Deployment
                </span>
              </div>

              <ul className="about-list about-list-two">
                {CLOUD_FOCUS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>

              <p className="about-cloud-note">
                Building toward scalable cloud-hosted systems — storage,
                deployment pipelines, networking fundamentals and cloud-native
                architecture.
              </p>
            </article>

            <article className="about-card">
              <span className="about-card-label">Approach</span>
              <ol className="about-steps">
                {STEPS.map((s, i) => (
                  <li key={s}>
                    <span className="about-step-num">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className="about-card-sub">
                Practical experience through academic projects, internship
                activities and independent development.
              </p>
            </article>

            <article className="about-card">
              <span className="about-card-label">Values</span>
              <ul className="about-list about-list-two">
                {VALUES.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        <div className="about-ambition">
          <span className="about-ambition-label">Long-term ambition</span>
          <p>
            To become a highly specialised Software Engineer capable of
            designing, developing and maintaining reliable, secure and
            scalable software systems.
          </p>
        </div>
      </div>
    </section>
  )
}