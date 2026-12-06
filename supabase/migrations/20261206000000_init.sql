-- Initial schema for the MVP data objects in the brief (section 7).
-- Every user table has Row Level Security: a user can only see and change their own rows.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  age smallint check (age between 13 and 100),
  level text check (level in ('beginner', 'intermediate')),
  primary_goal text,
  secondary_goal text,
  equipment text[] not null default '{}',
  days_per_week smallint check (days_per_week in (3, 4)),
  session_minutes smallint check (session_minutes between 10 and 180),
  risk_flags text[] not null default '{}',
  fitness_test jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Exercise library: readable by signed-in users, written only by the admin panel (service role).
create table public.exercises (
  id text primary key,
  pattern text not null,
  difficulty smallint not null check (difficulty between 1 and 10),
  equipment text[] not null default '{}',
  stress_areas text[] not null default '{}',
  unit text not null check (unit in ('reps', 'seconds')),
  name_az text not null,
  name_en text not null,
  instructions_az text,
  media_url text,
  updated_at timestamptz not null default now()
);

create table public.workout_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  starts_on date not null default current_date,
  plan jsonb not null,
  created_at timestamptz not null default now()
);
create index workout_plans_user_idx on public.workout_plans (user_id, created_at desc);

create table public.workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid references public.workout_plans (id) on delete set null,
  week smallint not null,
  day smallint not null,
  readiness text check (readiness in ('energetic', 'normal', 'tired', 'pain')),
  results jsonb not null default '[]',
  difficulty smallint check (difficulty between 1 and 10),
  energy smallint check (energy between 1 and 5),
  mood smallint check (mood between 1 and 5),
  notes text,
  completed_at timestamptz not null default now()
);
create index workout_logs_user_idx on public.workout_logs (user_id, completed_at desc);

alter table public.profiles enable row level security;
alter table public.exercises enable row level security;
alter table public.workout_plans enable row level security;
alter table public.workout_logs enable row level security;

create policy "own profile" on public.profiles
  for all to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "read exercises" on public.exercises
  for select to authenticated
  using (true);

create policy "own plans" on public.workout_plans
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "own logs" on public.workout_logs
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
