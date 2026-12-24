import { ArrowUpRight, Download, GitPullRequest } from 'lucide-react'
import { SiGooglescholar, SiHackerearth, SiHackerrank, SiLeetcode } from 'react-icons/si'
import { liveCount, totalProjects } from '../archive'
import { credentials, github, profiles, resume, roles } from '../profile'

const publications = [
  {
    title: 'Quantum-Powered Diagnostics: Speed and Accuracy in Disease Detection',
    book: 'Artificial Intelligence in Cybersecurity',
    date: 'October 2026', pages: '102–122',
    authors: 'Aumansh Vijayendra Gupta, Aditi Kohli, Deepak Kumar Verma, Om Prakash Suthar, Chetankumar Chudasama',
    doi: '10.1201/9781003683292-6',
  },
  {
    title: 'FLIP: A hybrid BFV-CKKS encryption framework for scalable and secure federated learning',
    book: 'Emerging Technologies in AI, Computation, Communication, and Cybersecurity',
    date: 'November 2025', pages: '513–519',
    authors: 'Aumansh Vijayendra Gupta, Deepak Kumar Verma, Vipin Kr. Kushwahac, Shiva Gupta, Nitin Mohan',
    doi: '10.1201/9781003739791-90',
  },
]

const contributions = [
  ['OpenBB', 'Documented how to preserve market and pool identifiers when extending funding snapshots.', 'openbq-org/OpenBB/pull/7915'],
  ['GEPA', 'Clarified the separate acceptance check for merge proposals in the optimizer documentation.', 'gepa-ai/gepa/pull/626'],
  ['LLM Zoomcamp', 'Clarified when orchestration exercises retrieve information from the web automatically.', 'DataTalksClub/llm-zoomcamp/pull/200'],
  ['MCP for Blender', 'Proposed an update to find add-ons when Blender is installed through the Microsoft Store.', 'ahujasid/mcp-for-blender/pull/481'],
  ['ProbeOwl', 'Added a PostgreSQL installation option and explained how to handle missing drivers.', 'saadzarook/probeowl/pull/224'],
  ['Docling Pipelines', 'Proposed a check that skips a binary vector field when its dimension is missing from the Milvus schema.', 'docling-project/docling-pipelines/pull/845'],
  ['infomeasure', 'Proposed block resampling and circular shifts for time-series analysis so samples retain local relationships between observations.', 'cbueth/infomeasure/pull/59'],
]

const profileIcons = { 'Google Scholar': SiGooglescholar, LeetCode: SiLeetcode, HackerRank: SiHackerrank, HackerEarth: SiHackerearth }

export function ProfileLinks() {
  return <nav className="online-profiles" aria-label="Research and coding profiles">
    {profiles.map(([name, url]) => {
      if (!(name in profileIcons)) return null
      const Icon = profileIcons[name as keyof typeof profileIcons]
      return <a key={url} href={url} target="_blank" rel="noreferrer">
        <Icon size={22}/>{name}<ArrowUpRight size={16}/>
      </a>
    })}
  </nav>
}

const skills = [
  ['AI & machine learning', 'Computer vision', 'Retrieval evaluation', 'NLP', 'PyTorch', 'TensorFlow', 'Scikit-learn'],
  ['Data engineering', 'Python', 'SQL', 'PySpark', 'Delta Lake', 'SQLite', 'Pandas'],
  ['Applications & infrastructure', 'FastAPI', 'React', 'TypeScript', 'Git', 'Linux', 'Docker', 'AWS'],
]

export function About({ home }: { home: boolean }) {
  const Title = home ? 'h2' : 'h1'
  return <section className="wrap section" id="about" aria-labelledby="about-title">
    <div className="section-heading">
      <Title id="about-title">About me<span>.</span></Title>
      {home && <a className="text-link" href="/about">Skills &amp; background <ArrowUpRight size={18}/></a>}
    </div>
    <div className="about">
      <div className="about-copy">
        <p>I’m Aumansh Vijayendra Gupta, an engineer based in Bengaluru. I’m studying data science at Manipal Academy of Higher Education after completing my computer engineering degree at Marwadi University.</p>
        <p>At Dyne Tech AI, I turned scanned documents into SQL records. A single misread field could affect the next step in a workflow. That’s why I build tools that let people trace a decision back to its inputs.</p>
        {!home && <p>In <a href="/projects#migration">Migration Workbench</a>, a reviewer can test a mapping before running it. In <a href="/projects#relay">Relay</a>, you can replay a decision and see which signals changed the outcome.</p>}
      </div>
      <div className="facts">
        <a href="/projects"><strong>{totalProjects}</strong><span>Projects<br/><small>{liveCount} live demos</small></span><ArrowUpRight/></a>
        <a href="/experience"><strong>{roles.length}</strong><span>Internships<br/><small>Industry and research</small></span><ArrowUpRight/></a>
        <a href="/research"><strong>{publications.length}</strong><span>Book chapters<br/><small>Published by CRC Press</small></span><ArrowUpRight/></a>
      </div>
    </div>
    {!home && <>
      <div className="section-heading subheading"><h2>Technical skills<span>.</span></h2></div>
      <div className="skills">
        {skills.map(([group, ...tools]) => <div key={group}><h3>{group}</h3><ul className="tags">
          {tools.map(t => <li key={t}>{t}</li>)}
        </ul></div>)}
      </div>
      <div className="profile-links">
        <a className="text-link" href="/education">Degrees &amp; {credentials.length} credentials <ArrowUpRight size={18}/></a>
        <a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={18}/></a>
        <a className="text-link" href={resume.url} download={resume.filename}>Download resume (PDF) <Download size={18}/></a>
      </div>
      <ProfileLinks/>
    </>}
  </section>
}

export function Research({ home }: { home: boolean }) {
  const Title = home ? 'h2' : 'h1'
  return <section className="wrap section" id="research" aria-labelledby="research-title">
    <div className="section-heading">
      <Title id="research-title">Research<span>.</span></Title>
      {home ? <a className="text-link" href="/research">Research &amp; open source <ArrowUpRight size={18}/></a>
        : <a className="text-link" href={profiles[0][1]} target="_blank" rel="noreferrer">Google Scholar <ArrowUpRight size={18}/></a>}
    </div>
    <div className="publications">
      {publications.map(p => <article key={p.doi}>
        <p className="dates">{p.date} · CRC Press</p>
        <h3>{p.title}</h3>
        <p><em>{p.book}</em>, pp. {p.pages}</p>
        {!home && <p className="authors">{p.authors}</p>}
        <a className="text-link" href={'https://doi.org/' + p.doi} target="_blank" rel="noreferrer">View chapter <ArrowUpRight size={17}/></a>
      </article>)}
    </div>
    {!home && <>
      <div className="section-heading subheading"><h2>Open source<span>.</span></h2></div>
      {contributions.map(([name, detail, path]) => <a key={path} href={'https://github.com/' + path} className="contribution" target="_blank" rel="noreferrer">
        <GitPullRequest size={23}/><div><h3>{name}</h3><p>{detail}</p></div>
        <span className="text-link">View proposal <ArrowUpRight size={17}/></span>
      </a>)}
      <div className="section-heading subheading"><h2>Experiments<span>.</span></h2></div>
      <div className="experiments">
        <article><h3>Inference-time scaling</h3>
          <p>For Stanford’s Probability for AI course, I built a calculator that estimates how many independent attempts are needed to reach a target chance of success.</p>
          <a href={profiles[1][1] + '/inference-time'} className="text-link" target="_blank" rel="noreferrer">Try the calculator <ArrowUpRight size={16}/></a>
        </article>
        <article><h3>Evaluating policy retrieval</h3>
          <p>On 20 hand-written examples, checking a customer’s plan, policy year and topic increased correct citations or refusals from 6 to 17. Three answerable questions still failed.</p>
          <a href="/projects#policy" className="text-link">Read the case study <ArrowUpRight size={16}/></a>
        </article>
      </div>
    </>}
  </section>
}
