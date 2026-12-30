import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { heroPhoto } from '../config'
import { rootFrom, type Dict, type Lang } from '../i18n/dict'
import type { Draft } from '../lib/booking'
import { Car } from '../scenes/Car'
import { TangierScene } from '../scenes/TangierScene'
import { Field, PlaceSelect, TripFields, type UpdateDraft } from './fields'

export function Hero({ t, lang, draft, update, onSearch }: { t: Dict; lang: Lang; draft: Draft; update: UpdateDraft; onSearch: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  return (
    <section className="hero" ref={ref}>
      {heroPhoto ? <img className="hero-photo" src={rootFrom(lang) + heroPhoto} alt="" /> : <TangierScene scroll={scrollYProgress} spain={t.hero.spain} />}
      <div className="hero-copy">
        <h1>{t.hero.title}</h1>
        <p>{t.hero.text}</p>
      </div>
      {!heroPhoto && <div className="road moving" aria-hidden="true" />}
      {!heroPhoto && <motion.div className="hero-car driving" initial={{ x: '-70vw' }} animate={{ x: 0 }} transition={{ duration: 1.9, ease: [0.16, 0.8, 0.3, 1] }}>
        <Car kind="sedan" paint="#c9ccd2" />
      </motion.div>}
      <form className="quick" noValidate onSubmit={(e) => {
        e.preventDefault()
        document.getElementById('reserver')?.scrollIntoView()
        onSearch()
      }}>
        <TripFields prefix="quick" t={t} draft={draft} update={update} />
        <Field id="quick-pickup" label={t.booking.pickup}>
          <PlaceSelect id="quick-pickup" t={t} value={draft.pickup} onChange={(place) => update({ pickup: place, dropoff: place })} />
        </Field>
        <button className="btn">{t.hero.go}</button>
      </form>
    </section>
  )
}
