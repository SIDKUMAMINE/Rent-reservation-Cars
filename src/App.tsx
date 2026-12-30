import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { Booking } from './components/Booking'
import { Fleet } from './components/Fleet'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Road } from './components/Road'
import { Tips } from './components/Tips'
import { fleet } from './config'
import { dicts, initialLang, type Lang } from './i18n/dict'
import { loadCatalog, testSite, type Catalog } from './lib/backend'
import { emptyDraft, type Draft } from './lib/booking'

function savedDraft(): Draft {
  try {
    const saved = JSON.parse(sessionStorage.getItem('reservation') ?? '{}') as Partial<Draft>
    const draft = { ...emptyDraft, ...saved }
    return fleet.some((c) => c.id === draft.car) ? draft : { ...draft, car: emptyDraft.car }
  } catch {
    return emptyDraft
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [draft, setDraft] = useState<Draft>(savedDraft)
  const [catalog, setCatalog] = useState<Catalog>({})
  const [searchRequest, setSearchRequest] = useState(0)
  const t = dicts[lang]
  const car = fleet.find((c) => c.id === draft.car)!
  const update = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }))

  useEffect(() => {
    // En cas d'échec, les voitures restent visibles avec « prix sur demande ».
    loadCatalog().then(setCatalog, () => setCatalog({}))
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.pageTitle
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Stockage indisponible : la langue est redemandée à la prochaine visite.
    }
  }, [lang, t])

  // La réservation en cours survit à un rechargement, mais pas à la fermeture de l'onglet.
  useEffect(() => {
    try {
      sessionStorage.setItem('reservation', JSON.stringify(draft))
    } catch {
      // Stockage indisponible : rien à conserver.
    }
  }, [draft])

  return (
    <MotionConfig reducedMotion="user">
      {testSite && <p className="test-banner" role="note">{t.booking.testSite}</p>}
      <Header t={t} lang={lang} onLang={setLang} />
      <main>
        <Hero t={t} draft={draft} update={update} onSearch={() => setSearchRequest((n) => n + 1)} />
        <div className="zellige" aria-hidden="true" />
        <Fleet t={t} car={car} catalog={catalog} onSelect={(id) => update({ car: id })} />
        <Booking t={t} lang={lang} catalog={catalog} draft={draft} update={update} searchRequest={searchRequest} />
        <Road t={t} car={car} />
        <Tips t={t} />
        <Location t={t} lang={lang} />
        <div className="zellige" aria-hidden="true" />
      </main>
      <Footer t={t} />
    </MotionConfig>
  )
}
