import { lazy, Suspense, useEffect, useState } from 'react'
import './portfolio.css'
import { caseStudies, education, roles } from './profile'

const ProjectScene = lazy(() => import('./ProjectScene'))

const github = 'https://github.com/AUMANSH'
const leetcode = 'https://leetcode.com/u/aumanshgupta01/'
const hackerrank = 'https://www.hackerrank.com/profile/aumansh_gupta111'
const hackerearth = 'https://www.hackerearth.com/@aumanshgupta2004/'
const scholar = 'https://scholar.google.com/citations?user=_vMnxc4AAAAJ&hl=en'
const email = 'aumanshgupta2004@gmail.com'
const linkedin = 'https://www.linkedin.com/in/aumansh-vijayendra-gupta-5aa951269/'
const projects = [
  { id: 'migration', name: 'Migration Workbench', type: 'Applied AI', tone: 'mint',
    summary: 'Review a proposed database migration before it touches real data.',
    evidence: 'The public demo shows mapping review, a deterministic dry run, human approval, reconciliation and rollback.',
    stack: ['Python', 'FastAPI', 'SQLite'],
    demo: 'https://agentic-data-migration-planner-and.vercel.app/',
    repo: github + '/Agentic-Data-Migration-Planner-and-Reconciliation-Workbench' },
  { id: 'seismo', name: 'SeismoTrace', type: 'Data Engineering', tone: 'sky',
    summary: 'Explore recent earthquakes and see how event estimates change over time.',
    evidence: 'The live catalog uses USGS data. A 3D globe, revision explorer and local data analysis offer different ways to inspect it.',
    stack: ['React', 'USGS', 'Python'],
    demo: 'https://aumansh.github.io/SeismoTrace/dist/index.html',
    repo: github + '/SeismoTrace' },
  { id: 'atlas', name: 'Code Atlas Lab', type: 'Developer Tools', tone: 'gold',
    summary: 'Trace code dependencies before changing a module.',
    evidence: 'Compare two real commits from Pallets Click or open your own Graphify export locally in the browser.',
    stack: ['Python AST', 'Git', 'SQLite'],
    demo: 'https://aumansh.github.io/Code-Atlas-Lab/',
    repo: github + '/Code-Atlas-Lab' },
  { id: 'flow', name: 'FlowLens', type: 'Applied AI', tone: 'lilac',
    summary: 'Review activity in an area without uploading camera footage.',
    evidence: 'Browser-based person detection, optional door-log context and a human review queue. It does not identify people or infer authorization.',
    stack: ['React', 'TensorFlow.js', 'COCO-SSD'],
    demo: 'https://aumansh.github.io/FlowLens/demo.html',
    repo: github + '/FlowLens' },
] as const

const credentials = [
  ['Stanford University', 'Probability for Artificial Intelligence', 'https://pai.stanford.edu/pai1/certificate/08in6v'],
  ['Stanford University', 'Code in Place', 'https://codeinplace.stanford.edu/cip6/certificate/w6e2hi'],
  ['IBM · Coursera', 'RAG and Agentic AI', 'https://coursera.org/verify/professional-cert/QYOZK86RJY9J'],
  ['Microsoft · Coursera', 'AI & ML Engineering', 'https://coursera.org/verify/professional-cert/KE6N0RAZE8SR'],
] as const

type ProjectId = (typeof projects)[number]['id']
function Illustration({ id }: { id: ProjectId }) {
  return <svg className="project-art" viewBox="0 0 360 104" aria-hidden="true" fill="none">
    <g stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      {id === 'migration' && <>
        <path d="M12 24h77v56H12zM134 24h88v56h-88zM267 24h78v56h-78zM89 52h45m88 0h45M120 47l6 5-6 5m133-10 6 5-6 5"/>
        <path d="M25 42h48m-48 10h33m-33 10h39M282 43h35m-35 10h48m-48 10h24M165 51l9 10 19-19"/>
      </>}
      {id === 'seismo' && <>
        <path d="M19 53h322M42 23h276M42 83h276M64 16v72m58-72v72m58-72v72m58-72v72m58-72v72" opacity=".28"/>
        <path d="M19 53h50l13 7 11-14 13 7h27l10-15 13 32 11-42 10 49 15-23 10 5 12-9 10 3h32l9-8 9 16 12-8h55" strokeWidth="2"/>
      </>}
      {id === 'atlas' && <>
        <path d="M38 51l73-22 69 45 64-53 72 31-58 32-14-63m-64 53 78 10M111 29l26 49-99-27" opacity=".65"/>
        {[[38,51],[111,29],[137,78],[180,74],[244,21],[258,84],[316,52]].map(([x,y]) => <circle key={x} cx={x} cy={y} r={x===180?8:5} fill="var(--panel)"/>)}
      </>}
      {id === 'flow' && <>
        <path d="M27 37V18h23m260 0h23v19m0 30v19h-23m-260 0H27V67M76 65h57v12H76zM151 52h57v25h-57zM226 36h57v41h-57z" opacity=".65"/>
        <path d="M54 86h252M76 58h57m18-14h57m18-16h57"/>
      </>}
    </g>
  </svg>
}

const pages = [
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/experience', 'Experience'],
  ['/education', 'Education'],
  ['/contact', 'Contact'],
] as const

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  useEffect(() => {
    const legacy: Record<string, string> = { '#projects': '/projects', '#contact': '/contact', '#certifications': '/education', '#background': '/education' }
    const target = path === '/' ? legacy[window.location.hash] : undefined
    if (target) window.location.replace(target)
  }, [path])
  const page = pages.find(([url]) => url === path)?.[1]
  useEffect(() => {
    document.title = page === 'Home' ? 'Aumansh Gupta | Applied AI & Data Engineering' : (page ?? 'Page not found') + ' | Aumansh Gupta'
  }, [page])
  const [filter, setFilter] = useState('All projects')
  const [study, setStudy] = useState<ProjectId | null>(() => projects.find(p => '#' + p.id === window.location.hash)?.id ?? null)
  const selected = projects.find(p => p.id === study)
  const changeFilter = (label: string) => {
    setFilter(label)
    if (label !== 'All projects' && selected?.type !== label) setStudy(null)
  }
  const filtered = projects.filter(p => filter === 'All projects' || p.type === filter)
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <nav className="wrap navigation" aria-label="Primary">
          <a className="wordmark" href="/" aria-label="Aumansh Gupta, home">AG<span>.</span></a>
          <div className="nav-links">{pages.map(([url, label]) => <a key={url} href={url} aria-current={path === url ? 'page' : undefined}>{label}</a>)}</div>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        {page === 'Home' && <>
        <section id="home" className="hero wrap" aria-labelledby="name">
          <div className="hero-copy">
            <p className="eyebrow"><span className="marker" /> Applied AI &amp; Machine Learning</p>
            <h1 id="name">Aumansh<br />Vijayendra Gupta<span>.</span></h1>
            <p className="intro">I build AI tools and data pipelines with Python and SQL, with a focus on making automated decisions easy to test, review and undo.</p>
            <div className="actions"><a className="button primary" href="/projects">Explore projects <span aria-hidden="true">↓</span></a><a className="button secondary" href={github}>GitHub <span aria-hidden="true">↗</span></a></div>
          </div>
          <figure className="profile">
            <img alt="Portrait of Aumansh Vijayendra Gupta" src="/profile.jpg" width="480" height="540" fetchPriority="high" />
            <figcaption><span className="marker" /> Bengaluru, India</figcaption>
          </figure>
        </section>
        <section className="wrap scene-feature" aria-labelledby="map-title">
          <div>
            <p className="eyebrow">Portfolio map</p>
            <h2 id="map-title">Explore the work</h2>
            <p className="section-intro">Pick a project to see the problem, workflow and live demo.</p>
            <ul className="map-links">{projects.map(p => <li key={p.id}><a href={'/projects#' + p.id} style={{ color: caseStudies[p.id].tint }}>{p.name} <span aria-hidden="true">↗</span></a></li>)}</ul>
          </div>
          <Suspense fallback={<div className="scene-frame" aria-hidden="true" />}><ProjectScene variant="map" /></Suspense>
        </section></>}
 
        {page === 'Projects' && <section id="projects" className="wrap section" aria-labelledby="projects-title">
          <p className="eyebrow">01 / Portfolio</p>
          <h1 className="page-title" id="projects-title">Selected projects</h1>
          <p className="section-intro">Try the live demos or read the source to see how each project works.</p>
          <div className="filters" role="group" aria-label="Filter projects">
            {['All projects', 'Applied AI', 'Data Engineering', 'Developer Tools'].map(label =>
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => changeFilter(label)}>{label}</button>
            )}
          </div>
          <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} shown</p>
          <div className="project-grid">
            {filtered.map(p => <article className={'project ' + p.tone + (study === p.id ? ' chosen' : '')} key={p.id} id={p.id}>
              <Illustration id={p.id} />
              <div className="project-copy">
                <p className="project-type">{p.type}</p>
                <h3>{p.name}</h3>
                <p className="summary">{p.summary}</p>
                <p className="evidence">{p.evidence}</p>
                <ul className="stack" aria-label="Technologies">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
                <div className="project-links"><button className="case-button" type="button" aria-expanded={study === p.id} aria-controls={study === p.id ? 'case-' + p.id : undefined} onClick={() => setStudy(study === p.id ? null : p.id)}>{study === p.id ? 'Hide case study' : 'View case study'}</button><a href={p.demo} aria-label={'Live demo: ' + p.name}>Live demo <span aria-hidden="true">↗</span></a><a href={p.repo} aria-label={'Source code: ' + p.name}>Source code <span aria-hidden="true">↗</span></a></div>
                {study === p.id && <div className="case-study" id={'case-' + p.id}>
                  <h4>How it works</h4>
                  <ol>{caseStudies[p.id].stages.map(stage => <li key={stage}>{stage}</li>)}</ol>
                  <p>{caseStudies[p.id].note}</p>
                  <Suspense fallback={<div className="scene-frame" aria-hidden="true" />}>
                    <ProjectScene variant="workflow" tint={caseStudies[p.id].tint} />
                  </Suspense>
                </div>}
              </div>
            </article>)}
          </div>
        </section>}

        {page === 'Experience' && <section className="wrap section" aria-labelledby="experience-title">
          <p className="eyebrow">Professional background</p>
          <h1 id="experience-title" className="page-title">Experience</h1>
          <p className="section-intro">Selected work in data engineering, automation, analytics and machine learning.</p>
          <div className="timeline">{roles.map(role => <article key={role.company} className="timeline-card">
            <p className="eyebrow">{role.dates}</p><h2>{role.title}</h2><p className="timeline-org">{role.company}</p>
            <p>{role.detail}</p><p className="timeline-tools">{role.tools}</p>
          </article>)}</div>
        </section>}

        {page === 'Education' && <section className="wrap section" aria-labelledby="education-title">
          <p className="eyebrow">Academic background</p>
          <h1 id="education-title" className="page-title">Education</h1>
          <div className="background">
            <div>
              <h2>Degree programs</h2>
              <div className="timeline">{education.map(degree => <article className="timeline-card" key={degree.school}>
                <p className="eyebrow">{degree.dates}</p><h3>{degree.title}</h3><p className="timeline-org">{degree.school}</p>
              </article>)}</div>
              <h2 className="skills-heading">Core tools</h2>
              <ul className="stack about-stack" aria-label="Core tools">
                {['Python', 'SQL', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Git'].map(s => <li key={s}>{s}</li>)}
              </ul>
              <h2 className="skills-heading">Research</h2>
              <a className="inline-link" href={scholar}>Publications on Google Scholar <span aria-hidden="true">↗</span></a>
              <h2 className="skills-heading">Coding practice</h2>
              <ul className="practice-links">
                <li><a className="inline-link" href={leetcode}>LeetCode <span aria-hidden="true">↗</span></a><p>Algorithm and SQL practice, including Top SQL 50 and Introduction to Pandas badges.</p></li>
                <li><a className="inline-link" href={hackerearth}>HackerEarth <span aria-hidden="true">↗</span></a><p>Coding practice and challenge profile.</p></li>
                <li><a className="inline-link" href={hackerrank}>HackerRank <span aria-hidden="true">↗</span></a><p>Programming problem-solving and skills practice.</p></li>
              </ul>
            </div>
            <div className="credentials">
              <h2>Courses &amp; credentials</h2>
              <p>Non-degree coursework and professional certificates.</p>
              <ul>{credentials.map(([issuer, title, url]) => <li key={title}>
                <a href={url}><span><small>{issuer}</small><strong>{title}</strong></span><span aria-hidden="true">↗</span></a>
              </li>)}</ul>
              <a className="inline-link" href="https://pai.stanford.edu/pai1/portfolio/ZsPnyyt3CRdp9An3EWIRiTTKCZd2">Probability for AI course portfolio <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>}

        {page === 'Contact' && <section id="contact" className="wrap section" aria-labelledby="contact-title">
          <p className="eyebrow">03 / Contact</p>
          <h1 className="page-title" id="contact-title">Get in touch</h1>
          <p className="section-intro">Get in touch about applied AI, ML engineering or data roles.</p>
          <a className="inline-link contact-email" href={'mailto:' + email}>{email}</a>
          <div className="actions"><a className="button primary" href={'mailto:' + email}>Send an email <span aria-hidden="true">↗</span></a><a className="button secondary" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a><a className="button secondary" href={github}>GitHub <span aria-hidden="true">↗</span></a></div>
        </section>}
        {!page && <section className="wrap section"><h1 className="page-title">Page not found</h1><a className="inline-link" href="/">Back to the homepage</a></section>}
      </main>

      <footer className="wrap footer">
        <p className="footer-name">Aumansh Vijayendra Gupta</p>
        <div><a href={linkedin}>LinkedIn</a><a href={github}>GitHub</a></div>
      </footer>
    </div>
  )
}

export default App
