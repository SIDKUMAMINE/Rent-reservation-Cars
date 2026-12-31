import { contact } from './config'
import { dicts, langs, pagePath, type Lang } from './i18n/dict'

/** Réglages lus dans `.env.production`. */
export interface SeoOptions {
  /** Adresse publique du site, avec la barre finale. */
  siteUrl: string
  testSite: boolean
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** Chaque langue annonce toutes les autres : Google montre ainsi la bonne page selon le pays du visiteur. */
const alternates = (siteUrl: string) => [
  ...langs.map((l) => ({ hreflang: l as string, href: siteUrl + pagePath[l] })),
  { hreflang: 'x-default', href: siteUrl },
]

/** Fiche de l'entreprise pour les moteurs de recherche. Seules les informations saisies dans config.ts y figurent. */
function business(siteUrl: string, lang: Lang) {
  const { phone, email, address, instagram } = contact
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: 'El Baraka',
    description: dicts[lang].pageDescription,
    url: siteUrl + pagePath[lang],
    image: `${siteUrl}partage.jpg`,
    address: { '@type': 'PostalAddress', ...(address && { streetAddress: address }), addressLocality: 'Tanger', addressCountry: 'MA' },
    ...(phone && { telephone: phone }),
    ...(email && { email }),
    ...(instagram && { sameAs: [`https://www.instagram.com/${instagram}/`] }),
  }
}

export function headTags(lang: Lang, { siteUrl }: SeoOptions): string {
  const { pageTitle, pageDescription, locale } = dicts[lang]
  const url = siteUrl + pagePath[lang]
  const og = {
    'og:type': 'website', 'og:site_name': 'El Baraka', 'og:title': pageTitle, 'og:description': pageDescription, 'og:url': url,
    'og:locale': locale.replace('-', '_'), 'og:image': `${siteUrl}partage.jpg`, 'og:image:width': '1200', 'og:image:height': '630',
  }
  return [
    `<title>${escape(pageTitle)}</title>`,
    `<meta name="description" content="${escape(pageDescription)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates(siteUrl).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ...Object.entries(og).map(([k, v]) => `<meta property="${k}" content="${escape(v)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(business(siteUrl, lang)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

/**
 * La page d'accueil anglaise envoie les navigateurs français et espagnols vers leur langue,
 * sauf si le visiteur a choisi l'anglais. Les autres pages ne redirigent jamais.
 */
const redirect = `<script>(function(){var l;try{l=localStorage.getItem('lang')}catch(e){}l=l||navigator.language.slice(0,2);if(l==='es'||l==='fr')location.replace(l+'/'+location.search+location.hash)})()</script>`

/** Fabrique la page d'une langue à partir du index.html compilé. */
export function buildPage(template: string, lang: Lang, body: string, options: SeoOptions): string {
  const head = /<!--seo-->[\s\S]*<!--\/seo-->/
  const root = '<div id="root"></div>'
  if (!head.test(template) || !template.includes(root)) throw new Error('index.html : repères seo ou root introuvables')
  const page = template
    .replace(/<html lang="\w+">/, `<html lang="${lang}">`)
    .replace(head, () => headTags(lang, options) + (lang === 'en' ? `\n    ${redirect}` : ''))
    .replace(root, () => `<div id="root">${body}</div>`)
  return pagePath[lang] ? page.replace(/(src|href)="\.\//g, '$1="../') : page
}

export function sitemap(siteUrl: string): string {
  const links = alternates(siteUrl).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`).join('\n')
  const urls = langs.map((l) => `  <url>\n    <loc>${siteUrl}${pagePath[l]}</loc>\n${links}\n  </url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
}

/** Même un site de test reste lisible par les robots : sinon Google ne verrait pas la consigne noindex. */
export const robots = ({ siteUrl, testSite }: SeoOptions) =>
  `User-agent: *\nAllow: /\n${testSite ? '' : `\nSitemap: ${siteUrl}sitemap.xml\n`}`
