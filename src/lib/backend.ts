import { fleet, type CarId } from '../config'
import { endOf, rentalDays, startOf, type Confirmation, type Draft } from './booking'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

/** Sans Supabase, le site tourne en démonstration : prix d'exemple, rien n'est enregistré. */
export const demo = !url || !key

/** Site public de test : les réservations sont enregistrées, mais les prix sont inventés. */
export const testSite = import.meta.env.VITE_TEST_SITE === 'true'

export interface Offer {
  model: string
  pricePerDay: number
}
export type Catalog = Partial<Record<CarId, Offer>>

export type BookingFailure = 'unavailable' | 'dates' | 'tooMany' | 'network'

async function connect() {
  // Chargé à la demande : la page d'accueil n'attend pas cette bibliothèque.
  const { createClient } = await import('@supabase/supabase-js')
  return createClient(url!, key!, { auth: { persistSession: false } })
}

let client: ReturnType<typeof connect> | undefined
const supabase = () => (client ??= connect())

export async function loadCatalog(): Promise<Catalog> {
  if (demo) return Object.fromEntries(fleet.map((c) => [c.id, { model: '', pricePerDay: c.demoPrice }]))
  const { data, error } = await (await supabase()).from('voitures').select('id, modele, prix_jour')
  if (error) throw error
  return Object.fromEntries(data.map((v) => [v.id, { model: v.modele, pricePerDay: Number(v.prix_jour) }]))
}

/** Voitures libres pendant toute la période. */
export async function findAvailable(draft: Draft): Promise<Set<CarId>> {
  if (demo) return new Set(fleet.map((c) => c.id))
  const { data, error } = await (await supabase()).rpc('disponibilites', { p_debut: startOf(draft), p_fin: endOf(draft) })
  if (error) throw error
  return new Set((data as { id: CarId; disponible: boolean }[]).filter((v) => v.disponible).map((v) => v.id))
}

const failures: Record<string, BookingFailure> = { indisponible: 'unavailable', dates_invalides: 'dates', trop_de_demandes: 'tooMany' }

export async function book(draft: Draft, lang: string, catalog: Catalog): Promise<Confirmation | BookingFailure> {
  if (demo) {
    const days = rentalDays(draft)
    return { reference: 'DEMO', days, total: days * catalog[draft.car]!.pricePerDay }
  }
  try {
    const { data, error } = await (await supabase())
      .rpc('reserver', {
        p_voiture: draft.car, p_debut: startOf(draft), p_fin: endOf(draft), p_lieu_depart: draft.pickup, p_lieu_retour: draft.dropoff,
        p_nom: draft.name, p_email: draft.email, p_telephone: draft.phone, p_pays_permis: draft.licence,
        p_arrivee: draft.arrival, p_message: draft.note, p_langue: lang,
      })
      .single<{ reference: string; jours: number; total: number }>()
    if (error) return failures[error.message] ?? 'network'
    return { reference: data.reference, days: data.jours, total: Number(data.total) }
  } catch {
    return 'network'
  }
}
