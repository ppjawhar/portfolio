import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import Seo from './Seo'
import { caseStudies, experience, profile, skills } from './data'

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button className="theme-toggle" onClick={toggleTheme} type="button" aria-label="Toggle theme">
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}

function SiteHeader({ theme, toggleTheme, compact = false }) {
  return (
    <header className={`hero shell ${compact ? 'hero-compact' : ''}`}>
      <div className="top-row">
        <p className="eyebrow">{profile.location} based</p>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
      {!compact ? (
        <>
          <h1>
            {profile.name}
            <span>{profile.role}</span>
          </h1>
          <p className="lede">
            10+ years designing scalable digital products with deep focus on IoT ecosystems,
            enterprise dashboards, and data-rich interaction design.
          </p>
          <div className="quick-actions">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href="tel:+6584590677">{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.website} target="_blank" rel="noreferrer">
              jawhar.me
            </a>
            <a href="/Jawhar-PP-Resume.pdf" download>
              Download Resume
            </a>
          </div>
        </>
      ) : null}
    </header>
  )
}

function HomePage({ theme, toggleTheme }) {
  return (
    <div className="page">
      <Seo
        title="Senior UX Designer Portfolio"
        description="Portfolio of Jawhar PP, Senior UX Designer in Singapore specializing in IoT platforms, enterprise dashboards, and data-driven UX."
        path="/"
      />

      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="grid-noise" />

      <SiteHeader theme={theme} toggleTheme={toggleTheme} />

      <main className="shell sections">
        <section className="card summary">
          <h2>Professional Summary</h2>
          <p>
            Senior UX Designer with <strong>10+ years of experience designing scalable digital products</strong>,
            specializing in <strong>IoT platforms and enterprise dashboards</strong>. Currently leading UX initiatives at <strong>Bridgetek Pte Ltd</strong>,
            designing complex IoT ecosystems used across smart living and industrial applications.
          </p>
          <p>
            Experienced in data-driven dashboards and interaction design, with strong collaboration across product, engineering, and stakeholders.
            Proven ability to translate complex technical systems into intuitive user experiences while reducing development rework through structured design processes.
          </p>
        </section>

        <section className="card skills">
          <h2>Skills</h2>
          <div className="skill-grid">
            {Object.entries(skills).map(([group, items]) => (
              <article key={group}>
                <h3>{group}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="card experience">
          <h2>Professional Experience</h2>
          <div className="timeline">
            {experience.map((job) => (
              <article key={`${job.role}-${job.duration}`} className="timeline-item">
                <div className="timeline-head">
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                  <span>{job.duration}</span>
                </div>

                {job.intro ? <p className="job-intro">{job.intro}</p> : null}

                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {job.projects ? (
                  <div className="project-grid">
                    {job.projects.map((project) => (
                      <Link key={project.name} className="project-card" to={`/case-studies/${project.slug}`}>
                        <h4>{project.name}</h4>
                        <p>{project.desc}</p>
                        <span>View case study</span>
                      </Link>
                    ))}
                  </div>
                ) : null}

                {job.achievements ? (
                  <div className="achievements">
                    <h4>Achievements</h4>
                    <ul>
                      {job.achievements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="bottom-grid">
          <article className="card">
            <h2>Education</h2>
            <p>Higher Secondary Education (Science)</p>
            <p>Kerala, India</p>
            <p>2006 - 2008</p>
          </article>

          <article className="card">
            <h2>Highlights</h2>
            <ul>
              <li>10+ years of experience in UX/UI design</li>
              <li>Enterprise IoT platform experience</li>
              <li>Figma design systems expertise</li>
              <li>Cross-functional collaboration with engineering teams</li>
              <li>Data-driven dashboards and automation interfaces</li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  )
}

function CaseStudyPage({ theme, toggleTheme }) {
  const { slug } = useParams()
  const study = useMemo(() => caseStudies.find((item) => item.slug === slug), [slug])

  if (!study) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="page case-page">
      <Seo
        title={`${study.name} Case Study`}
        description={study.shortDescription}
        path={`/case-studies/${study.slug}`}
      />

      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="grid-noise" />

      <SiteHeader theme={theme} toggleTheme={toggleTheme} compact />

      <main className="shell sections">
        <section className="card case-hero">
          <Link className="back-link" to="/">
            Back to portfolio
          </Link>
          <h1 className="case-title">{study.name}</h1>
          <p className="case-subtitle">{study.shortDescription}</p>
        </section>

        <section className="card case-block">
          <h2>Project Context</h2>
          <p>{study.context}</p>
        </section>

        <section className="card case-block">
          <h2>My Responsibilities</h2>
          <ul>
            {study.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="card case-block">
          <h2>Outcomes</h2>
          <ul>
            {study.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem('theme')

    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage theme={theme} toggleTheme={toggleTheme} />} />
      <Route
        path="/case-studies/:slug"
        element={<CaseStudyPage theme={theme} toggleTheme={toggleTheme} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
