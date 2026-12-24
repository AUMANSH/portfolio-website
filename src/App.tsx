import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, MapPin,
  Menu, Moon, Plus, Sun, X,
} from 'lucide-react'
import { FaAws, FaDocker, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiFastapi, SiPython, SiPytorch, SiTensorflow } from 'react-icons/si'
import { credentials, education, email, github, linkedin, profiles, resume, roles } from './profile'
import { totalProjects } from './archive'
import { About, ProfileLinks, Research } from './components/Background'
import Portrait from './components/Portrait'
import Projects from './components/Projects'
import './portfolio.css'

const sections = ['Home', 'Projects', 'About', 'Experience', 'Research', 'Education', 'Contact']
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const home = path === '/'
const page = home ? 'Home' : sections.find(name => '/' + name.toLowerCase() === path)

function Header() {
  const [active, setActive] = useState(page)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  function switchTheme() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setDark(!dark)
    try { localStorage.setItem('theme', next) } catch { /* Storage is optional. */ }
  }

  useEffect(() => {
    if (!home) return
    const areas = sections.map(name => document.getElementById(name.toLowerCase()))
    const update = () => {
      const last = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const index = areas.findLastIndex(area => area && area.getBoundingClientRect().top <= 130)
      setActive(last ? 'Contact' : sections[Math.max(0, index)])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const target = (name: string) => {
    if (name === 'Home') return home ? '#home' : '/'
    if (home && name === 'Contact') return '#contact'
    return '/' + name.toLowerCase()
  }
  return (
    <header className="header" onKeyDown={e => {
      if (open && e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <nav className="wrap nav" aria-label="Primary">
        <a className="brand" href={target('Home')} aria-label="Aumansh Gupta, home" onClick={() => setOpen(false)}>AG<span>.</span></a>
        <div className="nav-actions">
          <button type="button" className="theme" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={switchTheme}>
            {dark ? <Sun size={20} /> : <Moon size={19} />}
          </button>
          <a href={target('Contact')} className="pill solid talk" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={18}/></a>
          <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
            {open ? <X/> : <Menu/>}
          </button>
        </div>
        <div id="nav-links" className={'nav-links' + (open ? ' open' : '')}>
          {sections.slice(0, -1).map(name =>
            <a key={name} href={target(name)} aria-current={active === name ? (home ? 'location' : 'page') : undefined}
              onClick={() => setOpen(false)}>{name}</a>
          )}
        </div>
      </nav>
    </header>
  )
}

function Socials() {
  return <div className="socials">
    <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a>
    <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>
    <a href={'mailto:' + email} aria-label="Email Aumansh"><Mail strokeWidth={2.1}/></a>
  </div>
}

function Hero() {
  return (
    <section id="home" aria-labelledby="name">
      <div className="wrap hero">
        <div className="intro">
          <p className="kicker">Hey, I’m</p>
          <h1 id="name">Aumansh<br/>Gupta<span>.</span></h1>
          <p className="role">Applied AI &amp; Machine Learning</p>
          <p className="bio">I build AI agents, computer vision tools and data pipelines that help people check automated decisions.</p>
          <div className="hero-actions">
            <a className="pill solid" href="/projects">View {totalProjects} projects <ArrowUpRight size={18}/></a>
            <a className="pill outline" href={resume.url} download={resume.filename} aria-label="Download resume (PDF)">Resume <Download size={17}/></a>
          </div>
          <div className="meta">
            <Socials/>
            <span className="location"><MapPin size={16}/> Bengaluru, India</span>
          </div>
        </div>
        <Portrait/>
      </div>
      <div className="tools">
        <ul className="wrap" aria-label="Tools I use">
          <li><SiPython/>Python</li>
          <li><SiPytorch/>PyTorch</li>
          <li><SiTensorflow/>TensorFlow</li>
          <li><SiFastapi/>FastAPI</li>
          <li><FaDocker/>Docker</li>
          <li><FaAws aria-label="AWS"/></li>
        </ul>
      </div>
    </section>
  )
}

function Experience() {
  const Title = home ? 'h2' : 'h1'
  return (
    <section className="wrap section" id="experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <Title id="experience-title">Experience<span>.</span></Title>
        {home && <a className="text-link" href="/experience">All {roles.length} internships <ArrowUpRight size={18}/></a>}
      </div>
      <div className="timeline">
        {roles.slice(0, home ? 3 : roles.length).map((role, i) => (
          <details name="roles" key={role.company} open={!i}>
            <summary>
              <span className="dates">{role.dates}</span>
              <span className="job-title">{role.title}<span>{role.company}</span></span>
              <span className="expand"><Plus size={20}/></span>
            </summary>
            <div className="job-detail">
              <p>{role.detail}</p>
              <ul className="tags">{role.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

function Education() {
  const Title = home ? 'h2' : 'h1'
  return (
    <section className="wrap section" id="education" aria-labelledby="education-title">
      <div className="section-heading">
        <Title id="education-title">Education<span>.</span></Title>
        {home && <a className="text-link" href="/education">All {credentials.length} credentials <ArrowUpRight size={18}/></a>}
      </div>
      <div className="academics">
        <div>
          {education.map(d => <article key={d.school}>
            <p className="dates">{d.dates}</p><h3>{d.title}</h3><p>{d.school}</p>
            <p>{d.result}</p>
          </article>)}
          <a className="text-link" href={profiles[1][1]} target="_blank" rel="noreferrer">Stanford Probability for AI portfolio <ArrowUpRight size={17}/></a>
        </div>
        <div>
          <h3>Courses &amp; credentials</h3>
          {credentials.slice(0, home ? 4 : credentials.length).map(([issuer, title, url]) => <a className="certificate" key={url} href={url} target="_blank" rel="noreferrer">
            <span>{title}<small>{issuer}</small></span><ArrowUpRight size={20}/>
          </a>)}
        </div>
      </div>
      <ProfileLinks/>
    </section>
  )
}

function Contact() {
  const Title = page === 'Contact' ? 'h1' : 'h2'
  const [result, setResult] = useState('')
  useEffect(() => {
    if (!result) return
    const timer = window.setTimeout(() => setResult(''), 2600)
    return () => clearTimeout(timer)
  }, [result])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setResult('Email copied')
    } catch {
      setResult('Select the address to copy it')
    }
  }
  return <section id="contact" aria-labelledby="contact-title">
    <div className="wrap contact-inner">
      <Title id="contact-title">Let’s talk<span>.</span></Title>
      <p>Have an AI or data engineering project in mind? Get in touch.</p>
      <div className="email">
        <a href={'mailto:' + email}>{email}<ArrowUpRight/></a>
        <button type="button" aria-label="Copy email address" onClick={copyEmail}>
          {result === 'Email copied' ? <Check size={17}/> : <Copy size={17}/>}
        </button>
        <span role="status">{result}</span>
      </div>
    </div>
  </section>
}

function App() {
  useEffect(() => {
    document.title = home ? 'Aumansh Gupta | Applied AI & Machine Learning' : (page ?? 'Page not found') + ' | Aumansh Gupta'
    if (home && ['#certifications', '#background'].includes(window.location.hash)) {
      window.location.replace('/education')
      return
    }
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}>
      {home && <Hero/>}
      {(home || page === 'Projects') && <Projects featured={home}/>}
      {(home || page === 'About') && <About home={home}/>}
      {(home || page === 'Experience') && <Experience/>}
      {(home || page === 'Research') && <Research home={home}/>}
      {(home || page === 'Education') && <Education/>}
      {!page && <section className="section wrap"><h1>Page not found</h1><a className="text-link" href="/">Back to home <ArrowUpRight size={18}/></a></section>}
      <Contact/>
    </main>
    <footer>
      <div className="wrap foot">
        <p>© {new Date().getFullYear()} Aumansh Vijayendra Gupta</p>
        <Socials/>
        <a className="text-link" href="#main">Back to top <ArrowUp size={16}/></a>
      </div>
    </footer>
  </>
}

export default App
