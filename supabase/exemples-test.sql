-- Voitures et prix INVENTÉS, pour tester le site. À exécuter dans Supabase > SQL Editor, après schema.sql.
-- Avant l'ouverture aux vrais clients, remplacez ces valeurs par celles de l'agence.
update public.voitures as v
set quantite = e.quantite, prix_jour = e.prix_jour, actif = true
from (values ('citadine', 3, 300), ('berline', 2, 400), ('suv', 2, 600), ('familiale', 1, 700)) as e (id, quantite, prix_jour)
where v.id = e.id;
