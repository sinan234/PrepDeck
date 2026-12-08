'use client';

import React, { useState } from 'react';
import { Database, Copy, Check, RefreshCw, X, AlertTriangle } from 'lucide-react';

interface DatabaseSetupModalProps {
  onRetryCheck: () => void;
  onClose: () => void;
}

const SCHEMA_SQL = `-- Run this in Supabase Dashboard -> SQL Editor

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
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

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
alter table public.user_question_attempts enable row level security;
drop policy if exists "Users manage own question attempts" on public.user_question_attempts;
create policy "Users manage own question attempts" on public.user_question_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.user_bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  chapter_id text not null default '',
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
alter table public.user_bookmarks enable row level security;
drop policy if exists "Users manage own bookmarks" on public.user_bookmarks;
create policy "Users manage own bookmarks" on public.user_bookmarks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.user_completed_topics (
  user_id uuid not null references auth.users (id) on delete cascade,
  topic_id text not null,
  chapter_id text not null default '',
  completed_at timestamptz not null default now(),
  primary key (user_id, topic_id)
);
alter table public.user_completed_topics enable row level security;
drop policy if exists "Users manage own completed topics" on public.user_completed_topics;
create policy "Users manage own completed topics" on public.user_completed_topics for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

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
alter table public.user_cbt_sessions enable row level security;
drop policy if exists "Users manage own cbt sessions" on public.user_cbt_sessions;
create policy "Users manage own cbt sessions" on public.user_cbt_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  last_visited jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_preferences enable row level security;
drop policy if exists "Users manage own preferences" on public.user_preferences;
create policy "Users manage own preferences" on public.user_preferences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);`;

export const DatabaseSetupModal: React.FC<DatabaseSetupModalProps> = ({
  onRetryCheck,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SCHEMA_SQL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">
              One-Time Supabase Table Setup Required
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-300">
          <p className="leading-relaxed">
            Your Supabase authentication is live, and you are signed in! To store mistakes, saved bookmarks, completed topics, and CBT mock exams in your Postgres database, run the SQL script below once in your{' '}
            <strong className="text-white">Supabase Dashboard → SQL Editor</strong> (also saved at{' '}
            <code className="text-jee-cyan">supabase/schema.sql</code>).
          </p>

          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Database className="w-4 h-4 text-jee-cyan" />
              SQL Schema & RLS Policies
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy SQL'}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-72 leading-relaxed">
            {SCHEMA_SQL}
          </pre>
        </div>

        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
          >
            Dismiss
          </button>
          <button
            onClick={onRetryCheck}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>I Ran the SQL — Verify & Sync Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
