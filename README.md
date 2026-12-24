# Harshita · Data Analyst Portfolio

Harshita’s portfolio presents four hands-on analytics projects for recruiters and hiring teams. Each project has a short overview, links to original work, and an expandable case study with its methods, findings, and source material.

## Local development

Use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+. Use npm with the included lockfile.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open [the local development server](http://127.0.0.1:5173/). Use `npm run lint` for ESLint and `npm run build` for TypeScript validation and the production build. To test the production files locally, run `npm run preview -- --host 127.0.0.1` and open [the production preview](http://127.0.0.1:4173/).

## Project structure

```text
.
├── Harshita.jpeg              Original portrait
├── PRODUCT.md                 Audience, scope, and evidence
├── DESIGN.md                  Visual system and interaction conventions
├── index.html                 Page metadata and Vite entry point
├── public/
│   ├── brand/                 Technology and social icons
│   ├── fonts/                 Self-hosted fonts and licenses
│   ├── images/                Optimized portrait and authentic project previews
│   ├── favicon.svg
│   ├── og-preview.jpg
│   └── retail-case-study.pdf
├── src/
│   ├── components/            Project showcase, screenshot gallery, and link components
│   ├── App.tsx
│   ├── main.tsx
│   ├── projects.ts            Case-study copy, metrics, and source links
│   ├── site.ts                Contact destinations and asset paths
│   └── styles.css
└── vite.config.ts
```

## Deploy the static build

Use Node.js 22.12 or newer on the host. When the final public URL is known, set `VITE_SITE_URL` to that full HTTPS URL at build time. This supplies absolute Open Graph image and page URLs and the canonical link. Include any site subdirectory in the URL.

| Setting | Value |
| --- | --- |
| Project root | This folder |
| Framework preset | Vite |
| Install | `npm ci` |
| Build | `npm run build` |
| Output / publish directory | `dist` |

- **Vercel.** Import the portfolio project, choose **Vite**, and confirm the settings above. Add `VITE_SITE_URL` under the project’s environment variables, then deploy. If using the assigned Vercel URL, set the variable and redeploy once the URL is known. [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite)
- **Netlify.** Import the portfolio project and enter the build command and publish directory above. Set `VITE_SITE_URL` and deploy. For a manual deployment, build locally with `VITE_SITE_URL=https://your-public-domain.example npm run build` and upload the generated `dist` folder using Netlify Drop. [Vite’s Netlify deployment guide](https://vite.dev/guide/static-deploy.html#netlify)
- **Other static hosts.** Upload the contents of `dist` to the document root or the intended subdirectory. Project URLs use page fragments, so no route rewrite is required. [Vite’s static deployment guide](https://vite.dev/guide/static-deploy.html)

## Sources and asset credits

- The original supplied photograph remains at the project root. The site uses a WebP copy.
- Airbnb’s project scale and findings are attributed to the repository README. Report frames come from the repository’s Power BI screenshots. [Global Airbnb Performance Dashboard](https://github.com/harshita-insights/Global-Airbnb-Performance-Dashboard)
- The EV gallery uses screen captures of the published HTML dashboard. The Excel workflow is described in the repository README. The repository contains source CSVs and a data dictionary. [Tata Power EV Infrastructure Analytics](https://github.com/harshita-insights/Tata-Power-ev-deshboard), [Live dashboard](https://harshita-insights.github.io/Tata-Power-ev-deshboard/)
- Retail figures were recalculated from the three CSVs. Identical rows were removed, catalog prices were used for gross revenue, and stock-to-sales thresholds above 5.0 and below 0.8 were applied for the two reported inventory risks. The supplied PDF is included unchanged. [Retail Analytics SQL Case Study](https://github.com/harshita-insights/Retail-Analytic-SQL)
- Banking frames come from the repository’s Preview directory. The Python script and notebook demonstrate a learning project with local file storage and descriptive analysis. [Banking Account Management System](https://github.com/harshita-insights/Banking-Account-Management-System)
- Fahkwang and Rethink Sans are distributed under the included SIL Open Font Licenses. Technology and social icons are from Devicon, Lucide, or drawn for this portfolio. [Devicon](https://github.com/devicons/devicon), [Lucide](https://lucide.dev/)
