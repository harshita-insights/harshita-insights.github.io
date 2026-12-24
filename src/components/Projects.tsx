import { useEffect } from 'react'
import { ArrowDownRight, ArrowRight, ChartNoAxesCombined, ChevronDown } from 'lucide-react'
import { projects, type Project } from '../projects'
import { BrandIcon, ExternalLink } from './Links'
import { asset } from '../site'
import { Gallery } from './Gallery'

function openProject(id: string, focus = false) {
  const project = document.getElementById(id)
  if (project instanceof HTMLDetailsElement) {
    project.open = true
    if (focus) project.querySelector('summary')?.focus({ preventScroll: true })
  }
}

function RetailPreview({ expanded = false }: { expanded?: boolean }) {
  return <div className="retail-preview">
    <div className="sql-toolbar"><span><ChartNoAxesCombined size={16} aria-hidden="true" /> Retail sales analysis</span><span>SQL</span></div>
    <pre aria-label="Excerpt of the retail revenue query"><code><span>SELECT</span> P.CATEGORY,<br />{'  ROUND(SUM(CS.QUANTITYPURCHASED * P.PRICE), 2)\n  AS TOTAL_REVENUE\n'}<span>FROM</span>{' PRODUCT_INVENTORY P\n'}<span>JOIN</span>{' CLEAN_SALES CS ON P.PRODUCTID = CS.PRODUCTID\n'}<span>GROUP BY</span>{' P.CATEGORY;'}</code></pre>
    <div className="sql-kpis">
      <div><strong>$702,003.62</strong><span>Gross revenue</span></div>
      <div><strong>5,000</strong><span>Transactions</span></div>
    </div>
    {expanded && <div className="retail-results">
      <h5>Revenue by category</h5>
      <table>
        <thead><tr><th scope="col">Category</th><th scope="col">Gross revenue</th></tr></thead>
        <tbody>
          <tr><th scope="row">Home &amp; Kitchen</th><td>$217,755.94</td></tr>
          <tr><th scope="row">Electronics</th><td>$177,548.48</td></tr>
          <tr><th scope="row">Clothing</th><td>$162,874.21</td></tr>
          <tr><th scope="row">Beauty &amp; Health</th><td>$143,824.99</td></tr>
        </tbody>
      </table>
    </div>}
  </div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className={`project-card project-card-${project.id}`} data-reveal>
    <div className="project-plate">
      {project.cover ? <img src={asset(project.cover)} alt={project.frames?.[project.id === 'banking' ? 3 : 0].alt ?? ''} loading="lazy" decoding="async" /> : <RetailPreview />}
    </div>
    <div className="project-card-copy">
      <p className="project-meta"><BrandIcon name={project.tool} /> {project.tool}<span></span>{project.category}</p>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <a className="text-action" href={`#${project.id}`} aria-label={`Read case study: ${project.title}`} onClick={event => {
        if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) openProject(project.id, true)
      }}>Read case study <ArrowDownRight size={18} aria-hidden="true" /></a>
    </div>
  </article>
}

function ProjectDetails({ project }: { project: Project }) {
  return <details className="project-details" id={project.id}>
    <summary>
      <h3>{project.title}</h3><span>{project.tool}</span><ChevronDown size={23} aria-hidden="true" />
    </summary>
    <div className="details-content">
      <div className="details-narrative">
        <h4>Business objective</h4>
        <p>{project.objective}</p>
        <h4>Analytical approach</h4>
        <ul>{project.approach.map(item => <li key={item}>{item}</li>)}</ul>
        <h4>{project.id === 'banking' ? 'Analytical outputs' : 'Key findings'}</h4>
        {project.evidence && <p className="evidence-note">{project.evidence}</p>}
        <ul>{project.findings.map(item => <li key={item}>{item}</li>)}</ul>
        <h4>Project outcome</h4>
        <p>{project.outcome}</p>
      </div>
      <div className="details-evidence">
        {project.frames && <Gallery frames={project.frames} name={project.title} />}
        {project.id === 'retail' && <><h4>SQL and query results</h4><RetailPreview expanded /></>}
        {project.metrics && <><h4>{project.id === 'airbnb' ? 'Documented project scale' : 'Recalculated dataset metrics'}</h4>
          <dl className="metric-list">{project.metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>}
      </div>
      <div className="details-skills">
        <h4>Tools and skills</h4>
        <ul className="tag-list">{project.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
      </div>
      <div className="buttons detail-buttons">
        {project.extra && <ExternalLink className="button button-primary" href={project.extra.href}>{project.extra.label}</ExternalLink>}
        <ExternalLink className="button button-secondary" href={project.repo} label={`View GitHub Repository: ${project.title}`}><BrandIcon name="GitHub" /> View GitHub Repository</ExternalLink>
      </div>
    </div>
  </details>
}

export function Projects() {
  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1)
      if (projects.some(project => project.id === id)) openProject(id)
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return <>
    <section className="featured shell section-gap" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="section-heading" data-reveal>
        <h2 id="work-title">Featured projects<span>.</span></h2>
        <a className="text-action" href="#case-studies">Browse case studies <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="project-grid">{projects.map(project => <ProjectCard project={project} key={project.id} />)}</div>
    </section>
    <section className="case-studies dark-section" id="case-studies" aria-labelledby="cases-title">
      <div className="shell section-gap">
        <div className="section-heading" data-reveal>
          <h2 id="cases-title">Case studies<span>.</span></h2>
          <p>Business questions, methods, and findings from each project.</p>
        </div>
        {projects.map(project => <ProjectDetails project={project} key={project.id} />)}
      </div>
    </section>
  </>
}
