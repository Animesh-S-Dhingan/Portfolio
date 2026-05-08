// ─── Portfolio Data ─────────────────────────────────────────────────────────
// Edit this file to update all portfolio content

export const personal = {
  name:      'Animesh S. Dhingan',
  title:     'Backend Developer',
  subtitle:  'AI Enthusiast',
  tagline:   'Building scalable backend systems with Python, Django, and AI-driven solutions.',
  email:     'animeshdhingan@gmail.com',
  phone:     '+91 7838304722',
  location:  'Ghaziabad, India',
  github:    'https://github.com/Animesh-S-Dhingan',
  linkedin:  'https://www.linkedin.com/in/animesh-dhingan-7aa796227/',
  resumeUrl: '/resume.pdf',  // place resume.pdf in /public
}

export const about = {
  bio: [
    "I'm a Backend Developer with hands-on experience building production-grade RESTful APIs using Django REST Framework. I'm passionate about clean architecture, performance optimization, and writing code that actually scales.",
    "At Opstree Solutions, I've worked end-to-end — from designing MySQL models and writing API logic to containerizing services with Docker and automating deployments via CI/CD pipelines on Linux environments.",
    "On the AI front, I've explored the LangChain and LangGraph ecosystems to build context-aware systems, and developed a RAG pipeline for intelligent resume parsing and job recommendation.",
  ],
  highlights: [
    { icon: '⚡', label: 'Fast APIs',         value: 'Django REST Framework' },
    { icon: '🐳', label: 'Containerized',      value: 'Docker & k8s' },
    { icon: '🤖', label: 'AI-Powered',         value: 'LangChain & RAG' },
    { icon: '🛠️', label: 'CI/CD',              value: 'Git & Pipelines' },
  ],
}

export const skills = [
  {
    category: 'Languages & Frameworks',
    color:     'teal',
    items: [
      { name: 'Python',     level: 100, icon: '🐍' },
      { name: 'Django',     level: 100, icon: '🎸' },
      { name: 'FastAPI',    level: 75, icon: '⚡' },
      { name: 'LangChain',  level: 70, icon: '🔗' },
      { name: 'LangGraph',  level: 70, icon: '🕸️' },
    ],
  },
  {
    category: 'DevOps & Tools',
    color:     'violet',
    items: [
      { name: 'Docker',     level: 100, icon: '🐳' },
      { name: 'Linux',      level: 100, icon: '🐧' },
      { name: 'Git',        level: 100, icon: '🌿' },
      { name: 'GitHub',     level: 100, icon: '🐙' },
      { name: 'Bitbucket',  level: 100, icon: '🪣' },
      { name: 'Jira',       level: 100, icon: '🎯' },
      { name: 'Kubernetes', level: 50, icon: '☸️' },
    ],
  },
  {
    category: 'Database & Testing',
    color:     'amber',
    items: [
      { name: 'MySQL',      level: 100, icon: '🗄️' },
      { name: 'Postman',    level: 100, icon: '📮' },
    ],
  },
  {
    category: 'AI & RAG',
    color:     'teal',
    items: [
      { name: 'GenAI',      level: 70, icon: '🤖' },
      { name: 'RAG Systems',level: 80, icon: '🧠' },
    ],
  },
]

export const experience = [
  {
    company:   'Opstree Solutions',
    role:      'Backend Developer',
    type:      'Intern → Full-time',
    duration:  'Aug 2024 – Present',
    location:  'Noida, India',
    current:   true,
    color:     'teal',
    responsibilities: [
      'Built and maintained RESTful APIs using Django REST Framework for production CRM systems',
      'Optimized MySQL database models, improving query performance by reducing N+1 issues',
      'Containerized services with Docker and deployed on Linux-based cloud environments',
      'Automated workflows and resource management in Kubernetes (k8s) clusters',
      'Maintained Git-based version control with Bitbucket; tracked sprints via Jira',
      'Validated APIs end-to-end using Postman; integrated CI/CD pipelines for automated deployments',
    ],
    techStack: ['Python', 'Django', 'DRF', 'MySQL', 'Docker', 'Linux', 'k8s', 'Git', 'CI/CD'],
  },
]

export const projects = [
  {
    id:          1,
    title:       'RAG System for Resume Analysis',
    description: 'An end-to-end Retrieval-Augmented Generation pipeline that intelligently parses resumes and surfaces relevant job opportunities using semantic context awareness.',
    longDesc:    'Built using LangChain\'s document loader and vector store abstractions, this system converts unstructured PDF resumes into embeddings, stores them in a vector database, and at query time retrieves the most contextually relevant job descriptions — powered by a generative model for human-readable recommendations.',
    techStack:   ['Python', 'LangChain', 'GenAI', 'Vector DB', 'PDF Parser'],
    features: [
      'Multi-format resume parsing (PDF, DOCX)',
      'Semantic embedding & similarity search',
      'Context-aware job recommendations',
      'AI-generated candidate insights',
    ],
    color:   'teal',
    status:  'Completed',
    github:  'https://github.com/Animesh-S-Dhingan',
    demo:    null,
  },
  {
    id:          2,
    title:       'Django REST Microservices',
    description: 'Modular REST API backend built with Django REST Framework, containerized with Docker, and deployed with CI/CD automation.',
    longDesc:    'Production-grade API server following domain-driven design principles. Includes JWT auth, rate limiting, Celery task queue integration, and comprehensive Postman test suites.',
    techStack:   ['Django', 'DRF', 'Docker', 'MySQL', 'Celery', 'Postman'],
    features: [
      'JWT authentication & authorization',
      'Docker-compose multi-container setup',
      'Automated CI/CD deployment pipeline',
      'Postman collection with 50+ test cases',
    ],
    color:   'violet',
    status:  'In Progress',
    github:  'https://github.com/Animesh-S-Dhingan',
    demo:    null,
  },
]

export const education = [
  {
    degree:      'B.Tech in Electronics and Communication Engineering',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University',
    college:     'GNIOT, Greater Noida',
    duration:    '2020 – 2024',
    icon:        '🎓',
    highlights: [
      'Focus on digital systems, signal processing, and embedded programming',
      'Transitioned to software development and backend engineering',
      'Final-year project involving IoT and Python-based automation',
    ],
  },
]

export const certifications = [
  { title: 'Introduction to Python',             issuer: 'Coding Ninjas',      color: 'amber',  year: '2022' },
  { title: 'Core Python Essentials',             issuer: '360° Upskill',       color: 'amber',  year: '2022' },
  { title: 'Data Analysis using Python',         issuer: '360° Upskill',       color: 'amber',  year: '2023' },
  { title: 'Foundation: Intro to LangChain',     issuer: 'LangChain Academy',  color: 'teal',   year: '2025' },
  { title: 'Foundation: Intro to LangGraph',     issuer: 'LangChain Academy',  color: 'teal',   year: '2025' },
  { title: 'Quickstart: LangChain Essentials',   issuer: 'LangChain Academy',  color: 'teal',   year: '2025' },
  { title: 'Quickstart: LangGraph Essentials',   issuer: 'LangChain Academy',  color: 'teal',   year: '2025' },
]
