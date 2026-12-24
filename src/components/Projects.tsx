import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { github, projects, type Project } from '../profile'
import { archive, totalProjects, liveCount } from '../archive'
import './projects.css'

const collection = [...projects, ...archive]
const topics = [...new Set(collection.map(p => p.type))]
const filters = [
  ['All projects', totalProjects],
  ['Live demos', liveCount],
  ['Case studies', projects.length],
  ['More repositories', archive.length],
] as const

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="text-link"
        aria-label={'Live demo of ' + project.name}>Live demo <ArrowUpRight size={16}/></a>}
      <a href={project.repo} target="_blank" rel="noreferrer" className="text-link"
        aria-label={'Source code for ' + project.name}><FaGithub size={17}/> Source code</a>
    </div>
  )
}

function CaseStudy({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog ref={dialog} className="case" aria-labelledby="case-title" onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div className="case-inner">
        <button type="button" className="theme" onClick={close} aria-label="Close case study"><X size={19}/></button>
        <p className="category">{project.type}</p>
        <h2 id="case-title">{project.name}</h2>
        <h3>{project.question}</h3>
        <p>{project.approach}</p>
        <ol>{project.stages.map(stage => <li key={stage}>{stage}</li>)}</ol>
        <h3>{project.demo ? 'What to try' : 'What to look for'}</h3>
        <p>{project.takeaway}</p>
        <ProjectLinks project={project}/>
      </div>
    </dialog>
  )
}

function fromHash() {
  return projects.find(p => '#' + p.id === window.location.hash)
}

export default function Projects({ featured }: { featured: boolean }) {
  const [filter, setFilter] = useState('All projects')
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('')
  const [study, setStudy] = useState(fromHash)
  function matches(p: (typeof collection)[number]) {
    if (topic && p.type !== topic) return false
    const terms = [p.name, p.type, p.summary, ...p.stack, p.repo.split('/').pop()].join(' ').toLowerCase()
    return query.toLowerCase().trim().split(/\s+/).every(word => terms.includes(word))
  }
  const visible = featured ? projects.slice(0, 6) : projects.filter(p =>
    filter !== 'More repositories' && (filter !== 'Live demos' || p.demo) && matches(p))
  const entries = featured || filter === 'Case studies' || filter === 'Live demos' ? [] : archive.filter(matches)
  const count = visible.length + entries.length
  function reset() {
    setTopic('')
    setQuery('')
    setFilter('All projects')
  }

  useEffect(() => {
    const onHash = () => setStudy(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function showCase(project: Project) {
    history.pushState({ caseId: project.id }, '', '#' + project.id)
    setStudy(project)
  }

  function closeCase() {
    if (history.state?.caseId === study?.id) {
      history.back()
    } else {
      history.replaceState(null, '', featured ? '#projects' : location.pathname)
      setStudy(undefined)
      document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })
    }
  }

  return (
    <section className="wrap section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        {featured ? <>
          <h2 id="projects-title">Selected projects<span>.</span></h2>
          <a className="text-link" href="/projects">All {totalProjects} projects <ArrowUpRight size={18}/></a>
        </> : <h1 id="projects-title">Projects<span>.</span></h1>}
      </div>
      {!featured && <>
        <div className="search-bar" role="search">
          <label className="search-input"><Search size={20}/>
            <input type="search" value={query} placeholder="Search by project, tool or topic" aria-label="Search projects"
              onChange={event => setQuery(event.target.value)}/>
          </label>
          <select aria-label="Project topic" value={topic} onChange={event => setTopic(event.target.value)}>
            <option value="">All topics</option>
            {topics.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(([label, total]) => <button type="button" key={label} aria-pressed={filter === label}
            onClick={() => setFilter(label)}>{label} <span>{total}</span></button>)}
        </div>
        <div className="result-summary">
          <span role="status">{count} {count === 1 ? 'project' : 'projects'} {count === totalProjects ? 'in the collection' : 'found'}</span>
          {Boolean(query || topic || filter !== 'All projects') &&
            <button className="text-link" type="button" onClick={reset}>Clear filters <X size={16}/></button>}
        </div>
        {count === 0 && <p className="empty">Try a broader term or clear the filters to see every project.</p>}
      </>}
      <div className="project-grid">
        {visible.map(p => <article className="project" key={p.id}>
          <button type="button" className="open-case" onClick={() => showCase(p)} aria-haspopup="dialog" aria-label={'View case study for ' + p.name}>
            <span className={'cover ' + p.id} aria-hidden="true">
              <span className="category">{p.type}</span>
              <span className="case-arrow"><ArrowUpRight size={21}/></span>
            </span>
            <span className="project-name">{p.name}</span>
          </button>
          <p>{p.summary}</p>
          <ul className="tags" aria-label="Technologies">{p.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
          <div className="card-actions">
            <button type="button" className="text-link" aria-haspopup="dialog" onClick={() => showCase(p)}>Case study <ArrowUpRight size={16}/></button>
            <ProjectLinks project={p}/>
          </div>
        </article>)}
      </div>
      {entries.length > 0 && <div className="archive">
        <h2>More repositories<span>.</span></h2>
        {entries.map(p => <a key={p.repo} href={p.repo} target="_blank" rel="noreferrer" className="repo-row">
          <span className="category">{p.type}</span>
          <div><h3>{p.name}</h3><p>{p.summary}</p>
            <ul className="tags">{p.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>
          <span className="text-link"><FaGithub/> GitHub <ArrowUpRight size={18}/></span>
        </a>)}
      </div>}
      <div className="project-more">
        {featured
          ? <a className="pill solid" href="/projects">Explore all {totalProjects} projects <ArrowUpRight size={18}/></a>
          : <a className="text-link" href={github + '?tab=repositories'} target="_blank" rel="noreferrer">Browse my GitHub <ArrowUpRight size={18}/></a>}
      </div>
      {study && <CaseStudy project={study} close={closeCase}/>}
    </section>
  )
}
