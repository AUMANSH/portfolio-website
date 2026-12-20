export const roles = [
  { title:'Statistical Data Engineer Intern', company:'Dyne Tech AI Private Limited', dates:'Oct 2025 – May 2026', detail:'Built a document-to-table workflow using Python, OCR and SQL. Worked on semantic matching and REST integrations for document processing.', tools:'Python · OCR · SQL · spaCy · REST APIs' },
  { title:'ServiceNow Intern', company:'ServiceNow', dates:'Apr – Oct 2025', detail:'Worked with software and data teams on a virtual internship involving AI workflows and REST integrations. Tested workflows with ServiceNow’s Automated Test Framework.', tools:'ServiceNow ATF · REST APIs · Workflow testing' },
  { title:'PBL Data Analytics Intern', company:'CSRBOX', dates:'Jul – Aug 2025', detail:'Completed a project-based data analytics internship.', tools:'Data analytics · Project-based learning' },
  { title:'Engineering Intern', company:'DRDO, Ministry of Defence, Government of India', dates:'May – Jul 2025', detail:'Built and evaluated a computer vision pipeline in Python and OpenCV on Linux.', tools:'Python · OpenCV · Linux' },
  { title:'Student Research Internship Trainee', company:'Marwadi University', dates:'Jun 2025', detail:'Completed the university’s student research internship.', tools:'Academic research' },
  { title:'Machine Learning Engineer Intern', company:'Afame Technologies', dates:'Apr – May 2024', detail:'Completed a remote internship in machine learning engineering.', tools:'Machine learning' },
] as const

export const education = [
  { title:'MSc, Data Science', school:'Manipal Academy of Higher Education', dates:'2026 – Present' },
  { title:'BTech, Computer Engineering', school:'Marwadi University', dates:'2022 – 2026' },
] as const

export const caseStudies = {
  migration:{ tint:'#b9ebad', stages:['Source schema','Proposed mapping','Dry run & approval','Reconciliation'], note:'The review step separates a proposed mapping from a migration that is approved to run. The public demo is sample-based; it does not expose live Gemini generation.' },
  seismo:{ tint:'#acdced', stages:['USGS catalog','Event snapshots','Revision comparison','Visual explorer'], note:'Use Live Earthquakes for the latest catalog and Event Revisions to inspect how values change across captured snapshots.' },
  atlas:{ tint:'#f2d5a0', stages:['Git commits','Python import scan','Cached snapshots','Dependency diff'], note:'The public walkthrough compares two real Pallets Click commits. Static imports show code relationships, not proof of what executes at runtime.' },
  flow:{ tint:'#dbc4f6', stages:['Local media','Person detection','Door-log context','Human review'], note:'Detection and review run in-browser. Correlation with a door log is context for review, not identity or authorization.' },
} as const
