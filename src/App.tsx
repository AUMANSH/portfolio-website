import { useState } from 'react'
import './portfolio.css'

const github = 'https://github.com/AUMANSH'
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

function App() {
  const [filter, setFilter] = useState('All projects')
  const filtered = projects.filter(p => filter === 'All projects' || p.type === filter)
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <nav className="wrap navigation" aria-label="Primary">
          <a className="wordmark" href="#home">AG<span>.</span></a>
          <div className="nav-links"><a href="#projects">Work</a><a href="#background">Background</a><a href="#contact">Contact</a></div>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero wrap" aria-labelledby="name">
          <div className="hero-copy">
            <p className="eyebrow"><span className="marker" /> Applied AI &amp; Machine Learning</p>
            <h1 id="name">Aumansh<br />Vijayendra Gupta<span>.</span></h1>
            <p className="intro">I build AI tools and data pipelines with Python and SQL, with a focus on making automated decisions easy to test, review and undo.</p>
            <div className="actions"><a className="button primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></a><a className="button secondary" href={github}>GitHub <span aria-hidden="true">↗</span></a></div>
          </div>
          <figure className="profile">
            <img alt="Portrait of Aumansh Vijayendra Gupta" src="/profile.jpg" width="480" height="540" fetchPriority="high" />
            <figcaption><span className="marker" /> Bengaluru, India</figcaption>
          </figure>
        </section>

        <section id="projects" className="wrap section" aria-labelledby="projects-title">
          <p className="eyebrow">01 / Portfolio</p>
          <h2 id="projects-title">Selected work</h2>
          <p className="section-intro">Try the live demos or read the source to see how each project works.</p>
          <div className="filters" role="group" aria-label="Filter projects">
            {['All projects', 'Applied AI', 'Data Engineering', 'Developer Tools'].map(label =>
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
            )}
          </div>
          <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} shown</p>
          <div className="project-grid">
            {filtered.map(p => <article className={'project ' + p.tone} key={p.id}>
              <Illustration id={p.id} />
              <div className="project-copy">
                <p className="project-type">{p.type}</p>
                <h3>{p.name}</h3>
                <p className="summary">{p.summary}</p>
                <p className="evidence">{p.evidence}</p>
                <ul className="stack" aria-label="Technologies">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
                <div className="project-links"><a href={p.demo} aria-label={'Live demo: ' + p.name}>Live demo <span aria-hidden="true">↗</span></a><a href={p.repo} aria-label={'Source code: ' + p.name}>Source code <span aria-hidden="true">↗</span></a></div>
              </div>
            </article>)}
          </div>
        </section>

        <section id="background" className="wrap section background" aria-labelledby="background-title">
          <div>
            <p className="eyebrow">02 / Background</p>
            <h2 id="background-title">Tools &amp; training</h2>
            <p className="section-intro">My work spans agent workflows, data validation and applied machine learning.</p>
            <ul className="stack about-stack" aria-label="Core tools">
              {['Python', 'SQL', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Git'].map(s => <li key={s}>{s}</li>)}
            </ul>
            <a className="inline-link" href={linkedin}>Experience and education on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <div className="credentials">
            <h3>Selected course credentials</h3>
            <p>Professional certificates and non-degree coursework.</p>
            <ul>{credentials.map(([issuer, title, url]) => <li key={title}>
              <a href={url}><span><small>{issuer}</small><strong>{title}</strong></span><span aria-hidden="true">↗</span></a>
            </li>)}</ul>
            <a className="inline-link" href="https://pai.stanford.edu/pai1/portfolio/ZsPnyyt3CRdp9An3EWIRiTTKCZd2">Probability for AI course portfolio <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer id="contact" className="wrap footer">
        <section aria-labelledby="contact-title">
          <p className="eyebrow">03 / Contact</p>
          <h2 id="contact-title">Get in touch</h2>
          <p className="section-intro">Reach me on LinkedIn about applied AI, ML engineering or data roles.</p>
          <div className="actions"><a className="button primary" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a><a className="button secondary" href={github}>GitHub <span aria-hidden="true">↗</span></a></div>
        </section>
        <p className="footer-name">Aumansh Vijayendra Gupta</p>
      </footer>
    </div>
  )
}

export default App
