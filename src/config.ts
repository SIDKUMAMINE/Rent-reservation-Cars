import type { CarKind } from './scenes/Car'

/**
 * Tout ce que l'agence doit pouvoir modifier est ici.
 * Un champ laissé vide n'apparaît pas sur le site.
 */
export const contact = {
  /** Numéro WhatsApp au format international, chiffres seulement (ex. 212 suivi du numéro sans le 0). */
  whatsapp: '212669059123',
  /** Téléphone tel qu'il doit être affiché. */
  phone: '+212 669-059123',
  email: '',
  /** Nom du compte Instagram, sans @. */
  instagram: 'rent_car_baraka',
  address: '',
  /**
   * Lieu exact sur la carte Google : coordonnées (« 35.7595,-5.8340 ») ou nom de la fiche Google.
   * Vide : la carte suit l'adresse ci-dessus ou, sans adresse, montre toute la ville.
   */
  mapPlace: '',
}

/** Photo de l'accueil dans public/, ex. "photos/accueil.jpg". Vide : le décor dessiné de Tanger. */
export const heroPhoto = ''

/** Dirhams pour 1 euro (environ 11 en décembre 2026). Sert au prix indicatif en euros ; 0 pour le masquer. */
export const madPerEuro = 11

export type CarId = 'ibiza' | 'c4' | 'c4-hybride' | 'a3' | 't-roc' | 'c5-aircross' | 'berlingo' | 'touareg'

export interface FleetCar {
  id: CarId
  kind: CarKind
  seats: number
  bags: number
  doors: number
  /** Prix d'exemple en dirhams, affiché seulement en démonstration. Les vrais prix sont dans Supabase. */
  demoPrice: number
  /** Photo dans public/, ex. "photos/suv.jpg". Vide : la voiture est dessinée. */
  photo: string
  paint: string
  stage: string
  ink: string
}

export const fleet: FleetCar[] = [
  { id: 'ibiza', kind: 'hatch', seats: 5, bags: 2, doors: 5, demoPrice: 300, photo: '', paint: '#ffffff', stage: '#1746a2', ink: '#ffffff' },
  { id: 'c4', kind: 'hatch', seats: 5, bags: 3, doors: 5, demoPrice: 400, photo: '', paint: '#1b2330', stage: '#efb63f', ink: '#0b1d3a' },
  { id: 'c4-hybride', kind: 'hatch', seats: 5, bags: 3, doors: 5, demoPrice: 450, photo: '', paint: '#c9ccd2', stage: '#0f6b52', ink: '#ffffff' },
  { id: 'a3', kind: 'hatch', seats: 5, bags: 3, doors: 5, demoPrice: 550, photo: '', paint: '#8a1f1f', stage: '#e9dcc3', ink: '#0b1d3a' },
  { id: 't-roc', kind: 'suv', seats: 5, bags: 3, doors: 5, demoPrice: 550, photo: '', paint: '#1746a2', stage: '#a9d8f3', ink: '#0b1d3a' },
  { id: 'c5-aircross', kind: 'suv', seats: 5, bags: 4, doors: 5, demoPrice: 600, photo: '', paint: '#1b2330', stage: '#b83f24', ink: '#ffffff' },
  { id: 'berlingo', kind: 'van', seats: 5, bags: 5, doors: 5, demoPrice: 500, photo: '', paint: '#ffffff', stage: '#0f6b52', ink: '#ffffff' },
  { id: 'touareg', kind: 'suv', seats: 5, bags: 5, doors: 5, demoPrice: 1200, photo: '', paint: '#c9ccd2', stage: '#1746a2', ink: '#ffffff' },
]

export const pickupIds = ['airport', 'port', 'tangerMed', 'station', 'hotel'] as const
export type PickupId = (typeof pickupIds)[number]
