import { expect, test } from 'vitest'
import { mapEmbedUrl, mapLinkUrl } from './map'

test('sans lieu précis, la carte montre la ville entière, sans adresse inventée', () => {
  const url = new URL(mapEmbedUrl('', 'es'))
  expect(url.searchParams.get('q')).toBe('Tanger, Maroc')
  expect(url.searchParams.get('z')).toBe('12')
  expect(url.searchParams.get('hl')).toBe('es')
  expect(url.searchParams.get('output')).toBe('embed')
})

test('avec un lieu précis, la carte et le lien le montrent de près', () => {
  const url = new URL(mapEmbedUrl('35.7595,-5.8340', 'fr'))
  expect(url.searchParams.get('q')).toBe('35.7595,-5.8340')
  expect(url.searchParams.get('z')).toBe('16')
  expect(new URL(mapLinkUrl('35.7595,-5.8340')).searchParams.get('query')).toBe('35.7595,-5.8340')
})
