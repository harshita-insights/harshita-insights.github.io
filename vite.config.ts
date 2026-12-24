import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, '.', 'VITE_')
  const site = VITE_SITE_URL ? new URL(VITE_SITE_URL.replace(/\/?$/, '/')) : undefined

  return {
    plugins: [
      react(),
      {
        name: 'portfolio-social-metadata',
        transformIndexHtml: {
          order: 'post',
          handler(html) {
            if (!site) return html

            return {
              html: html.replace('content="./og-preview.jpg"', `content="${new URL('og-preview.jpg', site).href}"`),
              tags: [
                { tag: 'meta', attrs: { property: 'og:url', content: site.href }, injectTo: 'head' },
                { tag: 'link', attrs: { rel: 'canonical', href: site.href }, injectTo: 'head' },
              ],
            }
          },
        },
      },
    ],
    base: './',
  }
})
