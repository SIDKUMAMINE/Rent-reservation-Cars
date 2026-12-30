import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact, fleet, madPerEuro, type CarId, type FleetCar } from '../config'
import type { Dict, Lang } from '../i18n/dict'
import { book, demo, findAvailable, testSite, type BookingFailure, type Catalog } from '../lib/backend'
import { buildMessage, fieldOf, formatMoment, formatPrice, rentalDays, validateDriver, validateTrip, whatsappLink, type Confirmation, type Draft, type DraftError, type DraftField } from '../lib/booking'
import { Car } from '../scenes/Car'
import { Field, PlaceSelect, TripFields, type UpdateDraft } from './fields'

type Step = 'trip' | 'car' | 'driver' | 'done'
const order: Step[] = ['trip', 'car', 'driver', 'done']

interface Props {
  t: Dict
  lang: Lang
  catalog: Catalog
  draft: Draft
  update: UpdateDraft
  /** Augmente quand le visiteur lance une recherche depuis l'accueil. */
  searchRequest: number
}

function Price({ mad, locale }: { mad: number; locale: string }) {
  const price = formatPrice(mad, locale, madPerEuro)
  return <><b>{price.mad}</b>{price.eur && <small>{price.eur}</small>}</>
}

function CarPicture({ car }: { car: FleetCar }) {
  return car.photo ? <img src={car.photo} alt="" /> : <Car kind={car.kind} paint={car.paint} />
}

export function Booking({ t, lang, catalog, draft, update, searchRequest }: Props) {
  const b = t.booking
  const [step, setStep] = useState<Step>('trip')
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<DraftError[]>([])
  const [failure, setFailure] = useState<BookingFailure | 'search' | null>(null)
  const [available, setAvailable] = useState<Set<CarId>>(new Set())
  const [done, setDone] = useState<{ confirmation: Confirmation; draft: Draft } | null>(null)
  const [copied, setCopied] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const days = rentalDays(draft)
  const offers = fleet.filter((c) => catalog[c.id])
  const car = fleet.find((c) => c.id === draft.car)!

  const errorFor = (field: DraftField) => {
    const e = errors.find((x) => fieldOf[x] === field)
    return e && b.errors[e]
  }
  const change: UpdateDraft = (patch) => {
    setErrors((list) => list.filter((e) => !Object.keys(patch).some((k) => k.startsWith(fieldOf[e]))))
    update(patch)
  }
  const goTo = (next: Step) => {
    setStep(next)
    setErrors([])
    headingRef.current?.focus({ preventScroll: true })
    headingRef.current?.scrollIntoView({ block: 'start' })
  }
  const reject = (found: DraftError[]) => {
    setErrors(found)
    document.getElementById(`book-${fieldOf[found[0]]}`)?.focus()
  }

  async function search() {
    const found = validateTrip(draft)
    if (found.length) {
      setStep('trip')
      return reject(found)
    }
    setBusy(true)
    setFailure(null)
    try {
      setAvailable(await findAvailable(draft))
      goTo('car')
    } catch {
      setStep('trip')
      setFailure('search')
    }
    setBusy(false)
  }

  useEffect(() => {
    if (searchRequest) void search()
    // Seule une nouvelle demande de l'accueil relance la recherche.
  }, [searchRequest])

  async function submit(e: FormEvent) {
    e.preventDefault()
    const found = validateDriver(draft)
    if (found.length) return reject(found)
    setBusy(true)
    setFailure(null)
    const result = await book(draft, lang, catalog)
    setBusy(false)
    if (typeof result !== 'string') {
      setDone({ confirmation: result, draft })
      setCopied(false)
      return goTo('done')
    }
    if (result === 'unavailable') {
      setAvailable((set) => new Set([...set].filter((id) => id !== draft.car)))
      goTo('car')
    } else if (result === 'dates') goTo('trip')
    setFailure(result)
  }

  const message = done ? buildMessage(done.draft, done.confirmation, t) : ''
  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      // Copie refusée par le navigateur : le récapitulatif reste sélectionnable à l'écran.
    }
  }

  return (
    <section id="reserver" className="booking">
      <h2 ref={headingRef} tabIndex={-1}>{b.title}</h2>
      <p className="lead">{b.text}</p>
      {demo && <p className="demo">{b.demo}</p>}
      {!demo && testSite && <p className="demo">{b.testSite}</p>}
      {step !== 'done' && (
        <ol className="steps">
          {b.steps.map((label, i) => {
            const target = order[i]
            const past = i < order.indexOf(step)
            return (
              <li key={target} aria-current={target === step ? 'step' : undefined} className={past ? 'past' : undefined}>
                <button type="button" disabled={!past || busy} onClick={() => goTo(target)}>{label}</button>
              </li>
            )
          })}
        </ol>
      )}
      {failure && <p className="alert" role="alert">{failure === 'search' ? b.searchFailed : b.failures[failure]}</p>}

      {step === 'trip' && (
        <form className="card" noValidate onSubmit={(e) => { e.preventDefault(); void search() }}>
          <TripFields prefix="book" t={t} draft={draft} update={change} errorFor={errorFor} />
          <Field id="book-pickup" label={b.pickup}>
            <PlaceSelect id="book-pickup" t={t} value={draft.pickup} onChange={(pickup) => change({ pickup })} />
          </Field>
          <Field id="book-dropoff" label={b.dropoff}>
            <PlaceSelect id="book-dropoff" t={t} value={draft.dropoff} onChange={(dropoff) => change({ dropoff })} />
          </Field>
          <button className="btn wide" disabled={busy}>{busy ? b.searching : b.search}</button>
        </form>
      )}

      {step === 'car' && (
        <>
          {!offers.some((c) => available.has(c.id)) && <p className="alert" role="status">{b.noCar}</p>}
          <ul className="offers">
            {offers.map((c) => {
              const offer = catalog[c.id]!
              const free = available.has(c.id)
              return (
                <li key={c.id} className={free ? 'card offer' : 'card offer taken'}>
                  <CarPicture car={c} />
                  <div>
                    <h3>{offer.model || t.fleet.cars[c.id].name}</h3>
                    <p>{t.fleet.seats(c.seats)}, {t.fleet.bags(c.bags)}</p>
                    <p className="state">{free ? b.free : b.taken}</p>
                  </div>
                  <p className="amount"><Price mad={offer.pricePerDay * days} locale={t.locale} /><span>{b.total}, {b.days(days)}</span></p>
                  <button type="button" className="btn" disabled={!free} aria-label={`${b.choose}: ${t.fleet.cars[c.id].name}`}
                    onClick={() => { update({ car: c.id }); setFailure(null); goTo('driver') }}>{b.choose}</button>
                </li>
              )
            })}
          </ul>
        </>
      )}

      {step === 'driver' && (
        <div className="checkout">
          <aside className="ticket" style={{ backgroundColor: car.stage, color: car.ink }}>
            <CarPicture car={car} />
            <strong>{catalog[car.id]?.model || t.fleet.cars[car.id].name}</strong>
            <dl>
              <div><dt>{b.from}</dt><dd>{formatMoment(draft.from, draft.fromTime, t.locale)}<br />{t.pickups[draft.pickup]}</dd></div>
              <div><dt>{b.to}</dt><dd>{formatMoment(draft.to, draft.toTime, t.locale)}<br />{t.pickups[draft.dropoff]}</dd></div>
            </dl>
            <p className="amount"><Price mad={(catalog[car.id]?.pricePerDay ?? 0) * days} locale={t.locale} /><span>{b.total}, {b.days(days)}</span></p>
          </aside>
          <form className="card" noValidate onSubmit={submit}>
            <Field id="book-name" label={b.name} error={errorFor('name')} wide>
              <input id="book-name" autoComplete="name" maxLength={120} value={draft.name} aria-invalid={Boolean(errorFor('name'))} onChange={(e) => change({ name: e.target.value })} />
            </Field>
            <Field id="book-email" label={b.email} error={errorFor('email')}>
              <input id="book-email" type="email" autoComplete="email" maxLength={160} value={draft.email} aria-invalid={Boolean(errorFor('email'))} onChange={(e) => change({ email: e.target.value })} />
            </Field>
            <Field id="book-phone" label={b.phone} error={errorFor('phone')}>
              <input id="book-phone" type="tel" autoComplete="tel" maxLength={40} placeholder={b.phoneHint} value={draft.phone} aria-invalid={Boolean(errorFor('phone'))} onChange={(e) => change({ phone: e.target.value })} />
            </Field>
            <Field id="book-licence" label={b.licence} error={errorFor('licence')}>
              <input id="book-licence" autoComplete="country-name" maxLength={80} value={draft.licence} aria-invalid={Boolean(errorFor('licence'))} onChange={(e) => change({ licence: e.target.value })} />
            </Field>
            <Field id="book-arrival" label={b.arrival}>
              <input id="book-arrival" maxLength={80} value={draft.arrival} onChange={(e) => change({ arrival: e.target.value })} />
            </Field>
            <Field id="book-note" label={b.note} wide>
              <textarea id="book-note" rows={2} maxLength={1000} placeholder={b.notePlaceholder} value={draft.note} onChange={(e) => change({ note: e.target.value })} />
            </Field>
            <p className="wide">{b.payment}</p>
            <button className="btn wide" disabled={busy}>{busy ? b.sending : b.submit}</button>
          </form>
        </div>
      )}

      {step === 'done' && done && (
        <div className="card done" role="status">
          <h3 className="wide">{demo ? b.demoDone : testSite ? b.testDone : b.doneTitle}</h3>
          {!demo && !testSite && <p className="wide">{b.doneText}</p>}
          <p className="amount wide"><b>{done.confirmation.reference}</b><Price mad={done.confirmation.total} locale={t.locale} /></p>
          <pre className="wide">{message}</pre>
          <div className="actions wide">
            {contact.whatsapp && <a className="btn" href={whatsappLink(contact.whatsapp, message)} target="_blank" rel="noreferrer">{b.whatsapp}</a>}
            <button type="button" className="btn dark" onClick={copy}>{copied ? b.copied : b.copy}</button>
            {contact.instagram && <a className="btn dark" href={`https://ig.me/m/${contact.instagram}`} target="_blank" rel="noreferrer">{b.instagram}</a>}
            <button type="button" className="btn plain" onClick={() => { update({ from: '', to: '', note: '', arrival: '' }); goTo('trip') }}>{b.again}</button>
          </div>
        </div>
      )}
    </section>
  )
}
