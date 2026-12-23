import { useEffect, useRef, useState } from 'react'
import FunHero from './FunHero'
import CardFan from './CardFan'

const EMAIL = 'Dabhadevaishnavi44@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/vaishnavi-dabhade-650478188/'
const OLD_PORTFOLIO = 'https://modern-flows-617852.framer.app/'
const INSTAGRAM = 'https://www.instagram.com/daily_design13/'
const RESUME = '/VaishnaviUxResume.pdf'

const PROJECTS = [
  {
    id: 'axipays',
    category: 'Fintech',
    tag: 'Fintech · Web / Dashboard',
    year: '2025 — 2026',
    title: 'Axipays',
    subtitle: 'Making B2B payments feel less like paperwork',
    description:
      'A dashboard redesign focused on clarity — so people could find what mattered, faster.',
    outcome: 'Clearer dashboard hierarchy for faster scanning',
    cover: 'dashboard',
    link: 'https://www.axipays.com/',
    linkLabel: 'Visit Axipays',
    role: 'UI/UX Designer',
    timeline: '2025 – 2026',
    tools: ['Figma', 'FigJam', 'Design System'],
    overview:
      'Axipays handles B2B payments and reporting. The dashboard had the data, but not the clarity — users were spending too much time figuring out where to look.',
    problem:
      'Dense tables, competing actions, and weak hierarchy made everyday payment and reporting tasks slower than they should be.',
    approach: [
      'Mapped the core payment and reporting journeys to spot where people hesitated.',
      'Rebuilt the information hierarchy so key numbers and actions came first.',
      'Designed reusable patterns for tables, statuses, and summaries.',
      'Delivered high-fidelity screens and a scalable component set in Figma.',
    ],
    outcomes: [
      'Clearer dashboard hierarchy for faster scanning.',
      'Simpler payment and reporting workflows.',
      'A design system foundation the team can keep building on.',
    ],
  },
  {
    id: 'moneyeu',
    category: 'Fintech',
    tag: 'Fintech · Web / Dashboard',
    year: '2025 — 2026',
    title: 'MoneyEU',
    subtitle: 'Less friction in every payment step',
    description:
      'A fintech web experience where key payment and reporting journeys were simplified end to end.',
    outcome: 'Simplified high-value payment and reporting flows',
    cover: 'payments',
    link: 'https://www.figma.com/proto/9L1dKszpbqcE3T6aqUOZea/Money-EU?node-id=0-1&t=IvcEgxU1vhI8d6Gm-1',
    linkLabel: 'View Figma prototype',
    role: 'UI/UX Designer',
    timeline: '2025 – 2026',
    tools: ['Figma', 'Prototyping', 'UX Flows'],
    overview:
      'MoneyEU is a fintech web/dashboard product. The goal was to make essential payment and reporting tasks feel simple, reliable, and easy to trust.',
    problem:
      'Critical journeys had avoidable friction. Users needed clearer guidance and better-organized screens to finish tasks confidently.',
    approach: [
      'Audited existing journeys to find confusion and unnecessary steps.',
      'Redesigned flows to reduce friction in payment and reporting tasks.',
      'Created wireframes, prototypes, and high-fidelity UI in Figma.',
      'Applied a consistent visual system for trust and readability.',
    ],
    outcomes: [
      'Simplified high-value payment and reporting workflows.',
      'Reduced friction in key product actions.',
      'A polished prototype for stakeholder and developer alignment.',
    ],
  },
  {
    id: 'logyxps',
    category: 'SaaS',
    tag: 'SaaS · Dashboard',
    year: '2023 — 2025',
    title: 'LogyXpress',
    subtitle: 'Operational screens for people who don’t have time to guess',
    description:
      'A logistics dashboard shaped around daily workflows, status clarity, and less visual noise.',
    outcome: 'Easier-to-scan operational workflows',
    cover: 'operations',
    link: 'https://app.logyxps.com/dashboard',
    linkLabel: 'View LogyXpress',
    role: 'UI/UX Designer',
    timeline: '2023 – 2025',
    tools: ['Figma', 'Dashboard UX', 'Wireframing'],
    overview:
      'LogyXpress supports logistics operations. The product needed an interface that helped teams understand status and move through routine tasks without friction.',
    problem:
      'Key actions were buried inside dense screens. Operators needed to scan, decide, and act — quickly.',
    approach: [
      'Mapped frequent operational tasks and the information needed for each.',
      'Simplified layouts with clearer grouping, spacing, and status cues.',
      'Moved from wireframes to high-fidelity UI with consistent components.',
      'Balanced data density with readability for daily use.',
    ],
    outcomes: [
      'Easier-to-scan operational workflows.',
      'Less visual clutter through a clearer layout system.',
      'Developer-friendly UI specs for smoother handoff.',
    ],
  },
  {
    id: 'cricketgyan',
    category: 'Mobile',
    tag: 'Mobile App · Sports',
    year: '2023 — 2025',
    title: 'Cricket Gyan',
    subtitle: 'A cricket app that keeps the energy, not the clutter',
    description:
      'Mobile screens designed for fans who want insights quick — without digging through noise.',
    outcome: 'Better content discoverability on mobile',
    cover: 'mobile',
    link: 'https://play.google.com/store/apps/details?id=com.cricketgyan.agency86',
    linkLabel: 'View on Play Store',
    role: 'UI/UX Designer',
    timeline: '2023 – 2025',
    tools: ['Figma', 'Mobile UI', 'Prototyping'],
    overview:
      'Cricket Gyan is a mobile product for cricket fans. The challenge was balancing an energetic feel with content that’s easy to scan on a small screen.',
    problem:
      'Sports apps get noisy fast. The interface needed to feel exciting, but still help fans find what they came for.',
    approach: [
      'Structured screens around real fan tasks — browse, learn, and act quickly.',
      'Used bold content blocks and clear hierarchy for scannability.',
      'Designed mobile-first components and interaction patterns.',
      'Worked closely with developers to keep the UI practical to ship.',
    ],
    outcomes: [
      'A cleaner, more engaging mobile experience for cricket fans.',
      'Better content discoverability through structured layouts.',
      'Production-ready screens aligned with dev constraints.',
    ],
  },
  {
    id: 'firesetgo',
    category: 'Mobile',
    tag: 'Mobile App · Product',
    year: '2023 — 2025',
    title: 'FireSetGo',
    subtitle: 'A simple first step into the product',
    description:
      'An approachable mobile experience designed to help new users get started with confidence.',
    outcome: 'Clearer core actions through simplified flows',
    cover: 'onboarding',
    link: 'https://play.google.com/store/apps/details?id=com.FireSetGo&hl=en_IN',
    linkLabel: 'View on Play Store',
    role: 'UI/UX Designer',
    timeline: '2023 – 2025',
    tools: ['Figma', 'Mobile UX', 'Interaction Design'],
    overview:
      'FireSetGo needed a mobile experience that felt straightforward from the first tap. The focus was on reducing friction and making the product easy to understand.',
    problem:
      'New users needed a clear path from onboarding to core actions without confusion or extra steps.',
    approach: [
      'Designed end-to-end flows with extra care for the first-time experience.',
      'Used wireframes and prototypes to test structure before visual polish.',
      'Leaned on familiar mobile patterns to keep interactions intuitive.',
      'Delivered high-fidelity UI ready for implementation.',
    ],
    outcomes: [
      'A clean, friendly mobile interface.',
      'Clearer core actions through simplified flows.',
      'A consistent UI foundation for future growth.',
    ],
  },
]

const CAPABILITIES = [
  {
    num: '01',
    title: 'Research & flows',
    desc: 'Understanding the person behind the screen before pushing pixels — user flows, JTBD, and usability checks.',
    tags: ['User flows', 'Usability testing', 'JTBD'],
  },
  {
    num: '02',
    title: 'UI & design systems',
    desc: 'Clean interfaces, clear hierarchy, and components that stay consistent as the product grows.',
    tags: ['Web & mobile', 'Design systems', 'Visual design'],
  },
  {
    num: '03',
    title: 'Prototyping & motion',
    desc: 'Turning static screens into testable interactions so teams can feel the product before shipping it.',
    tags: ['Figma prototypes', 'Micro-interactions', 'Handoff'],
  },
  {
    num: '04',
    title: 'AI product design',
    desc: 'Making AI features feel useful and human — not confusing or gimmicky.',
    tags: ['AI workflows', 'Conversational UX', 'Prompt UX'],
  },
]

const EXPERIENCE = [
  {
    period: 'Jul 2025 — Apr 2026',
    role: 'UI/UX Designer',
    company: 'Limbo Software Solution Pvt. Ltd.',
    location: 'Indore, MP',
    points: [
      'Designed web and mobile experiences for fintech products.',
      'Created user flows, wireframes, prototypes, and high-fidelity UI.',
      'Worked closely with product managers, developers, and stakeholders.',
      'Built and maintained scalable design systems in Figma.',
    ],
  },
  {
    period: 'May 2023 — Jun 2025',
    role: 'UI/UX Designer',
    company: 'Techraven',
    location: 'Bangalore',
    points: [
      'Designed user-centric web and mobile apps for multiple client projects.',
      'Owned wireframes, flows, prototypes, and high-fidelity UI end to end.',
      'Collaborated with clients, developers, and project managers.',
      'Shaped product interfaces with a strong focus on usability.',
    ],
  },
  {
    period: 'Oct 2021 — Mar 2023',
    role: 'UI/UX Designer / Intern',
    company: 'Goanny Technology',
    location: 'Pune',
    points: [
      'Designed end-to-end experiences for web and mobile products.',
      'Created user flows, wireframes, prototypes, and UI in Figma.',
      'Worked with founders, developers, and product teams to shape features.',
      'Grew from intern to designer by owning real product work.',
    ],
  },
]

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'What I do' },
  { id: 'experience', label: 'Experience' },
]

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
function IconExternal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}
function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}
function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.5 8.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM5 10h3v9H5v-9Zm5 0h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V19h-3v-4.13c0-.98-.02-2.25-1.37-2.25-1.38 0-1.59 1.07-1.59 2.18V19h-3v-9Z" />
    </svg>
  )
}
function IconCopy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  )
}
function IconClose() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

/* Abstract UI covers — no photography, deterministic, zero external image dependency */
function ProjectCover({ kind }) {
  return (
    <div className={`cover cover-${kind}`} aria-hidden="true">
      <div className="cover-frame">
        {kind === 'mobile' || kind === 'onboarding' ? (
          <div className="cover-phone">
            <div className="cover-phone-bar" />
            {kind === 'mobile' ? (
              <>
                <div className="cover-phone-hero" />
                <div className="cover-phone-row"><span /><span /></div>
                <div className="cover-phone-line" />
                <div className="cover-phone-line short" />
                <div className="cover-phone-cards"><i /><i /></div>
              </>
            ) : (
              <>
                <div className="cover-phone-dots"><i /><i /><i /></div>
                <div className="cover-phone-title" />
                <div className="cover-phone-line" />
                <div className="cover-phone-line short" />
                <div className="cover-phone-cta" />
              </>
            )}
          </div>
        ) : (
          <div className="cover-dash">
            <div className="cover-dash-top">
              <span className="cover-dash-brand" />
              <span className="cover-dash-nav"><i /><i /><i /></span>
            </div>
            <div className="cover-dash-title" />
            <div className="cover-dash-stats"><i /><i /><i /></div>
            <div className="cover-dash-body">
              <div className="cover-dash-chart">
                <span style={{ height: '42%' }} /><span style={{ height: '68%' }} />
                <span style={{ height: '54%' }} /><span style={{ height: '86%' }} />
                <span style={{ height: '64%' }} /><span style={{ height: '92%' }} />
              </div>
              <div className="cover-dash-table">
                <span /><span /><span /><span />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = node.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
    )
    items.forEach((it) => io.observe(it))
    return () => io.disconnect()
  }, [])
  return ref
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [filter, setFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const [copied, setCopied] = useState(false)
  const pageRef = useReveal()
  const closeBtnRef = useRef(null)
  const lastFocusedRef = useRef(null)
  const modalRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean)
      let current = ''
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= 140) current = s.id
      }
      setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!activeProject) return
    lastFocusedRef.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      lastFocusedRef.current?.focus?.()
    }
  }, [activeProject])

  const go = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const filters = ['All', 'Fintech', 'SaaS', 'Mobile']
  const visibleProjects = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <div ref={pageRef} className="site">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); go('top') }}>
            <span className="brand-mark" aria-hidden="true">V</span>
            <span className="brand-text">
              <strong>Vaishnavi Dabhade</strong>
              <small>UI/UX Designer</small>
            </span>
          </a>

          <nav className={`nav-menu ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? 'active' : ''}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    onClick={(e) => { e.preventDefault(); go(item.id) }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-small btn-primary nav-mobile-cta" href={`mailto:${EMAIL}`}>
              Let’s talk <IconArrow />
            </a>
          </nav>

          <div className="nav-actions">
            <a className="btn btn-small btn-outline" href={RESUME} target="_blank" rel="noreferrer">
              Resume <IconExternal />
            </a>
            <a className="btn btn-small btn-primary" href={`mailto:${EMAIL}`}>Let’s talk</a>
          </div>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <main id="main">
        <div id="top">
          <FunHero onNavigate={go} />
          <CardFan onNavigate={go} />
        </div>

        <section className="section section-tint" id="work">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="section-label">Selected work</p>
                <h2>Problems, unpacked and designed.</h2>
              </div>
              <p className="section-desc">
                Real projects across fintech, SaaS, and mobile — each shaped around the
                tasks people actually need to get done. Open any project for the full story.
              </p>
            </div>

            <div className="filters" role="group" aria-label="Filter projects by category">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`filter-btn ${filter === f ? 'active' : ''}`}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="project-grid">
              {visibleProjects.map((p, i) => (
                <article className="project-card reveal" key={p.id} style={{ transitionDelay: `${(i % 2) * 0.05}s` }}>
                  <button type="button" className="project-trigger" onClick={() => setActiveProject(p)} aria-label={`Read case study: ${p.title}`}>
                    <div className="project-media">
                      <ProjectCover kind={p.cover} />
                      <span className="project-open">Read case study <IconArrow /></span>
                    </div>
                    <div className="project-body">
                      <div className="project-meta">
                        <span>{p.tag}</span>
                        <span>{p.year}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <p className="project-subtitle">{p.subtitle}</p>
                      <p className="project-description">{p.description}</p>
                      <div className="project-outcome">
                        <span className="outcome-label">Outcome</span>
                        <span>{p.outcome}</span>
                      </div>
                    </div>
                  </button>
                  <a className="project-live" href={p.link} target="_blank" rel="noreferrer">
                    {p.linkLabel} <IconExternal />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <div className="reveal">
              <p className="section-label">About</p>
              <h2 className="section-title">Curious mind, careful hands.</h2>
              <p className="body-lead">
                I’m a UI/UX designer who enjoys the moment a messy problem finally
                <em> clicks</em> into something simple.
              </p>
              <p className="body-text">
                Over the last 4+ years, I’ve worked across fintech, SaaS, and consumer apps —
                from rough wireframes to polished, developer-ready interfaces. I like bringing
                structure to ambiguity and leaving things cleaner than I found them.
              </p>
              <p className="body-text">
                Right now I’m at <strong>Limbo Software Solution</strong>, designing fintech
                experiences and building design systems in Figma. Before that, I shipped products
                with teams at Techraven and Goanny Technology.
              </p>
              <div className="pill-row">
                {['Fintech', 'Dashboards', 'Mobile apps', 'Design systems', 'AI UX'].map((t) => (
                  <span className="pill" key={t}>{t}</span>
                ))}
              </div>
            </div>

            <aside className="facts-card reveal" aria-label="Quick facts">
              <h3 className="facts-heading">At a glance</h3>
              <dl className="facts-list">
                <div><dt>Based in</dt><dd>Gurugram, India</dd></div>
                <div><dt>Role</dt><dd>UI/UX Designer</dd></div>
                <div><dt>Experience</dt><dd>4+ years</dd></div>
                <div><dt>Currently</dt><dd>Limbo Software Solution</dd></div>
                <div>
                  <dt>Education</dt>
                  <dd>B.Tech — E&amp;TC, Dr. Babasaheb Ambedkar Technological University (2017–2021)</dd>
                </div>
                <div><dt>Tools</dt><dd>Figma, FigJam, Framer</dd></div>
              </dl>
              <div className="facts-links">
                <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconLinkedIn /></a>
                <a href={`mailto:${EMAIL}`} aria-label="Email"><IconMail /></a>
                <a href={OLD_PORTFOLIO} target="_blank" rel="noreferrer" aria-label="Previous portfolio"><IconExternal /></a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section section-tint" id="capabilities">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="section-label">What I do</p>
                <h2>From rough idea to real product.</h2>
              </div>
              <p className="section-desc">
                A practical, end-to-end approach — grounded in user needs, built to be
                straightforward for engineering teams to ship.
              </p>
            </div>
            <div className="cap-grid">
              {CAPABILITIES.map((c) => (
                <article className="cap-card reveal" key={c.title}>
                  <span className="cap-num">{c.num}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="pill-row">
                    {c.tags.map((t) => <span className="pill pill-sm" key={t}>{t}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container exp-layout">
            <div className="exp-intro reveal">
              <p className="section-label">Experience</p>
              <h2 className="section-title">Learning by building.</h2>
              <p className="body-text">
                4+ years of turning product ideas into interfaces people can actually use —
                alongside founders, PMs, and developers.
              </p>
              <a className="btn btn-outline" href={RESUME} target="_blank" rel="noreferrer">
                Download resume <IconExternal />
              </a>
            </div>

            <ol className="timeline">
              {EXPERIENCE.map((e) => (
                <li className="timeline-item reveal" key={e.company}>
                  <div className="timeline-meta">
                    <span>{e.period}</span>
                    <span>{e.location}</span>
                  </div>
                  <h3>{e.role}</h3>
                  <p className="timeline-company">{e.company}</p>
                  <ul className="timeline-points">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-inner reveal">
            <p className="section-label">Get in touch</p>
            <h2>Got an idea?<br /><em>Let’s make it feel right.</em></h2>
            <p className="contact-lead">
              I’m open to new opportunities, freelance projects, and good product conversations.
              If you’re building something and need a designer who cares about the details — say hi.
            </p>
            <div className="contact-actions">
              <a className="btn btn-light" href={`mailto:${EMAIL}`}>
                Say hello <IconMail />
              </a>
              <button type="button" className="btn btn-outline-light" onClick={copyEmail}>
                <IconCopy /> {copied ? 'Email copied' : 'Copy email'}
              </button>
              <a className="btn btn-outline-light" href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn <IconExternal />
              </a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span aria-hidden="true">/</span>
              <a href="tel:+919503892099">+91-9503892099</a>
              <span aria-hidden="true">/</span>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer">@daily_design13</a>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-brand"><span className="brand-mark small" aria-hidden="true">V</span> Vaishnavi Dabhade</p>
          <p className="footer-copy">Designed &amp; built with care · 2026</p>
          <div className="footer-links">
            <a href="#work" onClick={(e) => { e.preventDefault(); go('work') }}>Work</a>
            <a href={RESUME} target="_blank" rel="noreferrer">Resume</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
        </div>
      </footer>

      {activeProject && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={(e) => { if (e.target === e.currentTarget) setActiveProject(null) }}
        >
          <div className="modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-top">
              <span className="modal-top-title">
                <span className="modal-dot" aria-hidden="true" />
                {activeProject.title} · Case study
              </span>
              <button type="button" className="modal-close" ref={closeBtnRef} onClick={() => setActiveProject(null)} aria-label="Close case study">
                <IconClose />
              </button>
            </div>
            <div className="modal-scroll">
              <div className="modal-hero"><ProjectCover kind={activeProject.cover} /></div>
              <div className="modal-content">
                <p className="section-label">{activeProject.tag}</p>
                <h2 id="modal-title">{activeProject.title}</h2>
                <p className="modal-sub">{activeProject.subtitle}</p>

                <div className="modal-meta">
                  <div><span>Role</span><p>{activeProject.role}</p></div>
                  <div><span>Timeline</span><p>{activeProject.timeline}</p></div>
                  <div><span>Tools</span><p>{activeProject.tools.join(', ')}</p></div>
                </div>

                <div className="modal-block">
                  <h3>Overview</h3>
                  <p>{activeProject.overview}</p>
                </div>
                <div className="modal-block">
                  <h3>The challenge</h3>
                  <p>{activeProject.problem}</p>
                </div>
                <div className="modal-block">
                  <h3>What I did</h3>
                  <ul>
                    {activeProject.approach.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </div>
                <div className="modal-block">
                  <h3>Outcome</h3>
                  <ul>
                    {activeProject.outcomes.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                </div>

                <div className="modal-footer">
                  <a className="btn btn-primary" href={activeProject.link} target="_blank" rel="noreferrer">
                    {activeProject.linkLabel} <IconExternal />
                  </a>
                  <button type="button" className="btn btn-outline" onClick={() => setActiveProject(null)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
