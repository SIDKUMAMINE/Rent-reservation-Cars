import type { CarId, PickupId } from '../config'
import type { Dict } from '../i18n/dict'

export interface Draft {
  car: CarId
  from: string
  fromTime: string
  to: string
  toTime: string
  pickup: PickupId
  dropoff: PickupId
  name: string
  email: string
  phone: string
  licence: string
  arrival: string
  note: string
}

export interface Confirmation {
  reference: string
  days: number
  total: number
}

export type DraftError = 'from' | 'fromPast' | 'to' | 'toBefore' | 'tooLong' | 'name' | 'email' | 'phone' | 'licence'
export type DraftField = 'from' | 'to' | 'name' | 'email' | 'phone' | 'licence'

export const fieldOf: Record<DraftError, DraftField> = {
  from: 'from', fromPast: 'from', to: 'to', toBefore: 'to', tooLong: 'to', name: 'name', email: 'email', phone: 'phone', licence: 'licence',
}

export const emptyDraft: Draft = {
  car: 'citadine', from: '', fromTime: '10:00', to: '', toTime: '10:00', pickup: 'airport', dropoff: 'airport',
  name: '', email: '', phone: '', licence: '', arrival: '', note: '',
}

/** Heure locale du Maroc au format AAAA-MM-JJTHH:MM, quel que soit le fuseau du visiteur. */
export function moroccoNow(date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)!.value
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`
}

export const startOf = (d: Draft) => `${d.from}T${d.fromTime}`
export const endOf = (d: Draft) => `${d.to}T${d.toTime}`

// Les deux heures sont lues comme UTC : la durée ne dépend pas du fuseau du visiteur.
const hoursBetween = (a: string, b: string) => (Date.parse(`${b}Z`) - Date.parse(`${a}Z`)) / 3_600_000

/** Nombre de jours facturés : toute période de 24 heures entamée compte. */
export function rentalDays(d: Draft): number {
  if (!d.from || !d.to) return 0
  const hours = hoursBetween(startOf(d), endOf(d))
  return hours > 0 ? Math.ceil(hours / 24) : 0
}

export function validateTrip(d: Draft, now = moroccoNow()): DraftError[] {
  const errors: DraftError[] = []
  if (!d.from) errors.push('from')
  else if (startOf(d) < now) errors.push('fromPast')
  if (!d.to) errors.push('to')
  else if (d.from && endOf(d) <= startOf(d)) errors.push('toBefore')
  else if (rentalDays(d) > 90) errors.push('tooLong')
  return errors
}

export function validateDriver(d: Draft): DraftError[] {
  const errors: DraftError[] = []
  if (!d.name.trim()) errors.push('name')
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email.trim())) errors.push('email')
  // Indicatif du pays obligatoire : l'agence rappelle des numéros étrangers.
  if (!/^(\+|00)\d{7,16}$/.test(d.phone.replace(/[\s().-]/g, ''))) errors.push('phone')
  if (!d.licence.trim()) errors.push('licence')
  return errors
}

export function formatMoment(day: string, time: string, locale: string): string {
  if (!day) return ''
  const [y, m, n] = day.split('-').map(Number)
  const date = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(y, m - 1, n))
  return `${date}, ${time}`
}

export function formatPrice(mad: number, locale: string, madPerEuro: number): { mad: string; eur: string } {
  const n = (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)
  return { mad: `${n(mad)} MAD`, eur: madPerEuro > 0 ? `≈ ${n(mad / madPerEuro)} €` : '' }
}

export function buildMessage(d: Draft, confirmation: Confirmation, t: Dict): string {
  const b = t.booking
  return [
    b.messageIntro,
    `${b.reference}: ${confirmation.reference}`,
    `${b.car}: ${t.fleet.cars[d.car].name}`,
    `${b.from}: ${formatMoment(d.from, d.fromTime, t.locale)}, ${t.pickups[d.pickup]}`,
    `${b.to}: ${formatMoment(d.to, d.toTime, t.locale)}, ${t.pickups[d.dropoff]}`,
    `${b.name}: ${d.name.trim()}`,
  ].join('\n')
}

export function whatsappLink(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
