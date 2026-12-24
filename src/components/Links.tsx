import { ArrowUpRight, Database } from 'lucide-react'
import type { ReactNode } from 'react'

import { asset, social } from '../site'


const brandFiles: Record<string, string> = {
  'GitHub': 'github', 'LinkedIn': 'linkedin', 'Microsoft Power BI': 'power-bi',
  'Microsoft Excel': 'excel', 'Power BI': 'power-bi', Excel: 'excel',
  Python: 'python', Pandas: 'pandas', NumPy: 'numpy', 'VS Code': 'vscode', 'Jupyter Notebook': 'jupyter',
}

export function BrandIcon({ name }: { name: string }) {
  if (name === 'SQL' || name === 'SQL Queries') return <Database size={16} aria-hidden="true" />
  const file = brandFiles[name]
  return file ? <img className={`brand-icon brand-${file}`} src={asset(`brand/${file}.svg`)} width="18" height="18" alt="" /> : null
}

export function ExternalLink({ href, children, className, label }: {
  href: string; children: ReactNode; className?: string; label?: string
}) {
  const target = href.startsWith('https:') ? href : asset(href)
  return <a className={className} href={target} target="_blank" rel="noopener noreferrer" aria-label={label}>
    {children}<ArrowUpRight size={17} aria-hidden="true" />
  </a>
}

export function SocialLinks() {
  return <div className="social-links">
    <a href={social.github} target="_blank" rel="noopener noreferrer" aria-label="Harshita on GitHub">
      <BrandIcon name="GitHub" />
    </a>
    <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Harshita on LinkedIn">
      <BrandIcon name="LinkedIn" />
    </a>
  </div>
}
