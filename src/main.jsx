import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Check, ChevronDown,
  CircleUserRound, Code2, ExternalLink, GraduationCap, Mail, Menu, Phone,
  Sparkles, X
} from 'lucide-react'
import './styles.css'

const skills = {
  Languages: ['C/C++', 'Python', 'JavaScript', 'React'],
  Web: ['React', 'Tailwind CSS'],
  'Developer tools': ['Git', 'GitHub', 'Visual Studio', 'Vercel'],
  Concepts: ['Data Structures & Algorithms (DSA)'],
  'Operating systems': ['Windows', 'Linux'],
  Software: ['MS Word', 'MS Excel', 'Copilot'],
  'Soft skills': ['Critical Analysis', 'Task Planning', 'Team Collaboration', 'Excellent Communication Skills'],
}

const projects = [
  {
    number: '01', category: 'Machine Learning / Data Science', title: 'Crime Prediction and Safety Classification', date: 'August 2025 – September 2025',
    description: 'An end-to-end machine learning pipeline for multi-year crime trend forecasting and regional safety analysis.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Random Forest Regressor', 'Matplotlib', 'Seaborn'], metrics: [['0.90', 'R² score'], ['50K+', 'records'], ['20+', 'regions']],
  },
  {
    number: '02', category: 'Web Development', title: 'Personal Portfolio Website', date: 'June 2025 – July 2025',
    description: 'A responsive, mobile-first portfolio designed to present technical skills, academic work, projects, repositories, and live demos.',
    tech: ['HTML', 'CSS', 'JavaScript'], metrics: [['01', 'responsive system'], ['100%', 'mobile-first'], ['↗', 'live demos']],
  },
  {
    number: '03', category: 'Python / Game Development', title: '2048 Game', date: 'November 2024 – December 2024',
    description: 'A complete 2048 game architecture with tile movement, merging logic, scoring, random tile generation, and an interactive Pygame interface.',
    tech: ['Python', 'NumPy', 'Pygame', 'Object-Oriented Programming'], metrics: [['40%', 'less debugging'], ['8', 'game systems'], ['∞', 'replayability']],
  },
]

const experience = {
  role: 'Backend Developer Intern', company: 'FounDev Studio', date: 'April 2025 – November 2025',
  description: 'Delivered backend services in Node.js and Java across 3 production projects, including a school management system, IoT platform, and stock analytics application.',
  details: ['Structured PostgreSQL and MongoDB databases', 'Optimized SQL queries', 'Delivered 15+ REST API endpoints', 'Integrated JWT authentication', 'Integrated Razorpay and Stripe', 'Worked with AWS services'],
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [scrolled, setScrolled] = useState(false)
  const filters = ['All', 'Machine Learning / Data Science', 'Web Development', 'Python / Game Development']
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <>
    <header className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="logo" href="#home" aria-label="Nishi Sharma home"><span>NS</span><i /></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="nav-social" href="https://www.linkedin.com/in/nishi-sharma14" target="_blank" rel="noreferrer" aria-label="LinkedIn"><CircleUserRound size={16} /></a>
      </nav>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="status-dot" /> Software developer · CSE student</p>
          <h1>Building useful<br /><em>things with code.</em></h1>
          <p className="hero-intro">I work across backend systems, data-driven applications, and machine learning to turn practical ideas into working software.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="text-link" href="mailto:nishi200714sharma@gmail.com">Let's connect <ArrowUpRight size={16} /></a></div>
          <div className="hero-footnote"><span>Based in</span> Phagwara, Punjab, India <span className="slash">/</span> Available for meaningful work</div>
        </div>
        <div className="hero-art reveal delay-1" aria-label="Abstract visual representation of a data pipeline">
          <div className="art-grid" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="code-card"><div className="code-top"><span /><span /><span /><b>pipeline.py</b></div><pre>{`data = preprocess(records)\nmodel.fit(data, target)\nprediction = model.predict(x)`}</pre><div className="code-result"><Check size={13} /> model ready <strong>R² 0.90</strong></div></div>
          <div className="art-note"><Sparkles size={14} /> practical by design</div><div className="art-label">DATA <span>×</span> BUILD</div>
        </div>
      </section>

      <section id="about" className="section-wrap about section-pad">
        <div className="section-kicker">01 / About</div><div className="about-grid"><div><h2>A computer science student with a practical <em>point of view.</em></h2></div><div className="about-copy"><p>I'm pursuing a Bachelor of Technology in Computer Science and Engineering at Lovely Professional University, with a CGPA of 8.80.</p><p>My work has taken me through backend development, web development, data structures, and machine learning. I enjoy building software that is useful, understandable, and grounded in a real problem.</p><a className="text-link" href="#experience">See my experience <ArrowUpRight size={16} /></a></div></div>
        <div className="stat-row"><Metric value="8.80" label="Current CGPA" /><Metric value="15+" label="REST API endpoints" /><Metric value="3" label="Production projects" /><Metric value="50K+" label="Records processed" /></div>
      </section>

      <section id="skills" className="section-wrap section-pad skills"><div className="section-kicker">02 / Toolkit</div><div className="section-heading"><h2>Tools for turning<br /><em>ideas into systems.</em></h2><p>A focused set of languages, tools, and ways of thinking I use to learn and build.</p></div><div className="skills-grid">{Object.entries(skills).map(([group, items]) => <div className="skill-group" key={group}><h3>{group}</h3><div>{items.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>)}</div></section>

      <section id="projects" className="section-wrap section-pad projects"><div className="section-kicker">03 / Selected work</div><div className="project-heading"><h2>Projects with a job<br /><em>to do.</em></h2><div className="filter-row">{filters.map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item === 'Machine Learning / Data Science' ? 'ML / Data' : item === 'Python / Game Development' ? 'Python / Game' : item}</button>)}</div></div><div className="project-list">{visibleProjects.map((project) => <ProjectCard project={project} key={project.number} />)}</div></section>

      <section id="experience" className="section-wrap section-pad journey"><div className="section-kicker">04 / Journey</div><div className="journey-grid"><div><h2>Learning by<br /><em>building.</em></h2><p className="journey-aside">The strongest lessons have come from shipping projects, working with real systems, and staying curious.</p></div><div className="timeline"><article className="timeline-item current"><div className="timeline-marker" /><p className="timeline-date">{experience.date} · {experience.company}</p><h3>{experience.role}</h3><p>{experience.description}</p><div className="tag-row">{['Node.js', 'Java', 'PostgreSQL', 'MongoDB', 'JWT', 'Razorpay', 'Stripe', 'AWS'].map((tag) => <span key={tag}>{tag}</span>)}</div><ul>{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></article><TimelineItem date="September 2024 – Present" title="B.Tech — Computer Science and Engineering" place="Lovely Professional University · Phagwara, Punjab" detail="CGPA: 8.80" /><TimelineItem date="March 2023 – May 2024" title="Intermediate" place="The S.D. Public School · Muzaffarnagar, Uttar Pradesh" detail="76.8%" /><TimelineItem date="March 2021 – May 2022" title="Matriculation" place="The S.D. Public School · Muzaffarnagar, Uttar Pradesh" detail="89%" /></div></div></section>

      <section className="section-wrap section-pad highlights"><div className="section-kicker">05 / Highlights</div><div className="highlight-grid"><article className="highlight-card rose"><p className="card-label">Women in technology · Flipkart</p><h3>Girls Wanna<br /><em>Code 7.0</em></h3><strong>TOP 50</strong><p>Selected for the competitive initiative, cleared the online assessment, and advanced to DSA-based mentorship and final interview rounds.</p></article><article className="highlight-card dark"><p className="card-label">Hackathon · Flipkart</p><h3>Gridlock<br /><em>2.0</em></h3><strong>SECOND ROUND</strong><p>Proposed an AI-driven solution for traffic congestion and illegal parking management in collaboration with Bengaluru Traffic Police and HackerEarth.</p></article><div className="certifications"><p className="card-label">Certifications</p>{[['AWS Solution Architect Essentials', 'AWS Academy', 'June 2025'], ['GenAI Fundamentals', 'Google', 'March 2025'], ['OCI AI Foundations', 'Oracle', 'June 2026']].map(([name, org, date]) => <div className="cert" key={name}><GraduationCap size={17} /><div><h4>{name}</h4><p>{org} · {date}</p></div></div>)}</div></div></section>

      <section className="github-band"><div className="section-wrap github-inner"><Code2 size={35} strokeWidth={1.5} /><div><p className="eyebrow">Developer identity</p><h2>Code, curiosity, and<br /><em>the next useful thing.</em></h2></div><a className="button light" href="#contact">GitHub profile <ExternalLink size={16} /></a><p className="github-note">GitHub URL to be added</p></div></section>

      <section id="contact" className="section-wrap contact section-pad"><div className="section-kicker">06 / Contact</div><div className="contact-grid"><div><h2>Let's build something <em>meaningful.</em></h2><p>For opportunities, collaborations, or a thoughtful conversation about software, reach out.</p></div><div className="contact-list"><a href="mailto:nishi200714sharma@gmail.com"><Mail size={18} /> nishi200714sharma@gmail.com <ArrowUpRight size={16} /></a><a href="https://www.linkedin.com/in/nishi-sharma14" target="_blank" rel="noreferrer"><CircleUserRound size={18} /> linkedin.com/in/nishi-sharma14 <ArrowUpRight size={16} /></a><a href="tel:+919457689443"><Phone size={18} /> +91 9457689443 <ArrowUpRight size={16} /></a></div></div></section>
    </main>
    <footer><div className="section-wrap footer-inner"><a className="logo" href="#home"><span>NS</span><i /></a><p>Designed and built by Nishi Sharma · 2026</p><a href="#home">Back to top <ChevronDown size={15} /></a></div></footer>
  </>
}

function Metric({ value, label }) { return <div className="metric"><strong>{value}</strong><span>{label}</span></div> }
function TimelineItem({ date, title, place, detail }) { return <article className="timeline-item"><div className="timeline-marker" /><p className="timeline-date">{date}</p><h3>{title}</h3><p>{place}</p><strong className="timeline-detail">{detail}</strong></article> }
function ProjectCard({ project }) { return <article className={`project-card project-${project.number}`}><div className="project-visual">{project.number === '01' ? <><div className="pipeline">{['Dataset', 'Preprocess', 'ML model', 'Prediction', 'Visualize'].map((step, index) => <div key={step}><span>0{index + 1}</span><b>{step}</b>{index < 4 && <ArrowUpRight size={15} />}</div>)}</div><div className="visual-caption">crime trend analysis <span>R² 0.90</span></div></> : project.number === '02' ? <div className="browser"><div className="browser-bar"><i /><i /><i /><span>nishi-sharma.dev</span></div><div className="browser-body"><small>HELLO, I'M NISHI</small><b>thoughtful<br /><em>software.</em></b><div /></div></div> : <div className="game-board">{[2, 4, 8, 16, 32, 64, 128, 256, 512].map((num) => <span className={`tile t${num}`} key={num}>{num}</span>)}</div>}</div><div className="project-body"><div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.date}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-metrics">{project.metrics.map(([value, label]) => <Metric key={label} value={value} label={label} />)}</div><div className="tag-row project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div></article> }

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)