import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { fleet, madPerEuro, type CarId, type FleetCar } from '../config'
import { rootFrom, type Dict, type Lang } from '../i18n/dict'
import type { Catalog } from '../lib/backend'
import { formatPrice } from '../lib/booking'
import { Car } from '../scenes/Car'

export function Fleet({ t, lang, car, catalog, onSelect }: { t: Dict; lang: Lang; car: FleetCar; catalog: Catalog; onSelect: (id: CarId) => void }) {
  const f = t.fleet
  const text = f.cars[car.id]
  const offer = catalog[car.id]
  const price = offer && formatPrice(offer.pricePerDay, t.locale, madPerEuro)
  return (
    <motion.section id="voitures" className="fleet" initial={false} animate={{ backgroundColor: car.stage, color: car.ink }} transition={{ duration: 0.6 }}>
      <h2>{f.title}</h2>
      <div className="stage">
        <AnimatePresence initial={false}>
          <motion.p key={car.id} className="stage-name" aria-hidden="true" style={{ '--len': text.name.length } as CSSProperties} initial={{ y: '40%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-30%', opacity: 0 }} transition={{ duration: 0.5 }}>
            {text.name}
          </motion.p>
        </AnimatePresence>
        <div className="stage-floor" />
        <AnimatePresence initial={false}>
          <motion.div key={car.id} className={car.photo ? 'stage-car photo' : 'stage-car'} initial={{ x: '-110vw' }} animate={{ x: 0 }} exit={{ x: '110vw' }} transition={{ duration: 1, ease: [0.3, 0.7, 0.2, 1] }}>
            {car.photo ? <img src={rootFrom(lang) + car.photo} alt={offer?.model || text.name} /> : <Car kind={car.kind} paint={car.paint} className="arriving" />}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="specs" aria-live="polite">
        <div>
          <h3>{text.name}{offer?.model && `, ${offer.model}`}</h3>
          <p>{text.text}</p>
        </div>
        <ul>
          <li>{f.seats(car.seats)}</li>
          <li>{f.bags(car.bags)}</li>
          <li>{f.doors(car.doors)}</li>
        </ul>
        <div className="price">
          <strong>{price ? `${price.mad} ${f.perDay} ${price.eur && `(${price.eur})`}` : f.onRequest}</strong>
          <a className="btn light" href="#reserver">{f.ask}</a>
        </div>
      </div>
      <div className="picker" role="group" aria-label={f.choose}>
        {fleet.map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === car.id} onClick={() => onSelect(c.id)}>
            {c.photo ? <img src={rootFrom(lang) + c.photo} alt="" /> : <Car kind={c.kind} paint={c.paint} />}
            {f.cars[c.id].name}
          </button>
        ))}
      </div>
    </motion.section>
  )
}
