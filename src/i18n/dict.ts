import type { CarId, PickupId } from '../config'
import type { BookingFailure } from '../lib/backend'
import type { DraftError } from '../lib/booking'

export type Lang = 'fr' | 'en' | 'es'
export type StopId = 'spartel' | 'asilah' | 'tetouan' | 'chaouen'

export interface Dict {
  locale: string
  pageTitle: string
  pageDescription: string
  nav: { fleet: string; road: string; tips: string; book: string; lang: string }
  hero: { title: string; text: string; go: string; spain: string }
  fleet: {
    title: string
    choose: string
    seats: (n: number) => string
    bags: (n: number) => string
    doors: (n: number) => string
    onRequest: string
    perDay: string
    ask: string
    cars: Record<CarId, { name: string; text: string }>
  }
  road: { title: string; from: string; about: string; stops: Record<StopId, { name: string; time: string; text: string }> }
  booking: {
    title: string
    text: string
    demo: string
    testSite: string
    testDone: string
    steps: [string, string, string]
    from: string
    to: string
    time: string
    pickup: string
    dropoff: string
    search: string
    searching: string
    searchFailed: string
    noCar: string
    free: string
    taken: string
    choose: string
    total: string
    days: (n: number) => string
    car: string
    change: string
    name: string
    email: string
    phone: string
    phoneHint: string
    licence: string
    arrival: string
    note: string
    notePlaceholder: string
    payment: string
    submit: string
    sending: string
    doneTitle: string
    doneText: string
    demoDone: string
    reference: string
    messageIntro: string
    whatsapp: string
    instagram: string
    copy: string
    copied: string
    again: string
    errors: Record<DraftError, string>
    failures: Record<BookingFailure, string>
  }
  pickups: Record<PickupId, string>
  tips: { title: string; speedTitle: string; speeds: [string, string, string]; items: { q: string; a: string }[]; helpTitle: string; help: [string, string, string] }
  location: { title: string; area: string; delivery: string; open: string; mapTitle: string }
  footer: { title: string; line: string; top: string }
}

const fr: Dict = {
  locale: 'fr-FR',
  pageTitle: 'Location de voiture à Tanger, Maroc | El Baraka',
  pageDescription: "Réservez en ligne votre voiture de location à Tanger avant votre voyage. Prise en charge à l'aéroport, au port ou à votre hôtel, puis en route vers Chefchaouen, Asilah et Tétouan.",
  nav: { fleet: 'Voitures', road: 'Escapades', tips: 'Conduire au Maroc', book: 'Réserver', lang: 'Langue' },
  hero: {
    title: 'Louez votre voiture à Tanger',
    text: 'Réservez en ligne avant votre voyage. Des voitures confortables et élégantes, livrées à Tanger.',
    go: 'Voir les voitures', spain: 'Espagne',
  },
  fleet: {
    title: 'Quelle voiture pour votre voyage ?',
    choose: 'Choisir une voiture',
    seats: (n) => `${n} places`, bags: (n) => `${n} valises`, doors: (n) => `${n} portes`,
    onRequest: 'Prix sur demande', perDay: 'par jour', ask: 'Réserver cette voiture',
    cars: {
      ibiza: { name: 'SEAT Ibiza', text: 'Courte et maniable, elle se gare facilement près de la médina.' },
      c4: { name: 'Citroën C4', text: 'Confortable en ville comme sur autoroute, avec un grand coffre pour les bagages.' },
      'c4-hybride': { name: 'Citroën C4 hybride', text: 'Moteur essence et hybride, pour rouler en douceur en ville et sur la côte.' },
      a3: { name: 'Audi A3', text: 'Compacte et soignée, agréable en ville comme sur les longs trajets.' },
      't-roc': { name: 'Volkswagen T-Roc', text: 'Une position haute, pratique sur les routes de montagne du Rif.' },
      'c5-aircross': { name: 'Citroën C5 Aircross', text: 'De la place et du confort pour les longs trajets avec bagages.' },
      berlingo: { name: 'Citroën Berlingo', text: 'Un grand coffre et des portes coulissantes, pratique en famille.' },
      touareg: { name: 'Volkswagen Touareg', text: 'Un grand SUV confortable pour voyager loin avec beaucoup de bagages.' },
    },
  },
  road: {
    title: 'Où aller depuis Tanger', from: 'depuis Tanger', about: 'environ',
    stops: {
      spartel: { name: 'Cap Spartel', time: 'moins de 30 min', text: "Le phare domine le point où l'Atlantique rejoint la Méditerranée. Les grottes d'Hercule sont tout près." },
      asilah: { name: 'Asilah', time: '45 min', text: "Des remparts au bord de l'océan et une médina blanche couverte de peintures murales." },
      tetouan: { name: 'Tétouan', time: '1 h', text: "Une ville blanche au pied du Rif, dont la médina est classée au patrimoine mondial de l'UNESCO." },
      chaouen: { name: 'Chefchaouen', time: '2 h', text: 'Des ruelles bleues accrochées à la montagne. Partez tôt pour en profiter avant la foule.' },
    },
  },
  booking: {
    title: 'Réservez votre voiture',
    text: 'Réservez depuis chez vous, sans compte. Votre voiture vous attend à votre arrivée à Tanger.',
    testSite: "Site de test : les prix sont des exemples et aucune voiture ne sera remise. N'entrez pas vos vraies coordonnées.",
    testDone: "Test réussi : la réservation est enregistrée, mais aucune voiture ne sera remise.",
    demo: "Démonstration : les prix sont des exemples et aucune réservation n'est enregistrée.",
    steps: ['Dates', 'Voiture', 'Coordonnées'],
    from: 'Départ', to: 'Retour', time: 'Heure', pickup: 'Lieu de départ', dropoff: 'Lieu de retour',
    search: 'Voir les voitures', searching: 'Recherche en cours', searchFailed: 'La recherche a échoué. Vérifiez votre connexion et réessayez.',
    noCar: "Aucune voiture n'est libre à ces dates. Essayez d'autres dates.",
    free: 'Disponible', taken: 'Indisponible à ces dates', choose: 'Choisir', total: 'Total',
    days: (n) => (n === 1 ? '1 jour' : `${n} jours`), car: 'Voiture', change: 'Modifier',
    name: 'Nom du conducteur', email: 'E-mail', phone: 'Téléphone', phoneHint: "Avec l'indicatif, ex. +33",
    licence: 'Pays du permis', arrival: 'Vol ou ferry (facultatif)', note: 'Message (facultatif)', notePlaceholder: "Siège enfant, nom de l'hôtel",
    payment: "Aucun paiement en ligne. L'agence convient du paiement avec vous.",
    submit: 'Réserver', sending: 'Réservation en cours',
    doneTitle: 'Votre réservation est enregistrée', doneText: "La voiture est bloquée pour vous. L'agence vous contacte pour confirmer la remise. Gardez votre référence.",
    demoDone: "Démonstration : cette réservation n'a pas été enregistrée.",
    reference: 'Référence', messageIntro: 'Bonjour El Baraka, voici ma réservation.',
    whatsapp: 'Écrire sur WhatsApp', instagram: 'Écrire sur Instagram', copy: 'Copier le récapitulatif', copied: 'Récapitulatif copié', again: 'Nouvelle réservation',
    errors: {
      from: 'Choisissez une date de départ.', fromPast: 'Cette heure de départ est déjà passée.', to: 'Choisissez une date de retour.',
      toBefore: 'Le retour doit être après le départ.', tooLong: 'La durée maximale est de 90 jours.', name: 'Indiquez le nom du conducteur.',
      email: 'Indiquez un e-mail valide.', phone: "Indiquez votre numéro avec l'indicatif du pays, par exemple +33.", licence: 'Indiquez le pays de votre permis.',
    },
    failures: {
      unavailable: "Cette voiture vient d'être réservée. Choisissez-en une autre.", dates: 'Ces dates ne sont plus valables. Modifiez-les.',
      tooMany: "Vous avez déjà plusieurs réservations en attente. Contactez l'agence.", network: "La réservation n'a pas pu être confirmée. Avant de réessayer, vérifiez votre connexion ou contactez l'agence.",
    },
  },
  pickups: { airport: 'Aéroport Tanger Ibn Battouta', port: 'Port Tanger Ville', tangerMed: 'Port Tanger Med', station: 'Gare Tanger Ville', hotel: 'Mon hôtel' },
  tips: {
    title: 'Conduire au Maroc', speedTitle: 'Vitesses maximales habituelles', speeds: ['en ville', 'sur route', 'sur autoroute'],
    items: [
      { q: 'Mon permis étranger est-il valable ?', a: "Oui, un permis étranger en cours de validité permet de conduire pendant un an au maximum à partir du début du séjour. Un permis international est conseillé, surtout si le vôtre n'est pas en caractères latins." },
      { q: 'De quel côté roule-t-on ?', a: "On roule à droite, comme en France et en Espagne. Dans les ronds-points, suivez les panneaux et avancez prudemment." },
      { q: "L'autoroute est-elle payante ?", a: "Oui. Gardez des dirhams en espèces pour les péages, notamment sur l'axe Tanger, Asilah, Rabat." },
      { q: 'Et les contrôles de vitesse ?', a: "Les radars sont fréquents, à l'entrée des villes comme sur autoroute. Gardez votre permis, votre passeport et le contrat de location à portée de main." },
    ],
    helpTitle: "Numéros d'urgence", help: ['Police, en ville', 'Gendarmerie, hors des villes', 'Ambulance et pompiers'],
  },
  location: { title: 'Où nous trouver', area: 'Tanja Balia et Boukhalef, Tanger', delivery: 'Livraison de la voiture possible à Tanger.', open: 'Ouvrir dans Google Maps', mapTitle: 'Carte Google Maps de Tanger' },
  footer: { title: 'Une question avant de partir ?', line: 'Location de voitures à Tanger, Maroc', top: 'Haut de page' },
}

const en: Dict = {
  locale: 'en-GB',
  pageTitle: 'Car rental in Tangier, Morocco | El Baraka',
  pageDescription: 'Book your rental car in Tangier online before you travel. Pick up at the airport, the port or your hotel, then drive to Chefchaouen, Asilah and Tetouan.',
  nav: { fleet: 'Cars', road: 'Day trips', tips: 'Driving in Morocco', book: 'Book now', lang: 'Language' },
  hero: {
    title: 'Rent a car in Tangier',
    text: 'Book online before you travel. Comfortable, elegant cars delivered in Tangier.',
    go: 'See available cars', spain: 'Spain',
  },
  fleet: {
    title: 'Which car for your trip?',
    choose: 'Choose a car',
    seats: (n) => `${n} seats`, bags: (n) => `${n} suitcases`, doors: (n) => `${n} doors`,
    onRequest: 'Price on request', perDay: 'per day', ask: 'Book this car',
    cars: {
      ibiza: { name: 'SEAT Ibiza', text: 'Short and nimble, it is easy to park near the medina.' },
      c4: { name: 'Citroën C4', text: 'Comfortable in town and on the motorway, with a good-sized boot for your luggage.' },
      'c4-hybride': { name: 'Citroën C4 hybrid', text: 'A petrol hybrid engine, for a smooth drive in town and along the coast.' },
      a3: { name: 'Audi A3', text: 'Compact and refined, a pleasure in town and on longer drives.' },
      't-roc': { name: 'Volkswagen T-Roc', text: 'A high seat, handy on the mountain roads of the Rif.' },
      'c5-aircross': { name: 'Citroën C5 Aircross', text: 'Space and comfort for long drives with luggage.' },
      berlingo: { name: 'Citroën Berlingo', text: 'A huge boot and sliding doors, handy for families.' },
      touareg: { name: 'Volkswagen Touareg', text: 'A large, comfortable SUV for long trips with plenty of luggage.' },
    },
  },
  road: {
    title: 'Where to go from Tangier', from: 'from Tangier', about: 'about',
    stops: {
      spartel: { name: 'Cape Spartel', time: 'under 30 min', text: 'The lighthouse stands above the point where the Atlantic meets the Mediterranean. The Caves of Hercules are close by.' },
      asilah: { name: 'Asilah', time: '45 min', text: 'Ramparts on the ocean and a white medina covered in murals.' },
      tetouan: { name: 'Tetouan', time: '1 h', text: 'A white city at the foot of the Rif, with a medina on the UNESCO World Heritage list.' },
      chaouen: { name: 'Chefchaouen', time: '2 h', text: 'Blue lanes climbing the mountainside. Leave early to enjoy them before the crowds.' },
    },
  },
  booking: {
    title: 'Book your car',
    text: 'Book from home, no account needed. Your car is waiting when you arrive in Tangier.',
    testSite: 'Test site: prices are examples and no car will be provided. Please do not enter your real details.',
    testDone: 'Test successful: the booking was saved, but no car will be provided.',
    demo: 'Demo: prices are examples and no booking is saved.',
    steps: ['Dates', 'Car', 'Your details'],
    from: 'Pick-up', to: 'Return', time: 'Time', pickup: 'Pick-up place', dropoff: 'Return place',
    search: 'See available cars', searching: 'Searching', searchFailed: 'The search failed. Check your connection and try again.',
    noCar: 'No car is free on these dates. Try different dates.',
    free: 'Available', taken: 'Not available on these dates', choose: 'Choose', total: 'Total',
    days: (n) => (n === 1 ? '1 day' : `${n} days`), car: 'Car', change: 'Change',
    name: 'Driver’s name', email: 'Email', phone: 'Phone', phoneHint: 'With country code, e.g. +44',
    licence: 'Country of your licence', arrival: 'Flight or ferry (optional)', note: 'Message (optional)', notePlaceholder: 'Child seat, hotel name',
    payment: 'No online payment. The agency arranges payment with you.',
    submit: 'Book now', sending: 'Booking',
    doneTitle: 'Your booking is saved', doneText: 'The car is held for you. The agency will contact you to confirm the handover. Keep your reference.',
    demoDone: 'Demo: this booking was not saved.',
    reference: 'Reference', messageIntro: 'Hello El Baraka, here is my booking.',
    whatsapp: 'Message on WhatsApp', instagram: 'Message on Instagram', copy: 'Copy the summary', copied: 'Summary copied', again: 'New booking',
    errors: {
      from: 'Choose a pick-up date.', fromPast: 'This pick-up time has already passed.', to: 'Choose a return date.',
      toBefore: 'The return must be after the pick-up.', tooLong: 'The longest rental is 90 days.', name: 'Enter the driver’s name.',
      email: 'Enter a valid email.', phone: 'Enter your number with the country code, for example +44.', licence: 'Enter the country of your licence.',
    },
    failures: {
      unavailable: 'This car has just been booked. Please choose another one.', dates: 'These dates are no longer valid. Please change them.',
      tooMany: 'You already have several pending bookings. Please contact the agency.', network: 'We could not confirm the booking. Before trying again, check your connection or contact the agency.',
    },
  },
  pickups: { airport: 'Tangier Ibn Battouta Airport', port: 'Tanger Ville port', tangerMed: 'Tanger Med port', station: 'Tanger Ville station', hotel: 'My hotel' },
  tips: {
    title: 'Driving in Morocco', speedTitle: 'Usual speed limits', speeds: ['in towns', 'on main roads', 'on motorways'],
    items: [
      { q: 'Is my foreign licence valid?', a: 'Yes, a valid foreign licence lets you drive for up to one year from the start of your stay. An international permit is recommended, especially if yours is not in Latin script.' },
      { q: 'Which side do people drive on?', a: 'On the right, as in France and Spain. At roundabouts, follow the signs and move forward carefully.' },
      { q: 'Are motorways tolled?', a: 'Yes. Keep some dirhams in cash for the tolls, especially on the Tangier, Asilah, Rabat route.' },
      { q: 'What about speed checks?', a: 'Speed cameras are common, both at the edge of towns and on motorways. Keep your licence, passport and rental contract within reach.' },
    ],
    helpTitle: 'Emergency numbers', help: ['Police, in towns', 'Gendarmerie, outside towns', 'Ambulance and fire'],
  },
  location: { title: 'Where to find us', area: 'Tanja Balia and Boukhalef, Tangier', delivery: 'We can deliver the car to you in Tangier.', open: 'Open in Google Maps', mapTitle: 'Google Maps view of Tangier' },
  footer: { title: 'Any questions before you travel?', line: 'Car rental in Tangier, Morocco', top: 'Back to top' },
}

const es: Dict = {
  locale: 'es-ES',
  pageTitle: 'Alquiler de coches en Tánger, Marruecos | El Baraka',
  pageDescription: 'Reserve en línea su coche de alquiler en Tánger antes de viajar. Recogida en el aeropuerto, el puerto o su hotel, y en ruta hacia Chefchaouen, Asilah y Tetuán.',
  nav: { fleet: 'Coches', road: 'Excursiones', tips: 'Conducir en Marruecos', book: 'Reservar', lang: 'Idioma' },
  hero: {
    title: 'Alquile su coche en Tánger',
    text: 'Reserve en línea antes de viajar. Coches cómodos y elegantes, entregados en Tánger.',
    go: 'Ver coches', spain: 'España',
  },
  fleet: {
    title: '¿Qué coche para su viaje?',
    choose: 'Elegir un coche',
    seats: (n) => `${n} plazas`, bags: (n) => `${n} maletas`, doors: (n) => `${n} puertas`,
    onRequest: 'Precio a consultar', perDay: 'al día', ask: 'Reservar este coche',
    cars: {
      ibiza: { name: 'SEAT Ibiza', text: 'Corto y ágil, se aparca con facilidad cerca de la medina.' },
      c4: { name: 'Citroën C4', text: 'Cómodo en ciudad y en autopista, con un buen maletero para el equipaje.' },
      'c4-hybride': { name: 'Citroën C4 híbrido', text: 'Motor híbrido de gasolina, para conducir con suavidad en ciudad y por la costa.' },
      a3: { name: 'Audi A3', text: 'Compacto y cuidado, agradable en ciudad y en trayectos largos.' },
      't-roc': { name: 'Volkswagen T-Roc', text: 'Posición elevada, práctica en las carreteras de montaña del Rif.' },
      'c5-aircross': { name: 'Citroën C5 Aircross', text: 'Espacio y comodidad para trayectos largos con equipaje.' },
      berlingo: { name: 'Citroën Berlingo', text: 'Gran maletero y puertas correderas, práctico para familias.' },
      touareg: { name: 'Volkswagen Touareg', text: 'Un SUV grande y cómodo para viajar lejos con mucho equipaje.' },
    },
  },
  road: {
    title: 'Adónde ir desde Tánger', from: 'desde Tánger', about: 'unos',
    stops: {
      spartel: { name: 'Cabo Espartel', time: 'menos de 30 min', text: 'El faro domina el punto donde el Atlántico se une al Mediterráneo. Las grutas de Hércules están muy cerca.' },
      asilah: { name: 'Asilah', time: '45 min', text: 'Murallas junto al océano y una medina blanca cubierta de murales.' },
      tetouan: { name: 'Tetuán', time: '1 h', text: 'Una ciudad blanca al pie del Rif, con una medina declarada Patrimonio Mundial por la UNESCO.' },
      chaouen: { name: 'Chefchaouen', time: '2 h', text: 'Callejuelas azules en la ladera de la montaña. Salga temprano para verlas antes de que se llenen.' },
    },
  },
  booking: {
    title: 'Reserve su coche',
    text: 'Reserve desde casa, sin crear una cuenta. Su coche le espera a su llegada a Tánger.',
    testSite: 'Sitio de prueba: los precios son ejemplos y no se entregará ningún coche. No introduzca sus datos reales.',
    testDone: 'Prueba correcta: la reserva se ha guardado, pero no se entregará ningún coche.',
    demo: 'Demostración: los precios son ejemplos y no se guarda ninguna reserva.',
    steps: ['Fechas', 'Coche', 'Sus datos'],
    from: 'Recogida', to: 'Devolución', time: 'Hora', pickup: 'Lugar de recogida', dropoff: 'Lugar de devolución',
    search: 'Ver coches disponibles', searching: 'Buscando', searchFailed: 'La búsqueda ha fallado. Compruebe su conexión e inténtelo de nuevo.',
    noCar: 'No hay coches libres en esas fechas. Pruebe con otras.',
    free: 'Disponible', taken: 'No disponible en esas fechas', choose: 'Elegir', total: 'Total',
    days: (n) => (n === 1 ? '1 día' : `${n} días`), car: 'Coche', change: 'Cambiar',
    name: 'Nombre del conductor', email: 'Correo electrónico', phone: 'Teléfono', phoneHint: 'Con prefijo, p. ej. +34',
    licence: 'País del permiso', arrival: 'Vuelo o ferry (opcional)', note: 'Mensaje (opcional)', notePlaceholder: 'Silla infantil, nombre del hotel',
    payment: 'Sin pago en línea. La agencia acuerda el pago con usted.',
    submit: 'Reservar', sending: 'Reservando',
    doneTitle: 'Su reserva está registrada', doneText: 'El coche queda bloqueado para usted. La agencia le contactará para confirmar la entrega. Guarde su referencia.',
    demoDone: 'Demostración: esta reserva no se ha guardado.',
    reference: 'Referencia', messageIntro: 'Hola El Baraka, esta es mi reserva.',
    whatsapp: 'Escribir por WhatsApp', instagram: 'Escribir por Instagram', copy: 'Copiar el resumen', copied: 'Resumen copiado', again: 'Nueva reserva',
    errors: {
      from: 'Elija una fecha de recogida.', fromPast: 'Esta hora de recogida ya ha pasado.', to: 'Elija una fecha de devolución.',
      toBefore: 'La devolución debe ser posterior a la recogida.', tooLong: 'La duración máxima es de 90 días.', name: 'Indique el nombre del conductor.',
      email: 'Indique un correo válido.', phone: 'Indique su número con el prefijo del país, por ejemplo +34.', licence: 'Indique el país de su permiso.',
    },
    failures: {
      unavailable: 'Este coche acaba de reservarse. Elija otro.', dates: 'Estas fechas ya no son válidas. Cámbielas.',
      tooMany: 'Ya tiene varias reservas pendientes. Contacte con la agencia.', network: 'No se pudo confirmar la reserva. Antes de reintentarlo, compruebe su conexión o contacte con la agencia.',
    },
  },
  pickups: { airport: 'Aeropuerto Tánger Ibn Battouta', port: 'Puerto Tanger Ville', tangerMed: 'Puerto Tanger Med', station: 'Estación Tanger Ville', hotel: 'Mi hotel' },
  tips: {
    title: 'Conducir en Marruecos', speedTitle: 'Límites de velocidad habituales', speeds: ['en ciudad', 'en carretera', 'en autopista'],
    items: [
      { q: '¿Es válido mi permiso extranjero?', a: 'Sí, un permiso extranjero en vigor permite conducir durante un máximo de un año desde el inicio de la estancia. Se recomienda un permiso internacional, sobre todo si el suyo no está en caracteres latinos.' },
      { q: '¿Por qué lado se circula?', a: 'Por la derecha, como en Francia y España. En las rotondas, siga las señales y avance con prudencia.' },
      { q: '¿Las autopistas son de peaje?', a: 'Sí. Lleve dírhams en efectivo para los peajes, sobre todo en el eje Tánger, Asilah, Rabat.' },
      { q: '¿Y los controles de velocidad?', a: 'Los radares son frecuentes, tanto a la entrada de las ciudades como en autopista. Tenga a mano el permiso, el pasaporte y el contrato de alquiler.' },
    ],
    helpTitle: 'Teléfonos de emergencia', help: ['Policía, en ciudad', 'Gendarmería, fuera de las ciudades', 'Ambulancia y bomberos'],
  },
  location: { title: 'Dónde estamos', area: 'Tanja Balia y Boukhalef, Tánger', delivery: 'Podemos entregarle el coche en Tánger.', open: 'Abrir en Google Maps', mapTitle: 'Mapa de Tánger en Google Maps' },
  footer: { title: '¿Alguna pregunta antes de viajar?', line: 'Alquiler de coches en Tánger, Marruecos', top: 'Volver arriba' },
}

export const dicts: Record<Lang, Dict> = { en, es, fr }

export const langs = Object.keys(dicts) as Lang[]

/** Chaque langue a sa propre adresse, pour que Google puisse les proposer séparément. */
export const pagePath: Record<Lang, string> = { en: '', es: 'es/', fr: 'fr/' }

/** L'aperçu tient dans un seul fichier : la langue y change sans changer de page. */
export const singlePage = import.meta.env.MODE === 'apercu'

/** Chemin vers la racine du site depuis la page d'une langue. */
export const rootFrom = (lang: Lang) => (singlePage || !pagePath[lang] ? './' : '../')

export function initialLang(): Lang {
  if (!singlePage) return langs.find((l) => pagePath[l] && location.pathname.includes(`/${pagePath[l]}`)) ?? 'en'
  const nav = navigator.language.slice(0, 2)
  return nav in dicts ? (nav as Lang) : 'en'
}

/** Retient le choix du visiteur : la page d'accueil le suivra à la prochaine visite. */
export function rememberLang(lang: Lang) {
  try {
    localStorage.setItem('lang', lang)
  } catch {
    // Stockage indisponible : le site suivra la langue du navigateur.
  }
}
