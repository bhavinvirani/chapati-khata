-- The group's price per chapati, set from the app's Settings sheet instead of
-- src/config.ts. See docs/superpowers/specs/2026-12-11-price-setting-design.md.
--
-- Starts empty. Until someone saves a price, the app falls back to
-- DEFAULT_PRICE in src/config.ts, so this migration changes nothing on its own.
-- Every add already stores its own `rate`, so a price change here never
-- touches an entry that exists.

create table public.settings (
  -- A boolean key that must be true: the table can hold one row and no more.
  id         boolean       primary key default true check (id),
  price      numeric(10,4) not null check (price > 0), -- same type as entries.rate
  updated_at timestamptz   not null default now()
);

alter table public.settings enable row level security;

create policy "authed all - settings" on public.settings
  for all to authenticated using (true) with check (true);

grant select, insert, update on public.settings to authenticated;

-- Realtime, so a price change reaches every open phone at once.
alter publication supabase_realtime add table public.settings;
