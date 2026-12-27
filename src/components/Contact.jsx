import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../config/profile'
import PostboxScene from './PostboxScene'
import '../contact.css'

gsap.registerPlugin(ScrollTrigger)

const Icon = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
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
  send: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
}

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-heading', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 44,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
      })

      gsap.from('.contact-header-info', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.contact-left > *', {
        scrollTrigger: { trigger: '.contact-grid', start: 'top 78%' },
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      })

      gsap.from('.contact-scene-shell', {
        scrollTrigger: { trigger: '.contact-grid', start: 'top 78%' },
        x: 60,
        opacity: 0,
        duration: 1.15,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      form.subject || `Portfolio Inquiry from ${form.name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('sent')
    setTimeout(() => setStatus('idle'), 4500)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // fallback ignored
    }
  }

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="contact-bg-glow contact-bg-glow-1" aria-hidden="true" />
      <div className="contact-bg-glow contact-bg-glow-2" aria-hidden="true" />

      <div className="contact-wrap">
        <div className="contact-header">
          <h2 className="contact-heading">
            Contact <span className="accent">Information</span>
          </h2>

          <div className="contact-header-info">
            <a
              href={`mailto:${profile.email}`}
              className="contact-header-link"
            >
              {profile.email}
            </a>
            <span className="contact-header-sep" aria-hidden="true">
              ·
            </span>
            <span className="contact-header-loc">{profile.location}</span>
          </div>
        </div>

        <div className="contact-grid">
          {/* LEFT: Info cards + form */}
          <div className="contact-left">
            <div className="contact-info-grid">
              <div className="contact-info-card">
                <span className="contact-info-icon" aria-hidden="true">
                  {Icon.mail}
                </span>
                <div className="contact-info-body">
                  <span className="contact-info-label">Email</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="contact-info-value"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? Icon.check : Icon.copy}
                </button>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-icon" aria-hidden="true">
                  {Icon.pin}
                </span>
                <div className="contact-info-body">
                  <span className="contact-info-label">Location</span>
                  <span className="contact-info-value">{profile.location}</span>
                </div>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-info-card is-link"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  {Icon.github}
                </span>
                <div className="contact-info-body">
                  <span className="contact-info-label">GitHub</span>
                  <span className="contact-info-value">
                    github.com/Sithembiso2002
                  </span>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-info-card is-link"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  {Icon.linkedin}
                </span>
                <div className="contact-info-body">
                  <span className="contact-info-label">LinkedIn</span>
                  <span className="contact-info-value">
                    Connect professionally
                  </span>
                </div>
              </a>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Software Engineering Opportunity"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about your project, role or idea..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form-footer">
                <button type="submit" className="contact-submit">
                  <span>
                    {status === 'sent'
                      ? 'Opening Mail Client...'
                      : 'Send Message'}
                  </span>
                  <span className="contact-submit-icon" aria-hidden="true">
                    {status === 'sent' ? Icon.check : Icon.send}
                  </span>
                </button>
                <span className="contact-form-note">
                  Direct reply to {profile.email}
                </span>
              </div>
            </form>
          </div>

          {/* RIGHT: 3D Aero Post capsule */}
          <div className="contact-scene-shell">
            <div className="contact-scene-canvas">
              <PostboxScene />
            </div>

            <div className="contact-scene-foot">
              <span>Drag to inspect from any angle</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}