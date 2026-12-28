-- Run in a new Supabase project. Client access uses the anon key plus RLS.
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text check (length(display_name) <= 100),
 created_at timestamptz not null default now()
);
create table public.favorites (
 user_id uuid not null references auth.users(id) on delete cascade,
 destination_id text not null check (destination_id in ('djanet','constantine','bejaia','tipaza','algiers','ghardaia','oran','tlemcen','skikda','timimoun','tamanrasset','tassili','timgad','djemila')),
 created_at timestamptz not null default now(),
 primary key(user_id,destination_id)
);
create table public.itineraries (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 plan jsonb not null check (jsonb_typeof(plan)='object' and octet_length(plan::text) < 40000),
 created_at timestamptz not null default now()
);
create index itinerary_owner_created on public.itineraries(user_id,created_at desc);
alter table public.profiles enable row level security;
alter table public.favorites enable row level security;
alter table public.itineraries enable row level security;
create policy profile_owner on public.profiles for all to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy favorite_owner on public.favorites for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy itinerary_owner on public.itineraries for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
revoke all on public.profiles,public.favorites,public.itineraries from anon;
grant select,insert,update,delete on public.profiles,public.favorites,public.itineraries to authenticated;
