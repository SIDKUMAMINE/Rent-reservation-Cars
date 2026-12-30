import { renderToString } from 'react-dom/server'
import { App } from './App'
import { langs, pagePath } from './i18n/dict'
import { testSite } from './lib/backend'
import { buildPage, robots, sitemap } from './seo'

/** Fichiers à écrire dans dist/ : une page complète par langue, robots.txt et, hors test, le plan du site. */
export function prerender(template: string): Record<string, string> {
  const siteUrl = import.meta.env.VITE_SITE_URL as string | undefined
  if (!siteUrl || !/^https:\/\/.+\/$/.test(siteUrl)) throw new Error('VITE_SITE_URL doit commencer par https:// et finir par /')
  const options = { siteUrl, testSite }
  const files: Record<string, string> = { 'robots.txt': robots(options) }
  for (const lang of langs) files[`${pagePath[lang]}index.html`] = buildPage(template, lang, renderToString(<App pageLang={lang} />), options)
  if (!testSite) files['sitemap.xml'] = sitemap(siteUrl)
  return files
}
