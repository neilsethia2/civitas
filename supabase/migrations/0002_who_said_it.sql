-- Who Said It?: questions, answers, the daily calendar, attempts and the leaderboard.

create table public.historical_questions (
  id text primary key check (id ~ '^wsi-[0-9]{3,}$'),
  format text not null check (format in ('speaker', 'event', 'institution', 'context', 'attribution')),
  category text not null,
  region text not null check (region in ('india', 'world')),
  difficulty smallint not null check (difficulty between 1 and 5),
  quote text not null,
  claimed text,
  prompt text not null,
  answer text not null,
  said_on text not null,
  place text,
  occasion text not null,
  context text not null,
  reality public.reality not null default 'real',
  status public.content_status not null default 'draft',
  check (format <> 'attribution' or claimed is not null)
);

create table public.answer_variants (
  question_id text not null references public.historical_questions (id) on delete cascade,
  variant text not null,
  term_group smallint not null default 0,
  primary key (question_id, term_group, variant)
);

create table public.question_hints (
  question_id text not null references public.historical_questions (id) on delete cascade,
  step smallint not null check (step between 1 and 3),
  hint text not null,
  primary key (question_id, step)
);

create table public.content_sources (
  question_id text not null references public.historical_questions (id) on delete cascade,
  source_id bigint not null references public.source_registry (id),
  primary key (question_id, source_id)
);

-- Nothing becomes approved without a source and a second person's name.
create function public.require_review() returns trigger language plpgsql as $$
begin
  if new.status = 'approved' then
    if not exists (select 1 from public.content_sources where question_id = new.id) then
      raise exception 'Question % has no source', new.id;
    end if;
    if not exists (
      select 1 from public.content_reviews
      where content_table = 'historical_questions' and content_id = new.id and approved_by is not null
    ) then
      raise exception 'Question % has not been approved by a second person', new.id;
    end if;
  end if;
  return new;
end $$;
create trigger require_review before insert or update of status on public.historical_questions
  for each row execute function public.require_review();

create table public.daily_challenges (
  day date not null,
  position smallint not null check (position between 1 and 5),
  question_id text not null references public.historical_questions (id),
  primary key (day, position),
  unique (day, question_id)
);

-- One row per player per day. `actions` is the whole game: the score is worked out by replaying it.
create table public.daily_attempts (
  user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  actions jsonb not null default '[]' check (jsonb_typeof(actions) = 'array'),
  score integer check (score between 0 and 500),
  hints integer not null default 0,
  on_the_day boolean not null default true,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  primary key (user_id, day),
  check ((score is null) = (finished_at is null))
);

alter table public.historical_questions enable row level security;
alter table public.answer_variants enable row level security;
alter table public.question_hints enable row level security;
alter table public.content_sources enable row level security;
alter table public.daily_challenges enable row level security;
alter table public.daily_attempts enable row level security;

-- Questions, answers, hints and the calendar have no policies, so no browser can read them.
create policy "read your own attempts" on public.daily_attempts for select using (auth.uid() = user_id);

-- The only thing players see of each other: a name, a seal and a score, and only if they chose to appear.
create function public.daily_leaderboard(for_day date)
returns table (place bigint, username text, emblem text, ink text, score integer)
language sql stable security definer set search_path = '' as $$
  select rank() over (order by a.score desc, a.hints, a.finished_at - a.started_at), p.username, p.emblem, p.ink, a.score
  from public.daily_attempts a join public.profiles p on p.id = a.user_id
  where a.day = for_day and a.finished_at is not null and a.on_the_day and p.on_leaderboard
  order by 1 limit 100
$$;
revoke all on function public.daily_leaderboard(date) from public;
grant execute on function public.daily_leaderboard(date) to anon, authenticated;
