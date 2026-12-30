import type { Lang } from '../i18n/dict'

const city = 'Tanger, Maroc'

/** Carte Google intégrée, sans clé d'API. Sans lieu précis, elle montre toute la ville. */
export function mapEmbedUrl(place: string, lang: Lang): string {
  const params = new URLSearchParams({ q: place || city, z: place ? '16' : '12', hl: lang, output: 'embed' })
  return `https://www.google.com/maps?${params}`
}

export function mapLinkUrl(place: string): string {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: place || city })}`
}
