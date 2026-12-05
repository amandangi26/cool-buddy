-- AI Study Buddy — Phase 1 Database Schema & Row Level Security
-- Matches PRD Section 10.1 (Profiles Table) plus learning preference & onboarding state.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  education_level text not null default 'Secondary School',
  grade text,
  preferred_language text not null default 'English',
  subjects jsonb not null default '[]'::jsonb,
  learning_preference text not null default 'Step-by-Step',
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Students can read only their own profile
create policy "Users can view their own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

-- Students can insert only their own profile
create policy "Users can insert their own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Students can update only their own profile
create policy "Users can update their own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Students can delete only their own profile
create policy "Users can delete their own profile"
  on public.profiles
  for delete
  using (auth.uid() = id);

-- Automatically update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();
