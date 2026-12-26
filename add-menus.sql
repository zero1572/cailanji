begin;
alter table public.cailanji_inventory
  add column menus jsonb not null default '[]'::jsonb
  check (jsonb_typeof(menus) = 'array' and jsonb_array_length(menus) <= 1000
         and octet_length(menus::text) <= 4000000);
grant update (menus) on public.cailanji_inventory to authenticated;
commit;