import { describe, expect, it } from 'vitest'
import { langs, pagePath } from './i18n/dict'
import { buildPage, robots, sitemap } from './seo'

const siteUrl = 'https://exemple.test/'
const live = { siteUrl, testSite: false }
const template = '<html lang="en"><head><!--seo--><title>x</title><!--/seo--><meta name="robots" content="noindex, nofollow"><script src="./assets/a.js"></script></head><body><div id="root"></div></body></html>'

describe('référencement', () => {
  it.each(langs)('la page %s annonce sa langue, son adresse et toutes les traductions', (lang) => {
    const page = buildPage(template, lang, '<h1>ok</h1>', live)
    expect(page).toContain(`<html lang="${lang}">`)
    expect(page).toContain(`<link rel="canonical" href="${siteUrl}${pagePath[lang]}" />`)
    for (const l of langs) expect(page).toContain(`hreflang="${l}" href="${siteUrl}${pagePath[l]}"`)
    expect(page).toContain(`hreflang="x-default" href="${siteUrl}"`)
    expect(page).toContain('<div id="root"><h1>ok</h1></div>')
    expect(page).toContain('content="noindex, nofollow"')
  })

  it('charge les fichiers depuis le dossier parent et ne redirige que depuis la page anglaise', () => {
    expect(buildPage(template, 'en', '', live)).toContain('src="./assets/a.js"')
    expect(buildPage(template, 'en', '', live)).toContain('location.replace')
    expect(buildPage(template, 'es', '', live)).toContain('src="../assets/a.js"')
    expect(buildPage(template, 'es', '', live)).not.toContain('location.replace')
  })

  it('refuse un index.html sans repères', () => {
    expect(() => buildPage('<html></html>', 'en', '', live)).toThrow()
  })

  it('ne donne le plan du site que hors test, sans jamais bloquer les robots', () => {
    expect(robots(live)).toContain(`Sitemap: ${siteUrl}sitemap.xml`)
    expect(robots({ siteUrl, testSite: true })).not.toContain('Sitemap')
    expect(robots({ siteUrl, testSite: true })).not.toContain('Disallow')
    for (const l of langs) expect(sitemap(siteUrl)).toContain(`<loc>${siteUrl}${pagePath[l]}</loc>`)
  })
})
