# El Baraka, location de voitures à Tanger

[![CI](https://github.com/SIDKUMAMINE/Rent-reservation-Cars/actions/workflows/ci.yml/badge.svg)](https://github.com/SIDKUMAMINE/Rent-reservation-Cars/actions/workflows/ci.yml)

Site de réservation en ligne pour les touristes étrangers, en anglais, espagnol et français : choix des dates, voitures disponibles avec le prix total, coordonnées et référence de réservation.

## Technique

- **Interface** : React, TypeScript, Vite et Motion pour les animations.
- **Base de données** : Supabase (PostgreSQL). Une fonction SQL calcule le prix et refuse les réservations en double.
- **Tests** : Vitest, et PGlite pour tester le vrai schéma SQL sans serveur.
- **Intégration continue** : GitHub Actions lance les tests et la compilation à chaque modification.

La version compilée utilise le projet Supabase de l'agence. `npm run dev` reste en démonstration, avec des prix d'exemple.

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
- `contact.mapPlace` : lieu exact de la carte Google Maps (coordonnées ou nom de la fiche Google). Vide, la carte suit l'adresse ou montre tout Tanger.
- `fleet` : photo, places, valises et couleur de chaque voiture. Placez les photos dans `public/photos/`. Sans photo, le site affiche un dessin.
- `heroPhoto` : photo de l'accueil.
- `madPerEuro` : taux pour le prix indicatif en euros, à mettre à jour de temps en temps.

Les textes sont dans `src/i18n/dict.ts` (anglais, espagnol, français). Chaque langue a son adresse : `/` en anglais, `/es/` et `/fr/`. La page d'accueil suit la langue du navigateur.

## Activer les réservations

L'adresse et la clé publique du projet Supabase sont dans `.env.production`, lu par `npm run build`. En local, `npm run dev` est en démonstration : prix d'exemple, rien n'est enregistré.

1. Exécutez une fois `supabase/schema.sql` dans l'[éditeur SQL du projet](https://supabase.com/dashboard/project/bzngjxpontcqahssqwhf/sql/new).
2. Dans la table `voitures`, renseignez `quantite` et `prix_jour` (en dirhams), puis passez `actif` à `true`.
3. Lancez `npm run build`.

Pour utiliser la vraie base en local, copiez `.env.production` vers `.env.local` : les réservations de test seront alors enregistrées.

Les réservations arrivent dans la table `reservations`. Passez `statut` à `confirmee` ou à `annulee` : une réservation annulée libère la voiture. La base refuse une réservation quand toutes les voitures de la catégorie sont prises, et calcule elle-même le prix.

## Site de test en ligne

Chaque modification de `main` met le site à jour sur GitHub Pages (`.github/workflows/deploy.yml`). Dans GitHub, choisissez une fois **Settings > Pages > Source : GitHub Actions**.

`supabase/exemples-test.sql` ajoute des quantités et des prix inventés. Tant que `VITE_TEST_SITE=true` dans `.env.production`, le site affiche un bandeau « site de test » et n'est pas indexé.

Avant l'ouverture aux vrais clients : mettez les vraies voitures et les vrais prix, effacez les réservations de test, passez `VITE_TEST_SITE` à `false` et choisissez un hébergement prévu pour un site commercial.

## Apparaître sur Google

`npm run build` écrit une page complète par langue, avec son titre, sa description et les liens vers les autres langues (`src/seo.ts`). Rien n'apparaît sur Google tant que `VITE_TEST_SITE=true`. À l'ouverture :

1. Dans `.env.production`, mettez le nom de domaine dans `VITE_SITE_URL` et passez `VITE_TEST_SITE` à `false`. Le plan du site `sitemap.xml` est alors créé.
2. Ajoutez le site dans la [Search Console](https://search.google.com/search-console) et envoyez-lui l'adresse de `sitemap.xml`.
3. Créez une [fiche Google](https://business.google.com/) pour apparaître sur Google Maps.

`public/partage.jpg` est l'image affichée quand le lien est partagé, par exemple sur WhatsApp.

À prévoir ensuite : un e-mail automatique à l'agence et au client, une protection anti-robots, et les pages de conditions de location et de confidentialité.
