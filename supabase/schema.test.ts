import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { beforeAll, expect, it } from 'vitest'

const db = new PGlite()

beforeAll(async () => {
  await db.exec('create role anon; create role authenticated; grant usage on schema public to anon;')
  await db.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'))
  await db.exec("update public.voitures set prix_jour = 300, actif = true, quantite = 1 where id = 't-roc'")
  await db.exec('set role anon')
}, 30_000)

const book = (from: string, to: string, email = 'ana@example.com', car = 't-roc') =>
  db.query<{ reference: string; jours: number; total: string }>(
    "select * from public.reserver($1, $2, $3, 'airport', 'port', 'Ana', $4, '+34600000000', 'Spain', 'IB1', '', 'es')",
    [car, from, to, email],
  )

it('calcule les jours et le total côté serveur', async () => {
  const { rows } = await book('2099-05-01 10:00', '2099-05-03 12:00')
  expect(rows[0].reference).toMatch(/^EB-[0-9A-F]{8}$/)
  expect(rows[0].jours).toBe(3)
  expect(Number(rows[0].total)).toBe(900)
})

it('refuse la même voiture sur une période déjà prise, mais accepte la suite', async () => {
  await expect(book('2099-05-02 10:00', '2099-05-04 10:00')).rejects.toThrow('indisponible')
  await expect(book('2099-05-03 12:00', '2099-05-05 12:00')).resolves.toBeTruthy()
})

it('compte les voitures prises au même moment, pas à la suite', async () => {
  await db.exec("reset role; update public.voitures set quantite = 2 where id = 't-roc'; set role anon")
  // Deux réservations à la suite occupent une seule des deux voitures.
  const { rows } = await db.query<{ id: string; disponible: boolean }>("select * from public.disponibilites('2099-05-01 10:00', '2099-05-05 12:00')")
  expect(rows).toEqual([{ id: 't-roc', disponible: true }])
})

it('refuse les dates passées, inversées et les voitures inactives', async () => {
  await expect(book('2020-01-01 10:00', '2020-01-02 10:00')).rejects.toThrow('dates_invalides')
  await expect(book('2099-07-02 10:00', '2099-07-01 10:00')).rejects.toThrow('dates_invalides')
  await expect(book('2099-07-01 10:00', '2099-07-02 10:00', 'b@example.com', 'c5-aircross')).rejects.toThrow('indisponible')
})

it('empêche les visiteurs de lire ou modifier les réservations', async () => {
  await expect(db.query('select * from public.reservations')).rejects.toThrow('permission denied')
  await expect(db.query("update public.voitures set prix_jour = 1")).rejects.toThrow('permission denied')
  expect((await db.query('select id from public.voitures')).rows).toEqual([{ id: 't-roc' }])
})

it('limite les réservations répétées', async () => {
  await book('2099-08-01 10:00', '2099-08-02 10:00')
  await expect(book('2099-09-01 10:00', '2099-09-02 10:00')).rejects.toThrow('trop_de_demandes')
})

it('ajoute les voitures et les prix de test', async () => {
  await db.exec('reset role')
  await db.exec(readFileSync(new URL('./exemples-test.sql', import.meta.url), 'utf8'))
  await db.exec('set role anon')
  const { rows } = await db.query<{ id: string; prix: number }>('select id, prix_jour::float as prix from public.voitures order by prix_jour, id')
  expect(rows).toEqual([
    { id: 'ibiza', prix: 300 }, { id: 'c4', prix: 400 }, { id: 'c4-hybride', prix: 450 }, { id: 'berlingo', prix: 500 }, { id: 'a3', prix: 550 }, { id: 't-roc', prix: 550 }, { id: 'c5-aircross', prix: 600 }, { id: 'touareg', prix: 1200 },
  ])
})
