// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Nikitha Matta',
  first: 'Nikitha',
  last: 'Matta',
  roles: ['Backend Developer', 'Full-Stack', 'AI / ML'],
  tagline:
    'Computer Science graduate (B.Tech, 2026) building secure Python backends, full-stack web apps and applied AI systems with RAG and LLMs.',
  email: 'mattanikitha12@gmail.com',
  phone: '+91 7989567982',
  location: 'Visakhapatnam, India',
  github: 'https://github.com/nikithamatta12',
  githubHandle: 'nikithamatta12',
  linkedin: 'https://www.linkedin.com/in/matta-nikitha-84988a376/',
  linkedinHandle: 'matta-nikitha-84988a376',
}

export const about = [
  'I’m a <b>Computer Science graduate (B.Tech, 2026)</b> from Anil Neerukonda Institute of Technology and Sciences (ANITS), Visakhapatnam.',
  'I have hands-on experience in <b>Python backend development</b>, <b>full-stack web development</b> and <b>applied AI/ML systems</b>, including Retrieval-Augmented Generation (RAG) and Large Language Models (LLMs).',
  'I’m passionate about building innovative, <b>user-centric applications</b> that solve real-world problems and make everyday tasks easier and more efficient.',
]

export const stats = [
  { value: '2', label: 'Internships' },
  { value: '4', label: 'System modules' },
  { value: '700+', label: 'Fest participants' },
  { value: '7.67', label: 'CGPA' },
]

export const experience = [
  {
    role: 'Backend Developer Intern',
    company: 'Pranaga Solutions',
    project: 'Inventory Management System (Full-Stack)',
    period: '09/2026 – Present',
    current: true,
    points: [
      'Serve as backend developer on a full-stack system with four modules: authentication, inventory, orders, and reporting.',
      'Built a secure authentication and authorization module in Python, with user login and access controls that protect system data.',
      'Integrated Google OAuth for sign-in and added OTP-based verification for secure account access.',
      'Implemented CAPTCHA validation on login forms to block automated bot attempts.',
      'Design relational PostgreSQL schemas for inventory, stock, and order data, keeping records consistent.',
      'Collaborate with the team on RESTful APIs for inventory tracking, stock updates, and order processing, using Git.',
    ],
    stack: ['Python', 'PostgreSQL', 'Google OAuth', 'OTP', 'CAPTCHA', 'REST APIs', 'Git'],
  },
  {
    role: 'Backend Development Intern',
    company: 'Pranaga Solutions',
    project: 'Company Website',
    link: 'https://www.pranagasolutions.in/',
    linkLabel: 'pranagasolutions.in',
    period: '06/2026 – 08/2026',
    points: [
      'Built the complete website backend (Pranagasolutions.in) with Python and FastAPI, serving content via REST APIs.',
      'Designed the database structure for company information and enquiry records, keeping data organized and easy to retrieve.',
      'Developed a database-backed enquiry form that validates and stores customer submissions as a reliable record of leads.',
      'Created an admin panel for content management, allowing the team to update website content without changing code.',
      'Developed responsive front-end features in React, HTML, CSS, and JavaScript, integrated with backend REST APIs.',
      'Collaborated in an agile workflow, using Git for version control and contributing to testing and debugging.',
    ],
    stack: ['Python', 'FastAPI', 'REST APIs', 'React', 'JavaScript', 'HTML', 'CSS', 'Git'],
  },
]

export const skills = [
  { category: 'Languages & Databases', items: ['Python', 'SQL', 'C', 'PostgreSQL', 'SQLite', 'MongoDB'], highlight: ['Python', 'PostgreSQL'] },
  { category: 'Web & Frameworks', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'FastAPI', 'REST APIs', 'Streamlit'], highlight: ['React', 'FastAPI'] },
  { category: 'AI & Machine Learning', items: ['LLMs', 'RAG', 'LangChain', 'Ollama', 'FAISS', 'NLP', 'Pandas'], highlight: ['LLMs', 'RAG'] },
  { category: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Postman', 'Cursor', 'Claude Code'], highlight: ['Git'] },
  { category: 'Core Concepts', items: ['Data Structures', 'Algorithms', 'Object-Oriented Design', 'Operating Systems', 'Computer Networks'], highlight: [] },
]

export const projects = [
  {
    id: 'voice',
    title: 'Voice-Controlled Drive-Thru Chatbot',
    date: 'March 2026',
    badge: 'Voice AI',
    link: 'https://github.com/nikithamatta12/drive_thru_chabot',
    points: [
      'Designed an end-to-end voice ordering assistant combining speech-to-text, natural language processing (NLP), and text-to-speech, with stateful dialogue handling for multi-step orders.',
      'Stored menu and order data in SQLite for fast local access and added barcode generation for order tracking.',
      'Deployed a responsive Streamlit interface for live demonstrations of the complete ordering flow.',
    ],
    stack: ['Python', 'Pandas', 'SQLite', 'Streamlit'],
  },
  {
    id: 'rag',
    title: 'Intelligent PDF Question-Answering System (RAG)',
    date: 'January 2025',
    badge: 'AI · RAG',
    link: 'https://github.com/nikithamatta12/Rag_implementation',
    points: [
      'Developed a PDF question-answering system using Retrieval-Augmented Generation (RAG) to answer queries from documents.',
      'Extracted and chunked PDF text with PyPDF2, embedded it with nomic-embed-text, and indexed it in FAISS for semantic search.',
      'Passed the most relevant chunks to Llama 3 via Ollama and built a Streamlit interface for natural-language questions.',
    ],
    stack: ['Python', 'LangChain', 'Ollama (Llama 3)', 'nomic-embed-text', 'FAISS', 'PyPDF2', 'Streamlit'],
  },
]

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
  place: 'Visakhapatnam, India',
  period: '10/2022 – 04/2026',
  grade: 'CGPA: 7.67 / 10',
}

export const leadership = [
  {
    icon: '🎤',
    title: 'Convener — Cursors 2K26',
    sub: 'CSE Department Technical Fest · 01/2026',
    points: [
      'Led department-level technical fest operations as the main point of contact between faculty, students, and organizers.',
      'Coordinated 10 technical events, including scheduling, venue arrangements, and volunteer task allocation.',
      'Managed a team of 20 student organizers to deliver the fest on schedule, engaging 700+ participants.',
    ],
  },
  {
    icon: '🎓',
    title: 'Class Representative — B.Tech CSE, ANITS',
    sub: '2022 – 2026',
    points: [
      'Elected to represent a class of 74 students as the main point of contact between faculty and students.',
      'Communicated academic announcements, deadlines, and exam schedules, and coordinated with faculty on students’ concerns.',
    ],
  },
]

export const certifications = [
  { icon: '🤖', name: 'Machine Learning', issuer: 'Certification' },
  { icon: '☁️', name: 'AWS Cloud Computing', issuer: 'Certification' },
  { icon: '📈', name: 'Algorithmic Trading & Data Analytics', issuer: 'Certification' },
  { icon: '🌐', name: 'Cloud Computing & Distributed Systems', issuer: 'NPTEL' },
  { icon: '📡', name: 'Internet of Things', issuer: 'NPTEL' },
  { icon: '💡', name: 'Design Thinking', issuer: 'Workshop' },
]
