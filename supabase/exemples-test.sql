-- Voitures et prix INVENTÉS, pour tester le site. À exécuter dans Supabase > SQL Editor, après schema.sql.
-- Avant l'ouverture aux vrais clients, remplacez ces valeurs par celles de l'agence.
update public.voitures as v
set quantite = e.quantite, prix_jour = e.prix_jour, actif = true
from (values
  ('ibiza', 1, 300), ('c4', 1, 400), ('c4-hybride', 1, 450), ('berlingo', 1, 500), ('a3', 1, 550), ('t-roc', 1, 550), ('c5-aircross', 1, 600), ('touareg', 1, 1200)
) as e (id, quantite, prix_jour)
where v.id = e.id;
