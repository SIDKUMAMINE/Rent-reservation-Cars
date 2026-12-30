import { contact } from '../config'
import type { Dict, Lang } from '../i18n/dict'
import { mapEmbedUrl, mapLinkUrl } from '../lib/map'

export function Location({ t, lang }: { t: Dict; lang: Lang }) {
  const { address, mapPlace } = contact
  const place = mapPlace || address
  return (
    <section id="lieu" className="location">
      <div>
        <h2>{t.location.title}</h2>
        <p>{address || t.location.area}</p>
        <p>{t.location.delivery}</p>
        <a href={mapLinkUrl(place)} className="btn" target="_blank" rel="noreferrer">{t.location.open}</a>
      </div>
      <iframe src={mapEmbedUrl(place, lang)} title={t.location.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </section>
  )
}
