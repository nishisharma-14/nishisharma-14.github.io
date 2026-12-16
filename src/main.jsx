import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight, ArrowLeft, ArrowUpRight, Binary, BrainCircuit, Braces, Check,
  ChevronDown, CircleUserRound, Code2, ExternalLink, Layers3, Mail, Menu, Sparkles,
  Wrench, X
} from 'lucide-react'
import './styles.css'

const skillGroups = [
  { title: 'Languages', icon: Code2, items: ['Python', 'JavaScript', 'C/C++'] },
  { title: 'Frontend', icon: Layers3, items: ['React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Data and AI', icon: BrainCircuit, items: ['Machine Learning', 'Data Science', 'RAG', 'Pandas', 'NumPy'] },
  { title: 'Tools and systems', icon: Wrench, items: ['Git', 'GitHub', 'Docker', 'FastAPI', 'PostgreSQL', 'Linux'] },
]
const languageIcons = { Python: Code2, JavaScript: Braces, 'C/C++': Binary }

const projects = [
  {
    slug: 'pdf-assistant-rag',
    category: 'AI and Generative AI',
    title: 'PDF Assistant RAG',
    description: 'An AI-powered PDF question-answering system that retrieves relevant document passages and generates contextual answers.',
    overview: 'PDF Assistant RAG makes lengthy documents easier to explore. Users can ask natural-language questions and receive answers grounded in relevant passages retrieved from their PDFs.',
    tech: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Sentence Transformers', 'Cross-Encoder', 'Docker', 'GitHub Actions'],
    features: [
      'Extracts and chunks PDF text to prepare it for retrieval.',
      'Creates text embeddings and stores them in ChromaDB for semantic search.',
      'Retrieves relevant passages and reranks them with a cross-encoder, selecting the five best matches.',
      'Uses LangChain to generate contextual answers based on retrieved content.',
      'Runs automated security checks with Bandit, Trivy, Snyk, and OWASP ZAP in GitHub Actions.',
    ],
    contribution: 'Worked on the RAG pipeline, document retrieval, embedding generation, reranking, API development, and automated security integration.',
    visual: 'PDF question answering',
  },
  {
    slug: 'automated-data-pipeline',
    category: 'Data Engineering',
    title: 'Automated Data Pipeline and ETL System',
    description: 'An automated ETL system that extracts paginated product data, validates and transforms records, and loads changes into PostgreSQL.',
    overview: 'This pipeline collects product records from a public REST API, prepares clean and validated data, and stores it in PostgreSQL. Incremental change detection avoids unnecessary database work.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Docker Compose', 'pytest', 'REST API'],
    features: [
      'Fetches product records from a public REST API using pagination.',
      'Cleans and validates records before loading them into PostgreSQL.',
      'Detects changes and handles new, modified, and unchanged records with insert, update, and skip operations.',
      'Provides REST endpoints for product retrieval, filtering, and manual pipeline execution.',
      'Includes error handling, Docker Compose setup, and automated pytest coverage.',
    ],
    contribution: 'Developed the ETL workflow, incremental change detection, REST APIs, database integration, containerization, and automated tests.',
    visual: 'Extract · Transform · Load',
  },
  {
    slug: 'ai-investment-planner',
    category: 'Agentic AI',
    title: 'AI Investment Planner',
    description: 'A multi-agent investment analysis application that combines company fundamentals, financial data, and current news into structured insights.',
    overview: 'Built around a three-node LangGraph.js workflow, the planner analyzes company fundamentals, financial performance, news, and market sentiment to present potential opportunities and risks.',
    tech: ['LangGraph.js', 'JavaScript', 'Groq Llama 3.3 70B', 'FMP API', 'Tavily API'],
    features: [
      'Organizes analysis in a three-node agentic workflow.',
      'Retrieves company fundamentals and financial information through the FMP API.',
      'Collects relevant company and market news with the Tavily API.',
      'Uses Groq Llama 3.3 70B to produce structured analysis and identify potential risks.',
      'Presents Invest, Watch, or Pass recommendations with confidence scores.',
      'Includes a responsive dashboard, streamed progress updates, and interactive five-year financial visualizations.',
    ],
    contribution: 'Designed the agentic workflow, integrated financial and news APIs, implemented LLM-based analysis, and developed the interactive dashboard.',
    visual: 'Agentic financial analysis',
  },
  {
    slug: 'smart-parking-system',
    category: 'Frontend Development',
    title: 'Smart Parking System',
    description: 'A responsive front-end prototype for visualizing parking availability and interacting with parking-space reservations.',
    overview: 'The application simulates parking occupancy and lets users reserve or release spaces through an interactive parking layout. It is a front-end prototype; it does not connect to physical sensors or a live backend.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Displays parking spaces in a visual layout with available, occupied, and reserved states.',
      'Lets users reserve available spaces and release reservations.',
      'Updates the interface dynamically without reloading the page.',
      'Uses responsive styling for desktop and mobile screens.',
      'Provides a starting point for future IoT sensor, API, database, and live telemetry integration.',
    ],
    contribution: 'Developed the front-end interface, parking interaction and reservation logic, and responsive occupancy visualization.',
    visual: 'Interactive parking layout',
    github: 'https://github.com/nishisharma-14/smart-parking-system',
    demo: 'https://nishisharma-14.github.io/smart-parking-system/',
  },
]

const roles = ['Software Developer', 'Frontend Developer', 'Data Scientist', 'Machine Learning Engineer', 'Backend Developer']

function projectFromHash() {
  const match = window.location.hash.match(/^#project\/(.+)$/)
  return match ? projects.find((project) => project.slug === match[1]) ?? null : null
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(projectFromHash)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onHashChange = () => setSelectedProject(projectFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (selectedProject) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const targetId = window.location.hash.slice(1)
    if (targetId) {
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView())
    }
  }, [selectedProject])

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2600)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-reveal, .project-card')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [selectedProject])

  return <>
    <header className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="brand" href="#home" aria-label="Nishi Sharma home"><img className="brand-avatar" src="/184118285.jpeg" alt="" /><span>Nishi Sharma</span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About', 'Skills', 'Projects', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
    </header>

    {selectedProject
      ? <ProjectDetail project={selectedProject} />
      : <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="status-dot" /> Software Developer</p>
            <h1>Building useful<br /><em>things with code.</em></h1>
            <p className="role-line">Interested in <span key={roles[roleIndex]}>{roles[roleIndex]}</span></p>
            <p className="hero-intro">I work across front-end engineering, data science, and machine learning to turn practical ideas into useful software.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16} /></a></div>
            <div className="hero-footnote"><span>Based in</span> Phagwara, Punjab, India <span>Available for meaningful work</span></div>
          </div>
          <div className="hero-art reveal delay-1" aria-label="Three-dimensional data pipeline illustration">
            <div className="art-grid" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="code-card hero-code-card"><div className="code-top"><span /><span /><span /><b>pipeline.py</b></div><pre>{`data = preprocess(records)\nmodel.fit(data, target)\nprediction = model.predict(x)`}</pre><div className="code-result"><Check size={13} /> model ready <strong>R² 0.90</strong></div></div>
            <div className="art-note"><Sparkles size={14} /> practical by design</div><div className="art-label">DATA <span>×</span> BUILD</div>
          </div>
        </section>

        <section id="about" className="section-wrap about section-pad scroll-reveal">
          <div className="section-kicker">About</div>
          <div className="about-grid"><div><h2>A software developer with a practical <em>point of view.</em></h2></div><div className="about-copy"><p>I'm pursuing a Bachelor of Technology in Computer Science and Engineering at Lovely Professional University, with a CGPA of 8.86.</p><p>After contributing at FounDev Studio, I'm focused on front-end engineering, data science, and machine learning. I enjoy building software that is useful, understandable, and grounded in a real problem.</p><a className="text-link" href="#projects">Explore my projects <ArrowUpRight size={16} /></a></div></div>
          <div className="stat-row"><Metric value="8.86" label="Current CGPA" /><Metric value="4" label="Featured projects" /><Metric value="3" label="Areas of interest" /></div>
        </section>

        <section id="skills" className="section-wrap section-pad skills scroll-reveal"><div className="section-kicker">Toolkit</div><div className="section-heading"><h2>Tools for turning<br /><em>ideas into systems.</em></h2><p>A focused set of languages, tools, and ways of thinking I use to learn and build.</p></div><div className="skills-grid">{skillGroups.map(({ title, icon: Icon, items }) => <div className="skill-group" key={title}><h3><Icon size={16} />{title}</h3><div>{items.map((skill) => { const SkillIcon = title === 'Languages' ? languageIcons[skill] : null; return <span className="skill-pill" key={skill}>{SkillIcon && <SkillIcon aria-hidden="true" size={14} />}<span>{skill}</span></span> })}</div></div>)}</div></section>

        <section id="projects" className="section-wrap section-pad projects scroll-reveal"><div className="section-kicker">Selected work</div><div className="project-heading"><h2>Projects with a job<br /><em>to do.</em></h2><p>Explore the ideas, implementation, and tools behind each project.</p></div><div className="project-list">{projects.map((project) => <ProjectCard project={project} key={project.slug} />)}</div></section>

        <section id="contact" className="section-wrap contact section-pad scroll-reveal"><div className="section-kicker">Contact</div><div className="contact-grid"><div><h2>Let's build something <em>meaningful.</em></h2><p>Interested in a project or collaboration? Start by exploring what I've been building.</p></div><a className="button primary contact-cta" href="#projects">See selected projects <ArrowUpRight size={16} /></a></div></section>
      </main>}

    <footer className="site-footer"><div className="section-wrap footer-inner">
      <div className="footer-identity"><a className="brand footer-brand" href="#home"><img className="brand-avatar" src="/184118285.jpeg" alt="" /><span>Nishi Sharma</span></a><p>Software Developer building useful things with code.</p></div>
      <div className="footer-nav"><h2>Explore</h2><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a></div>
      <div className="footer-contact"><h2>Connect</h2><a href="mailto:nishi200714sharma@gmail.com"><Mail size={16} /> Email</a><a href="https://www.linkedin.com/in/nishi-sharma14" target="_blank" rel="noreferrer"><CircleUserRound size={16} /> LinkedIn <ExternalLink size={13} /></a></div>
      <div className="footer-bottom"><p>© 2026 Nishi Sharma</p><a href="#home">Back to top <ChevronDown size={15} /></a></div>
    </div></footer>
  </>
}

function Metric({ value, label }) { return <div className="metric"><strong>{value}</strong><span>{label}</span></div> }

function ProjectCard({ project }) {
  return <a className="project-card" href={`#project/${project.slug}`} aria-label={`Read more about ${project.title}`}>
    <div className="project-visual"><div className="project-art"><Sparkles size={25} /><span>{project.visual}</span><small>{project.category}</small></div><span className="project-open"><ArrowUpRight size={18} /></span></div>
    <div className="project-body"><div className="project-meta"><span>{project.category}</span><span>View project <ArrowUpRight size={14} /></span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row project-tags">{project.tech.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div></div>
  </a>
}

function ProjectDetail({ project }) {
  return <main className="project-detail section-wrap">
    <a className="text-link detail-back" href="#projects"><ArrowLeft size={16} /> Back to projects</a>
    <p className="eyebrow"><span className="status-dot" /> {project.category}</p>
    <h1>{project.title}</h1>
    <p className="detail-intro">{project.description}</p>
    <div className="detail-layout">
      <div className="detail-main">
        <section><h2>Overview</h2><p>{project.overview}</p></section>
        <section><h2>Key features</h2><ul className="feature-list">{project.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul></section>
        <section><h2>My contribution</h2><p>{project.contribution}</p></section>
      </div>
      <aside className="detail-aside"><h2>Built with</h2><div className="tag-row project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>{project.slug === 'smart-parking-system' && <p className="prototype-note">Parking occupancy is simulated in the browser; this prototype does not connect to live sensors or a backend.</p>}<div className="detail-links">{project.github && <a className="button primary" href={project.github} target="_blank" rel="noreferrer">Source code <ExternalLink size={15} /></a>}{project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}</div></aside>
    </div>
  </main>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
