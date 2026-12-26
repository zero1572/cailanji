-- One versioned inventory per signed-in account. Only run in the dedicated project.
begin;
create table public.cailanji_inventory (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision uuid not null,
  items jsonb not null check (
    jsonb_typeof(items) = 'array' and jsonb_array_length(items) <= 10000
    and octet_length(items::text) <= 5000000
  )
);
alter table public.cailanji_inventory enable row level security;
revoke all on public.cailanji_inventory from public, anon, authenticated;
grant select, insert on public.cailanji_inventory to authenticated;
grant update (items,revision) on public.cailanji_inventory to authenticated;
create policy own_inventory on public.cailanji_inventory
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
commit;