-- Remplace les quatre catégories d'exemple par les voitures de l'agence.
-- À exécuter une fois si la base a été créée avant le 30 décembre 2026. Une base neuve n'a besoin que de schema.sql.
alter table public.voitures drop constraint voitures_id_check;
alter table public.voitures add constraint voitures_id_check check (id ~ '^[a-z0-9-]+$');

insert into public.voitures (id, modele) values
  ('ibiza', 'SEAT Ibiza'), ('c4', 'Citroën C4'), ('c4-hybride', 'Citroën C4 hybride essence'), ('a3', 'Audi A3'),
  ('t-roc', 'Volkswagen T-Roc'), ('c5-aircross', 'Citroën C5 Aircross'), ('berlingo', 'Citroën Berlingo'), ('touareg', 'Volkswagen Touareg');

-- Une ancienne catégorie qui a déjà une réservation est masquée au lieu d'être supprimée.
update public.voitures set actif = false where id in ('citadine', 'berline', 'suv', 'familiale');
delete from public.voitures v
where v.id in ('citadine', 'berline', 'suv', 'familiale')
  and not exists (select 1 from public.reservations r where r.voiture = v.id);
