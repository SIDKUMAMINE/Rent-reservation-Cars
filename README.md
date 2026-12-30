# El Baraka, location de voitures à Tanger

[![CI](https://github.com/SIDKUMAMINE/Rent-reservation-Cars/actions/workflows/ci.yml/badge.svg)](https://github.com/SIDKUMAMINE/Rent-reservation-Cars/actions/workflows/ci.yml)

Site de réservation en ligne pour les touristes étrangers, en anglais, espagnol et français : choix des dates, voitures disponibles avec le prix total, coordonnées et référence de réservation.

## Technique

- **Interface** : React, TypeScript, Vite et Motion pour les animations.
- **Base de données** : Supabase (PostgreSQL). Une fonction SQL calcule le prix et refuse les réservations en double.
- **Tests** : Vitest, et PGlite pour tester le vrai schéma SQL sans serveur.
- **Intégration continue** : GitHub Actions lance les tests et la compilation à chaque modification.

Le site fonctionne pour l'instant en démonstration, avec des prix d'exemple.

## Lancer le site

```bash
npm install
npm run dev      # site en local
npm test         # tests
npm run build    # version à mettre en ligne, dans dist/
```

## À compléter avant la mise en ligne

Dans `src/config.ts` :

- `contact` : WhatsApp, téléphone, Instagram, e-mail et adresse. Un champ vide n'apparaît pas.
- `fleet` : photo, places, valises et couleur de chaque voiture. Placez les photos dans `public/photos/`. Sans photo, le site affiche un dessin.
- `heroPhoto` : photo de l'accueil.
- `madPerEuro` : taux pour le prix indicatif en euros, à mettre à jour de temps en temps.

Les textes sont dans `src/i18n/dict.ts` (anglais, espagnol, français). Le site suit la langue du navigateur, et s'affiche en anglais pour les autres langues.

## Activer les réservations

Sans Supabase, le site est en démonstration : prix d'exemple, rien n'est enregistré.

1. Créez un projet sur supabase.com et exécutez `supabase/schema.sql` dans l'éditeur SQL.
2. Dans la table `voitures`, renseignez `modele`, `quantite` et `prix_jour` (en dirhams), puis passez `actif` à `true`.
3. Copiez `.env.example` vers `.env.local`, puis renseignez l'URL et la clé publiable (`sb_publishable_…`).
4. Lancez `npm run build`.

Les réservations arrivent dans la table `reservations`. Passez `statut` à `confirmee` ou à `annulee` : une réservation annulée libère la voiture. La base refuse une réservation quand toutes les voitures de la catégorie sont prises, et calcule elle-même le prix.

À prévoir ensuite : un e-mail automatique à l'agence et au client, une protection anti-robots, et les pages de conditions de location et de confidentialité.
