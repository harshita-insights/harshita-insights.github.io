import { asset } from '../site'
import { ExternalLink } from './Links'

const certificates = [
  { file: 'python-programming', title: 'Programming in Python', date: 'December 2026' },
  { file: 'data-analytics-generative-ai', title: 'Advanced Certification in Data Analytics with Generative AI', date: 'December 2026' },
  { file: 'sql-for-data-analysis', title: 'SQL for Data Analysis', date: 'December 2026' },
  { file: 'power-bi-data-visualization', title: 'Data Visualization with Power BI', date: 'October 2026' },
  { file: 'analytics-and-excel', title: 'Introduction to Analytics & Excel', date: 'October 2026' },
]

export function Certificates() {
  return <section className="certificates shell section-gap" id="certificates" aria-labelledby="certificates-title" tabIndex={-1}>
    <div className="section-heading" data-reveal><h2 id="certificates-title">Certificates<span>.</span></h2></div>
    <ul className="certificate-grid">
      {certificates.map(({ file, title, date }) => <li key={file} data-reveal>
        <img src={asset(`certificates/${file}.jpg`)} width="900" height="695" alt={`Coding Ninjas certificate: ${title}`} loading="lazy" decoding="async" />
        <h3>{title}</h3>
        <p>Coding Ninjas · {date}</p>
        <ExternalLink className="text-action" href={`certificates/${file}.pdf`} label={`View certificate: ${title}`}>View certificate</ExternalLink>
      </li>)}
    </ul>
  </section>
}
