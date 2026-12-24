export const github = 'https://github.com/AUMANSH'
export const linkedin = 'https://www.linkedin.com/in/aumansh-vijayendra-gupta-5aa951269/'
export const email = 'aumanshgupta2004@gmail.com'
export const resume = {
  url: '/resume.pdf',
  filename: 'Aumansh_Vijayendra_Gupta_1Page_AI_ML_GenAI_Resume.pdf',
}

export const roles = [
  {
    title: 'Software & Data Engineer Intern', company: 'Dyne Tech AI Private Limited',
    dates: 'Oct 2025 – May 2026',
    detail: 'I built an internal HR system that reads unstructured PDFs with OCR, validates fields and writes them to SQL tables. Connecting document processing to email and interview scheduling cut manual effort by 75%.',
    tools: ['Python', 'OCR', 'SQL', 'spaCy'],
  },
  {
    title: 'ServiceNow Intern', company: 'ServiceNow',
    dates: 'Apr – Oct 2025',
    detail: 'During this virtual internship, I automated service ticket routing with ServiceNow Flows, connected workflows to REST APIs and verified them with the Automated Test Framework.',
    tools: ['ServiceNow Flows', 'REST APIs', 'ATF'],
  },
  {
    title: 'Engineering Intern', company: 'DRDO, Defence Electronics Application Laboratory',
    dates: 'May – Jul 2025',
    detail: 'I built a real-time computer vision pipeline on Linux and tested three architectures on the LFW dataset. The PCA, SVD and KNN combination reached 97% accuracy and 0.96 F1, compared with 81% baseline accuracy.',
    tools: ['Python', 'OpenCV', 'Linux'],
  },
  {
    title: 'PBL Data Analytics Intern', company: 'CSRBOX', dates: 'Jul – Aug 2025',
    detail: 'I completed a project-based internship in data analytics.',
    tools: ['Data analysis'],
  },
  {
    title: 'Student Research Internship Trainee', company: 'Marwadi University', dates: 'Jun 2025',
    detail: 'I completed the university’s student research internship while studying computer engineering.',
    tools: ['Academic research'],
  },
  {
    title: 'Web Developer Intern', company: 'GAOTek Inc.', dates: 'Apr – Sep 2024',
    detail: 'I deployed WooCommerce storefronts and added live product search with Ajax so shoppers could see results without reloading the page.',
    tools: ['WooCommerce', 'Ajax', 'Web development'],
  },
  {
    title: 'Cyber Security Intern', company: 'Cisco', dates: 'May – Jul 2024',
    detail: 'I documented the existing campus network and designed a hybrid network layout for students and faculty, including controls for access to cloud services.',
    tools: ['Network design', 'Cloud security'],
  },
  {
    title: 'Machine Learning & Software Engineer Intern', company: 'Afame Technologies', dates: 'Apr – May 2024',
    detail: 'I trained and deployed two prediction services using Python and SQL. Feature engineering and automated validation helped cut prediction error by 10%.',
    tools: ['Machine learning', 'Feature engineering'],
  },
  {
    title: 'AI & Cloud Intern', company: 'Edunet Foundation', dates: 'Jan – Feb 2024',
    detail: 'I used IBM watsonx Assistant to build a college admissions chatbot that answered prospective students’ questions and guided them through the application process.',
    tools: ['IBM watsonx Assistant', 'NLP', 'Conversational AI'],
  },
]

export const education = [
  { title: 'MSc in Data Science', school: 'Manipal Academy of Higher Education', dates: '2026 – Present', result: 'Online · SGPA 8.6 / 10' },
  { title: 'BTech in Computer Engineering', school: 'Marwadi University', dates: '2022 – 2026', result: 'CGPA 8.43 / 10' },
]

export const credentials = [
  ['Stanford University', 'Probability for Artificial Intelligence', 'https://pai.stanford.edu/pai1/certificate/08in6v'],
  ['Stanford University', 'Code in Place', 'https://codeinplace.stanford.edu/cip6/certificate/w6e2hi'],
  ['IBM · Coursera', 'RAG and Agentic AI', 'https://coursera.org/verify/professional-cert/QYOZK86RJY9J'],
  ['Microsoft · Coursera', 'AI & ML Engineering', 'https://coursera.org/verify/professional-cert/KE6N0RAZE8SR'],
  ['AWS · Coursera', 'Generative AI & AI Agents', 'https://coursera.org/verify/professional-cert/39QU5DYXW6GF'],
  ['Amazon · Coursera', 'Generative AI in Software Development', 'https://coursera.org/verify/MVQYVKWJFIL6'],
  ['Google · Coursera', 'Google AI Essentials', 'https://coursera.org/verify/specialization/U1ZR2LWLJCIC'],
  ['Microsoft · Coursera', 'SQL Foundations', 'https://coursera.org/verify/X2J0IY7GRJA9'],
]

export const profiles = [
  ['Google Scholar', 'https://scholar.google.com/citations?user=_vMnxc4AAAAJ&hl=en'],
  ['Stanford PAI portfolio', 'https://pai.stanford.edu/pai1/portfolio/ZsPnyyt3CRdp9An3EWIRiTTKCZd2'],
  ['LeetCode', 'https://leetcode.com/u/aumanshgupta01/'],
  ['HackerEarth', 'https://www.hackerearth.com/@aumanshgupta2004/'],
  ['HackerRank', 'https://www.hackerrank.com/profile/aumansh_gupta111'],
]

export const projects = [
  {
    id: 'aegis', name: 'AegisGraph', type: 'Data Engineering',
    summary: 'Trace a shortage across two tiers of suppliers to see which products could ship late and how much revenue is at risk.',
    stack: ['PySpark', 'Delta Lake', 'TypeScript'],
    demo: 'https://aegisgraph-eta.vercel.app/',
    repo: github + '/AegisGraph',
    question: 'Which customer orders depend on one delayed supplier?',
    approach: 'I connected material deliveries to finished goods in a Delta Lake model. A set of rules maps business terms to columns and checks which tables can be joined. Each simulation shows the queries and assumptions behind the result.',
    stages: ['Shipment data', 'Supply network', 'Delay scenario', 'Revenue exposure'],
    takeaway: 'In the workbench, simulate a disruption at supplier S301. Follow the affected materials through the network, then vary the delay. The public scenario uses a fixed snapshot and you can also analyze a shipment file in your browser.',
  },
  {
    id: 'twiggy', name: 'Twiggy Genie', type: 'Applied AI',
    summary: 'Find a meal by diet, budget and delivery time, then review a simulated order in chat.',
    stack: ['React', 'Node.js', 'MCP'],
    demo: 'https://twiggy-genie-two.vercel.app/',
    repo: github + '/twiggy-genie',
    question: 'Can a conversation stay within budget as an order changes?',
    approach: 'I connected the chat interface and MCP clients to the same menu and cart tools. They check the customer’s preferences and spending limit against 3,000 dishes from 120 restaurants across six Indian cities.',
    stages: ['Meal request', 'Menu search', 'Cart review', 'Simulated delivery'],
    takeaway: 'Ask for a vegetarian meal under ₹300 in Bengaluru, then double the quantity to test the spending limit. In a benchmark of 40 simulated tasks, the agent completed 35 successfully and violated no ordering rules.',
  },
  {
    id: 'relay', name: 'Relay', type: 'Applied AI',
    summary: 'Compare how four fraud detection agents respond to the same events with and without shared memory.',
    stack: ['Python', 'Meko', 'Agent evaluation'],
    demo: 'https://relay-contextcon.vercel.app/',
    repo: github + '/relay-contextcon',
    question: 'Does sharing context help agents raise an alert earlier?',
    approach: 'I replayed 1,800 synthetic events through four rule-based agents. One run kept their observations separate. In the other, agents shared signals through Meko so each decision could use context from earlier events.',
    stages: ['Event replay', 'Agent decisions', 'Shared memory', 'Outcome comparison'],
    takeaway: 'Compare the two timelines in the simulator. On 30 simulated takeover attempts, the shared configuration detected 24 early, compared with 6 for the isolated agents. It also raised nine additional false alerts.',
  },
  {
    id: 'seismo', name: 'SeismoTrace', type: 'Data Engineering',
    summary: 'Explore live earthquakes and track how USGS estimates change as new observations arrive.',
    stack: ['Python', 'SQLite', 'GeoJSON'],
    demo: 'https://aumansh.github.io/SeismoTrace/dist/index.html',
    repo: github + '/SeismoTrace',
    question: 'What did the earthquake catalog show ten minutes ago?',
    approach: 'The live map shows the latest USGS data. I built a separate Python collector that saves snapshots in SQLite and records when a quake happened, when the source updated it and when the collector saw it.',
    stages: ['USGS feed', 'Saved observations', 'Revision comparison', 'Interactive map'],
    takeaway: 'Select an earthquake on the globe to compare its event and update times. Import saved observations into Event Revisions to see how the same event changed across snapshots.',
  },
  {
    id: 'migration', name: 'Migration Workbench', type: 'Applied AI',
    summary: 'Check proposed database mappings, test the changes and approve a migration before moving data.',
    stack: ['Python', 'FastAPI', 'SQLite'],
    demo: 'https://agentic-data-migration-planner-and.vercel.app/',
    repo: github + '/Agentic-Data-Migration-Planner-and-Reconciliation-Workbench',
    question: 'How can a reviewer catch a bad mapping before it affects real data?',
    approach: 'I separated AI-generated mapping suggestions from the code that moves records. The reviewer can inspect proposed field matches, run a deterministic test and approve the plan before execution.',
    stages: ['Source schema', 'Mapping review', 'Dry run and approval', 'Reconciliation'],
    takeaway: 'Walk through the sample migration, compare the resulting records and roll back the changes. The public demo uses a fixed example. You can try Gemini-generated proposals locally.',
  },
  {
    id: 'atlas', name: 'Code Atlas Lab', type: 'Developer Tools',
    summary: 'Compare two Git revisions to see which Python modules depend on the code you’re changing.',
    stack: ['Python AST', 'Git', 'SQLite'],
    demo: 'https://aumansh.github.io/Code-Atlas-Lab/',
    repo: github + '/Code-Atlas-Lab',
    question: 'Which imports should a reviewer check before a release?',
    approach: 'I built a static analyzer that reads Python imports without executing the code. It caches results by Git object ID, then compares two dependency graphs in the browser.',
    stages: ['Git revision', 'Import scan', 'Cached graph', 'Dependency diff'],
    takeaway: 'Load the Pallets Click example to compare two commits across 17 modules and 60 import relationships. The second scan reused 13 of the 17 parsed modules. Static imports alone can’t tell you which paths run.',
  },
  {
    id: 'flow', name: 'FlowLens', type: 'Applied AI',
    summary: 'Review activity in local images and video while keeping the footage on your device.',
    stack: ['TensorFlow.js', 'COCO-SSD', 'React'],
    demo: 'https://aumansh.github.io/FlowLens/demo.html',
    repo: github + '/FlowLens',
    question: 'Can someone review an entrance video without uploading the footage?',
    approach: 'I built a browser-based review tool that checks frame quality, runs a person detector locally and waits for three consistent counts in moving footage before flagging activity.',
    stages: ['Local media', 'Quality checks', 'Person detection', 'Human review'],
    takeaway: 'Open a local file and set the confidence threshold. A reviewer can compare observations with an optional door log and export a session report. The tool leaves identity and access decisions to people.',
  },
  {
    id: 'policy', name: 'Policy RAG Eval Lab', type: 'Applied AI',
    summary: 'Test whether a support system cites the right policy for a customer’s plan and year.',
    stack: ['Python', 'Information retrieval', 'Evaluation'],
    demo: null,
    repo: github + '/Policy-RAG-Eval-Lab',
    question: 'When should a support system decline to answer?',
    approach: 'I wrote 20 test cases around 12 fictional policies. One search ranks every passage by keyword overlap. The other checks plan, year and topic before it ranks passages.',
    stages: ['Support query', 'Plan and year check', 'Topic match', 'Citation audit'],
    takeaway: 'On these 20 cases, the filtered search cited the right policy or correctly declined to answer 17 times, compared with 6 for keyword search. It declined all 8 unsupported questions but missed 3 answerable ones.',
  },
  {
    id: 'orders', name: 'OrderFlow', type: 'Data Engineering',
    summary: 'Keep order totals accurate when a batch arrives late, contains errors or runs twice.',
    stack: ['Python', 'SQLite', 'JSON Lines'],
    demo: null,
    repo: github + '/OrderFlow-Data-Quality-Lab',
    question: 'What happens if a checkout batch runs twice?',
    approach: 'I separated the event history from the latest order state. The loader checks each record, isolates invalid rows and stores late events without letting older values overwrite newer ones.',
    stages: ['Order events', 'Row validation', 'Event history', 'Current totals'],
    takeaway: 'The sample loads two synthetic batches and then replays the second. The snapshot stays at three orders, with two paid orders totaling $73.99. The report also shows which rows failed and why.',
  },
  {
    id: 'support', name: 'Support Desk AI', type: 'Applied AI',
    summary: 'Route support tickets, find relevant documentation and summarize the health of a customer account.',
    stack: ['Python', 'Gemini', 'Streamlit'],
    demo: 'https://aumansh-support-agent.streamlit.app/',
    repo: github + '/Technical-Support-TAM-AI-Tooling',
    question: 'How can a support team tell whether a suggested article is relevant?',
    approach: 'I built two workflows for technical support teams. One retrieves knowledge base articles and drafts a ticket response. The other summarizes account history for an account manager. A separate evaluation script checks the generated output.',
    stages: ['Incoming ticket', 'Article search', 'Response draft', 'Evaluation'],
    takeaway: 'Compare ticket triage with the account summary view. The repository includes a local evaluation script and design notes on handling weak retrieval matches and unsupported promises.',
  },
  {
    id: 'harmony', name: 'HARMONY', type: 'Applied AI',
    summary: 'Extract fields from candidate documents and coordinate interview scheduling across email and calendars.',
    stack: ['Python', 'Tesseract OCR', 'Automation'],
    demo: null,
    repo: github + '/CODE-IN-PLACE-2026',
    question: 'How can a recruiter manage interview changes without re-entering candidate details?',
    approach: 'For my Code in Place project, I used OCR to extract fields from PDF resumes into a structured CSV. The scheduling workflow checks interviewer availability and sends meeting details by email.',
    stages: ['PDF documents', 'Structured fields', 'Available times', 'Interview updates'],
    takeaway: 'The scheduling code handles a change request by checking availability again and generating a new meeting link. The repository documents the local OCR and email configuration.',
  },
  {
    id: 'mandi', name: 'Multilingual Mandi', type: 'Applied AI',
    summary: 'Explore a marketplace prototype for buyers and sellers who speak different Indian languages.',
    stack: ['FastAPI', 'PostgreSQL', 'NLP'],
    demo: null,
    repo: github + '/multilingual-mandi-platform',
    question: 'How can two vendors discuss a price across a language barrier?',
    approach: 'I designed a mobile trading workflow around multilingual product search, local price estimates and translated negotiations. The backend combines a Python API, a product database and WebSockets for live conversations.',
    stages: ['Language selection', 'Product search', 'Price estimate', 'Negotiation'],
    takeaway: 'The project documents support for ten languages. The repository covers the search architecture, price inputs and the way messages pass between participants.',
  },
] as const

export type Project = (typeof projects)[number]
