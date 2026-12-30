import { describe, expect, it } from 'vitest'
import { dicts } from '../i18n/dict'
import { buildMessage, emptyDraft, formatPrice, moroccoNow, rentalDays, validateDriver, validateTrip, whatsappLink, type Draft } from './booking'

const draft: Draft = {
  ...emptyDraft, car: 't-roc', from: '2027-03-26', to: '2027-03-30', name: 'Ana', email: 'ana@example.com', phone: '+34 600 000 000', licence: 'Spain',
}

describe('rentalDays', () => {
  it('compte chaque période de 24 heures entamée', () => {
    expect(rentalDays(draft)).toBe(4)
    expect(rentalDays({ ...draft, toTime: '10:30' })).toBe(5)
    expect(rentalDays({ ...draft, to: draft.from, toTime: '18:00' })).toBe(1)
  })
  it('renvoie 0 pour une période vide ou inversée', () => {
    expect(rentalDays({ ...draft, to: '' })).toBe(0)
    expect(rentalDays({ ...draft, to: '2027-03-01' })).toBe(0)
  })
})

describe('validation', () => {
  it('accepte une réservation complète', () => {
    expect(validateTrip(draft, '2027-01-01T00:00')).toEqual([])
    expect(validateDriver(draft)).toEqual([])
  })
  it('contrôle les dates', () => {
    expect(validateTrip({ ...draft, from: '', to: '' }, '2027-01-01T00:00')).toEqual(['from', 'to'])
    expect(validateTrip(draft, '2027-03-26T11:00')).toContain('fromPast')
    expect(validateTrip({ ...draft, to: draft.from }, '2027-01-01T00:00')).toContain('toBefore')
    expect(validateTrip({ ...draft, to: '2027-09-01' }, '2027-01-01T00:00')).toContain('tooLong')
  })
  it("demande un e-mail valide et l'indicatif du pays", () => {
    expect(validateDriver({ ...draft, email: 'ana@', phone: '0600000000' })).toEqual(['email', 'phone'])
    expect(validateDriver({ ...draft, phone: '0034 600 000 000' })).toEqual([])
  })
})

it("utilise l'heure du Maroc", () => {
  expect(moroccoNow(new Date('2026-12-27T13:05:00Z'))).toMatch(/^2026-12-27T1[34]:05$/)
})

it('affiche le prix en dirhams et en euros', () => {
  expect(formatPrice(1100, 'en-GB', 11)).toEqual({ mad: '1,100 MAD', eur: '≈ 100 €' })
  expect(formatPrice(1100, 'en-GB', 0).eur).toBe('')
})

it('écrit la référence dans le message de chaque langue', () => {
  for (const t of Object.values(dicts)) {
    const text = buildMessage(draft, { reference: 'EB-1', days: 4, total: 1200 }, t)
    expect(text).toContain('EB-1')
    expect(text).toContain(t.fleet.cars['t-roc'].name)
  }
  expect(whatsappLink('+212 600-000000', 'a & b')).toBe('https://wa.me/212600000000?text=a%20%26%20b')
})
