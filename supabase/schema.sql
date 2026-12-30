-- À exécuter une fois dans Supabase > SQL Editor.
-- Les heures sont des heures locales du Maroc.

create table public.voitures (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  modele text not null default '',
  quantite integer not null default 1 check (quantite >= 0),
  prix_jour numeric(10, 2) check (prix_jour > 0),
  actif boolean not null default false,
  -- Une voiture sans prix ne peut pas être proposée à la réservation.
  check (not actif or prix_jour is not null)
);

-- Mêmes identifiants que dans src/config.ts. `modele` est un repère pour l'agence, le site utilise ses propres textes.
insert into public.voitures (id, modele) values
  ('ibiza', 'SEAT Ibiza'), ('c4', 'Citroën C4'), ('c4-hybride', 'Citroën C4 hybride essence'), ('a3', 'Audi A3'),
  ('t-roc', 'Volkswagen T-Roc'), ('c5-aircross', 'Citroën C5 Aircross'), ('berlingo', 'Citroën Berlingo'), ('touareg', 'Volkswagen Touareg');

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  cree_le timestamptz not null default now(),
  statut text not null default 'nouvelle' check (statut in ('nouvelle', 'confirmee', 'annulee')),
  voiture text not null references public.voitures (id),
  debut timestamp not null,
  fin timestamp not null,
  lieu_depart text not null check (lieu_depart in ('airport', 'port', 'tangerMed', 'station', 'hotel')),
  lieu_retour text not null check (lieu_retour in ('airport', 'port', 'tangerMed', 'station', 'hotel')),
  jours integer not null,
  prix_jour numeric(10, 2) not null,
  total numeric(10, 2) not null,
  nom text not null check (char_length(nom) between 1 and 120),
  email text not null check (char_length(email) <= 160 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  telephone text not null check (char_length(telephone) between 6 and 40),
  pays_permis text not null check (char_length(pays_permis) between 1 and 80),
  arrivee text check (char_length(arrivee) <= 80),
  message text check (char_length(message) <= 1000),
  langue text not null check (langue in ('en', 'es', 'fr')),
  check (fin > debut)
);

create index on public.reservations (voiture, debut, fin);

-- Nombre maximum de voitures de cette catégorie déjà prises au même moment pendant la période.
create function public.voitures_prises(p_voiture text, p_debut timestamp, p_fin timestamp)
returns integer
language sql stable
set search_path = ''
as $$
  select coalesce(max(n), 0)::integer
  from (
    select (
      select count(*)
      from public.reservations r
      where r.voiture = p_voiture and r.statut <> 'annulee'
        and r.debut <= instants.t and r.fin > instants.t
    ) as n
    from (
      select p_debut as t
      union
      select debut from public.reservations
      where voiture = p_voiture and statut <> 'annulee' and debut > p_debut and debut < p_fin
    ) instants
  ) pics;
$$;

create function public.disponibilites(p_debut timestamp, p_fin timestamp)
returns table (id text, disponible boolean)
language sql stable security definer
set search_path = ''
as $$
  select v.id, public.voitures_prises(v.id, p_debut, p_fin) < v.quantite
  from public.voitures v
  where v.actif;
$$;

-- Le prix, le nombre de jours et la disponibilité sont calculés ici, jamais par le navigateur.
create function public.reserver(
  p_voiture text, p_debut timestamp, p_fin timestamp, p_lieu_depart text, p_lieu_retour text,
  p_nom text, p_email text, p_telephone text, p_pays_permis text, p_arrivee text, p_message text, p_langue text
)
returns table (reference text, jours integer, total numeric)
language plpgsql security definer
set search_path = ''
as $$
declare
  v public.voitures;
  v_jours integer;
  v_reference text;
begin
  if p_debut < now() at time zone 'Africa/Casablanca' or p_fin <= p_debut or p_fin > p_debut + interval '90 days' then
    raise exception 'dates_invalides';
  end if;

  -- Le verrou évite que deux visiteurs prennent la dernière voiture en même temps.
  select * into v from public.voitures where id = p_voiture and actif for update;
  if not found or public.voitures_prises(p_voiture, p_debut, p_fin) >= v.quantite then
    raise exception 'indisponible';
  end if;

  if (select count(*) from public.reservations r
      where lower(r.email) = lower(trim(p_email)) and r.statut = 'nouvelle' and r.cree_le > now() - interval '1 day') >= 3 then
    raise exception 'trop_de_demandes';
  end if;

  v_jours := greatest(1, ceil(extract(epoch from p_fin - p_debut) / 86400))::integer;
  v_reference := 'EB-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));

  insert into public.reservations (
    reference, voiture, debut, fin, lieu_depart, lieu_retour, jours, prix_jour, total,
    nom, email, telephone, pays_permis, arrivee, message, langue
  ) values (
    v_reference, p_voiture, p_debut, p_fin, p_lieu_depart, p_lieu_retour, v_jours, v.prix_jour, v.prix_jour * v_jours,
    trim(p_nom), trim(p_email), trim(p_telephone), trim(p_pays_permis), nullif(trim(p_arrivee), ''), nullif(trim(p_message), ''), p_langue
  );

  return query select v_reference, v_jours, v.prix_jour * v_jours;
end;
$$;

-- Les visiteurs voient les voitures actives et passent par reserver().
-- Aucune règle ne leur permet de lire les réservations.
alter table public.voitures enable row level security;
alter table public.reservations enable row level security;
revoke all on public.voitures, public.reservations from anon, authenticated;
grant select on public.voitures to anon;
create policy "Voitures actives visibles" on public.voitures for select to anon using (actif);

revoke execute on function public.voitures_prises(text, timestamp, timestamp) from public, anon, authenticated;
revoke execute on function public.disponibilites(timestamp, timestamp) from public, authenticated;
revoke execute on function public.reserver(text, timestamp, timestamp, text, text, text, text, text, text, text, text, text) from public, authenticated;
grant execute on function public.disponibilites(timestamp, timestamp) to anon;
grant execute on function public.reserver(text, timestamp, timestamp, text, text, text, text, text, text, text, text, text) to anon;
