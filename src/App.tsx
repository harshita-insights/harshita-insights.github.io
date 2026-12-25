import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChartNoAxesCombined, Database,
  FileSearch, Layers3, Mail, MapPin, Menu, ScanSearch, Sparkles, X,
} from 'lucide-react'
import { BrandIcon, SocialLinks } from './components/Links'
import { asset, social } from './site'
import { Projects } from './components/Projects'
import { Certificates } from './components/Certificates'

const navigation = [
  ['Work', '#work'], ['About', '#about'], ['Skills', '#skills'], ['Certificates', '#certificates'], ['Approach', '#approach'],
]

const skills = [
  ['Data Analysis', 'Exploratory Data Analysis', 'Data Cleaning', 'Data Transformation', 'Data Quality Assessment', 'Descriptive Statistics', 'KPI Analysis', 'Trend Analysis', 'Customer Segmentation'],
  ['Business Intelligence', 'Microsoft Power BI', 'Microsoft Excel', 'Power Query', 'DAX', 'Pivot Tables', 'Pivot Charts', 'Interactive Dashboards', 'Data Modeling', 'Data Visualization'],
  ['Database and SQL', 'SQL Queries', 'JOINs', 'CTEs', 'Window Functions', 'Aggregations', 'CASE Expressions'],
  ['Python and Data Processing', 'Python', 'Pandas', 'NumPy', 'Jupyter Notebook', 'DataFrames', 'Object-Oriented Programming', 'Data Validation'],
  ['Business and Reporting', 'Business Analysis', 'Business Intelligence', 'Data Storytelling', 'Analytical Reporting', 'Customer Analytics', 'Revenue Analysis', 'Inventory Analytics', 'ROI Analysis'],
  ['Development Tools', 'GitHub', 'VS Code', 'Jupyter Notebook'],
]

const workflow = [
  { title: 'Business understanding', text: 'Define the decision and the questions the analysis should answer.', icon: ScanSearch },
  { title: 'Data collection', text: 'Identify relevant sources and document what each dataset covers.', icon: Database },
  { title: 'Data cleaning', text: 'Resolve duplicates, missing values, and inconsistent formats.', icon: Layers3 },
  { title: 'Exploratory analysis', text: 'Compare patterns, segment records, and investigate anomalies.', icon: FileSearch },
  { title: 'Visualization', text: 'Use charts and dashboards to make comparisons easy to read.', icon: ChartNoAxesCombined },
  { title: 'Business insights', text: 'Explain the findings and outline decisions they can inform.', icon: Sparkles },
]

function Wordmark() {
  return <a className="wordmark" href="#top">
    <span className="mark" aria-hidden="true">H<span>.</span></span>Harshita
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const viewport = window.matchMedia('(max-width: 740px)')
    const reset = (event: MediaQueryListEvent) => { if (!event.matches) setOpen(false) }
    viewport.addEventListener('change', reset)
    return () => viewport.removeEventListener('change', reset)
  }, [])

  function follow(href: string) {
    setOpen(false)
    document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true })
  }

  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menuButton.current?.focus()
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="shell nav-inner">
      <Wordmark />
      <button
        type="button" className="menu-toggle icon-button" aria-expanded={open}
        aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} ref={menuButton}
        onClick={() => setOpen(value => !value)}
      >{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      <nav className={`main-nav${open ? ' is-open' : ''}`} id="main-nav" aria-label="Primary">
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => follow(href)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => follow('#contact')}>Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
      </nav>
    </div>
  </header>
}

function useReveals() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(items => {
      for (const item of items) {
        if (item.isIntersecting) {
          item.target.classList.add('reveal-enter')
          observer.unobserve(item.target)
        }
      }
    }, { threshold: 0.08 })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function Hero() {
  return <section className="hero dark-section" aria-labelledby="hero-title">
    <div className="shell hero-inner">
      <h1 id="hero-title">Turning Data into<br className="hero-break" /> Meaningful<br className="hero-break" /> <span>Business Decisions.</span></h1>
      <figure className="portrait">
        <div className="portrait-mat">
          <img src={asset('images/harshita.webp')} width="790" height="1024" alt="Portrait of Harshita" fetchPriority="high" />
        </div>
        <figcaption>
          <div><strong>Harshita</strong><span>Aspiring Data Analyst</span></div>
          <SocialLinks />
        </figcaption>
      </figure>
      <div className="hero-copy">
        <p>I am an aspiring Data Analyst with hands-on experience in transforming raw data into actionable business insights using SQL, Python, Microsoft Excel, and Power BI.</p>
        <p className="hero-more">My project experience spans retail analytics, electric vehicle infrastructure, global hospitality performance, and financial transaction analysis. I enjoy exploring data, identifying trends, building interactive dashboards, and translating analytical findings into practical business recommendations. I am passionate about continuous learning and applying data-driven problem-solving to real-world challenges.</p>
        <div className="buttons hero-actions">
          <a className="button button-primary" href="#work">Explore My Projects <ArrowDown size={18} aria-hidden="true" /></a>
          <a className="button button-secondary" href="#contact">Get in Touch <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
    <div className="shell hero-strip">
      <span><MapPin size={16} aria-hidden="true" /> New Delhi, India</span>
      <a href="#work">Selected work <ArrowDown size={15} aria-hidden="true" /></a>
    </div>
  </section>
}

function About() {
  return <section className="about section-gap shell" id="about" aria-labelledby="about-title" tabIndex={-1}>
    <h2 id="about-title" data-reveal>About me<span>.</span></h2>
    <div className="about-copy" data-reveal>
      <p>I am a data analytics enthusiast focused on understanding business problems through structured data analysis, visualization, and reporting.</p>
      <p>Through practical projects, I have developed experience in SQL-based analysis, data cleaning, customer segmentation, KPI development, exploratory analysis, and interactive dashboard creation.</p>
      <p>My approach combines technical analysis with business understanding to uncover patterns, communicate findings clearly, and support informed decision-making.</p>
      <a className="text-action" href="#approach">See my analytical approach <ArrowRight size={18} aria-hidden="true" /></a>
    </div>
  </section>
}

function Skills() {
  return <section className="skills shell section-gap" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
    <div className="section-heading" data-reveal><h2 id="skills-title">Technical skills<span>.</span></h2></div>
    <div className="skills-grid">
      {skills.map(([title, ...items]) => <div className="skill-group" key={title} data-reveal>
        <h3>{title}</h3>
        <ul>{items.map(item => <li key={item}><BrandIcon name={item} />{item}</li>)}</ul>
      </div>)}
    </div>
  </section>
}

function Approach() {
  return <section className="approach" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
    <div className="shell section-gap">
      <div className="section-heading" data-reveal><h2 id="approach-title">Analytical approach<span>.</span></h2></div>
      <ol className="workflow" data-reveal>
        {workflow.map(({ title, text, icon: Icon }, index) => <li key={title}>
          <span className="workflow-icon"><Icon size={22} aria-hidden="true" /><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span></span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>)}
      </ol>
    </div>
  </section>
}

function Contact() {
  return <section className="contact dark-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
    <div className="shell section-gap" data-reveal>
      <div>
        <h2 id="contact-title">Let’s Connect<span>.</span></h2>
        <p>I am interested in entry-level Data Analyst opportunities where I can apply my analytical, technical, and problem-solving skills while continuing to learn and grow.</p>
        <span className="location"><MapPin size={17} aria-hidden="true" /> New Delhi, India</span>
      </div>
      <div className="contact-links">
        <a href={`mailto:${social.email}`}><Mail aria-hidden="true" /><span><strong>Email</strong><span>{social.email}</span></span><ArrowUpRight size={19} aria-hidden="true" /></a>
        <a href={social.linkedin} target="_blank" rel="noopener noreferrer"><BrandIcon name="LinkedIn" /><span><strong>LinkedIn</strong><span>Harshita</span></span><ArrowUpRight size={19} aria-hidden="true" /></a>
        <a href={social.github} target="_blank" rel="noopener noreferrer"><BrandIcon name="GitHub" /><span><strong>GitHub</strong><span>harshita-insights</span></span><ArrowUpRight size={19} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="site-footer dark-section">
    <div className="shell footer-inner">
      <div className="footer-id"><Wordmark /><span>Aspiring Data Analyst</span></div>
      <small>© {new Date().getFullYear()} Harshita</small>
      <div className="footer-actions"><SocialLinks /><a className="text-action" href="#top">Back to top <ArrowUp size={17} aria-hidden="true" /></a></div>
    </div>
  </footer>
}

export default function App() {
  useReveals()
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return

    // Fragment navigation can run before React renders the target.
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Certificates />
      <Approach />
      <Contact />
    </main>
    <Footer />
  </>
}
