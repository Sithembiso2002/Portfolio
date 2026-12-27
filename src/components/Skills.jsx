import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../skills.css'

gsap.registerPlugin(ScrollTrigger)

const LEVEL_META = {
  proficient: { label: 'Proficient', color: '#a78bfa' },
  familiar: { label: 'Familiar', color: '#67e8f9' },
  learning: { label: 'Learning', color: '#e8b774' },
}

const SKILL_CATEGORIES = [
  {
    num: '01',
    title: 'Programming Languages',
    items: [
      { name: 'Java', level: 'familiar' },
      { name: 'Python', level: 'familiar' },
      { name: 'JavaScript', level: 'proficient' },
      { name: 'C++', level: 'familiar' },
      { name: 'PHP', level: 'proficient' },
    ],
  },
  {
    num: '02',
    title: 'Frontend Development',
    items: [
      { name: 'HTML5', level: 'proficient' },
      { name: 'CSS3', level: 'proficient' },
      { name: 'React', level: 'proficient' },
      { name: 'Next.js', level: 'familiar' },
      { name: 'Vite', level: 'familiar' },
      { name: 'Tailwind CSS', level: 'proficient' },
    ],
  },
  {
    num: '03',
    title: 'Backend Development',
    items: [
      { name: 'Node.js', level: 'familiar' },
      { name: 'NestJS', level: 'familiar' },
      { name: 'REST APIs', level: 'familiar' },
      { name: 'PHP', level: 'proficient' },
      { name: 'Authentication', level: 'familiar' },
    ],
  },
  {
    num: '04',
    title: 'Databases',
    items: [
      { name: 'MySQL', level: 'proficient' },
      { name: 'PostgreSQL', level: 'familiar' },
      { name: 'Supabase', level: 'familiar' },
      { name: 'SQL', level: 'proficient' },
      { name: 'Database Design', level: 'familiar' },
    ],
  },
  {
    num: '05',
    title: 'Tools & Platforms',
    items: [
      { name: 'Git', level: 'proficient' },
      { name: 'GitHub', level: 'proficient' },
      { name: 'VS Code', level: 'proficient' },
      { name: 'Vercel', level: 'familiar' },
      { name: 'Docker', level: 'learning' },
      { name: 'Linux', level: 'familiar' },
    ],
  },
  {
    num: '06',
    title: 'Cloud & Infrastructure',
    items: [
      { name: 'Cloud Computing', level: 'familiar' },
      { name: 'Networking', level: 'familiar' },
      { name: 'Cloud Storage', level: 'familiar' },
      { name: 'Deployment', level: 'familiar' },
      { name: 'System Architecture', level: 'learning' },
    ],
  },
]

const PROFESSIONAL_CAPABILITIES = [
  'Problem-solving and analytical thinking',
  'Software design and development',
  'Database management',
  'Debugging and troubleshooting',
  'Team collaboration',
  'Technical documentation',
  'Research and continuous learning',
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Sticky left panel intro */
      gsap.from('.skills-aside > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      })

      /* Cards reveal as you scroll down */
      gsap.utils.toArray('.skill-card').forEach((card) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 86%' },
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
      })

      /* Skill rows cascade */
      gsap.from('.skill-row', {
        scrollTrigger: { trigger: '.skills-cards', start: 'top 80%' },
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.025,
        ease: 'power2.out',
      })

      /* Left background image parallax scrubbed to scroll */
      gsap.to('.bg-tile-1', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.bg-tile-2', {
        yPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.bg-tile-3', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      className="skills-section"
      ref={sectionRef}
      aria-label="Technical skills"
    >
      <div className="skills-bg-art" aria-hidden="true">
        <div className="bg-tile bg-tile-1" />
        <div className="bg-tile bg-tile-2" />
        <div className="bg-tile bg-tile-3" />
        <div className="skills-bg-scrim" />
      </div>

      <div className="skills-wrap">
        <aside className="skills-aside">
          <span className="skills-kicker">Technical Profile</span>

          <h2 className="skills-heading">
            Technical <span className="accent">Skills</span>
          </h2>

          <p className="skills-intro">
            A transparent view of the languages, frameworks and tools I work
            with — graded by hands-on experience rather than exposure alone.
          </p>

          <div className="skills-legend" aria-label="Proficiency legend">
            {Object.entries(LEVEL_META).map(([key, meta]) => (
              <div className="legend-item" key={key}>
                <span
                  className="legend-dot"
                  style={{ background: meta.color }}
                  aria-hidden="true"
                />
                <div className="legend-body">
                  <strong>{meta.label}</strong>
                  <span>
                    {key === 'proficient'
                      ? 'Used regularly, delivered in real projects'
                      : key === 'familiar'
                        ? 'Working knowledge from projects & study'
                        : 'Actively building experience'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="skills-note">
            I only list technologies I can explain and apply. Levels reflect
            practical usage, not just coursework.
          </p>
        </aside>

        <div className="skills-cards">
          {SKILL_CATEGORIES.map((cat) => (
            <article key={cat.num} className="skill-card">
              <header className="skill-card-head">
                <span className="skill-card-num">{cat.num}</span>
                <h3 className="skill-card-title">{cat.title}</h3>
                <span className="skill-card-count">
                  {String(cat.items.length).padStart(2, '0')}
                </span>
              </header>

              <ul className="skill-card-list">
                {cat.items.map((item) => {
                  const meta = LEVEL_META[item.level]
                  return (
                    <li key={item.name} className="skill-row">
                      <span className="skill-row-name">{item.name}</span>
                      <span
                        className="skill-row-badge"
                        style={{
                          color: meta.color,
                          borderColor: `${meta.color}44`,
                          background: `${meta.color}14`,
                        }}
                      >
                        <span
                          className="skill-row-dot"
                          style={{ background: meta.color }}
                          aria-hidden="true"
                        />
                        {meta.label}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}

          <article className="skill-card skill-card-wide">
            <header className="skill-card-head">
              <span className="skill-card-num">07</span>
              <h3 className="skill-card-title">Professional Capabilities</h3>
              <span className="skill-card-count">
                {String(PROFESSIONAL_CAPABILITIES.length).padStart(2, '0')}
              </span>
            </header>

            <ol className="soft-list">
              {PROFESSIONAL_CAPABILITIES.map((cap, i) => (
                <li key={cap} className="soft-item">
                  <span className="soft-item-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="soft-item-text">{cap}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  )
}