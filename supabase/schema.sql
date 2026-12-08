-- =====================================================================
-- PrepDeck JEE Mains • Supabase PostgreSQL Schema & RLS Policies
-- Paste and run this once in your Supabase Dashboard -> SQL Editor
-- =====================================================================

-- 1. Student Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  target_exam text default 'JEE Main 2026',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Automatically create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, target_exam)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data ->> 'target_exam', 'JEE Main 2026')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Question Attempts & Mistake Log (stores answers, mistake tags, notes, time spent)
create table if not exists public.user_question_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  chapter_id text not null default '',
  topic_id text not null default '',
  subtopic_name text not null default '',
  selected_option integer,
  numerical_input text,
  is_correct boolean not null default false,
  time_spent_seconds integer not null default 0,
  mistake_tag text,
  mistake_notes text,
  attempted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists idx_attempts_user_chapter
  on public.user_question_attempts (user_id, chapter_id);

create index if not exists idx_attempts_user_incorrect
  on public.user_question_attempts (user_id, is_correct);

alter table public.user_question_attempts enable row level security;

drop policy if exists "Users manage own question attempts" on public.user_question_attempts;
create policy "Users manage own question attempts"
  on public.user_question_attempts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Saved Bookmarks
create table if not exists public.user_bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  chapter_id text not null default '',
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.user_bookmarks enable row level security;

drop policy if exists "Users manage own bookmarks" on public.user_bookmarks;
create policy "Users manage own bookmarks"
  on public.user_bookmarks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Completed NCERT Topics
create table if not exists public.user_completed_topics (
  user_id uuid not null references auth.users (id) on delete cascade,
  topic_id text not null,
  chapter_id text not null default '',
  completed_at timestamptz not null default now(),
  primary key (user_id, topic_id)
);

alter table public.user_completed_topics enable row level security;

drop policy if exists "Users manage own completed topics" on public.user_completed_topics;
create policy "Users manage own completed topics"
  on public.user_completed_topics for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Timed NTA CBT Mock Exam Sessions & Topic Diagnostics
create table if not exists public.user_cbt_sessions (
  id text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  chapter_id text not null,
  chapter_title text not null,
  started_at timestamptz not null,
  completed_at timestamptz,
  total_time_seconds integer not null,
  time_spent_seconds integer not null,
  score integer not null,
  max_score integer not null,
  correct_count integer not null,
  incorrect_count integer not null,
  unattempted_count integer not null,
  accuracy integer not null,
  topic_breakdown jsonb not null default '[]'::jsonb,
  question_responses jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create index if not exists idx_cbt_sessions_user_started
  on public.user_cbt_sessions (user_id, started_at desc);

alter table public.user_cbt_sessions enable row level security;

drop policy if exists "Users manage own cbt sessions" on public.user_cbt_sessions;
create policy "Users manage own cbt sessions"
  on public.user_cbt_sessions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 6. User Navigation State (Last Visited Chapter & Topic)
create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  last_visited jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_preferences enable row level security;

drop policy if exists "Users manage own preferences" on public.user_preferences;
create policy "Users manage own preferences"
  on public.user_preferences for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
