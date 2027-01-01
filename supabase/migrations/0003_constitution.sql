-- The Constitution Challenge: the law library, the cases, and each player's sittings.

create table public.legal_precedents (
  id text primary key,
  jurisdiction text not null check (jurisdiction in ('india', 'uk', 'us', 'france')),
  name text not null,
  citation text not null unique,
  court text not null,
  year smallint not null check (year between 1600 and 2100),
  facts text not null,
  held text not null,
  source_id bigint not null references public.source_registry (id),
  reality public.reality not null default 'real' check (reality = 'real'),
  status public.content_status not null default 'draft'
);

create table public.legal_provisions (
  id text primary key,
  jurisdiction text not null check (jurisdiction in ('india', 'uk', 'us', 'france')),
  name text not null,
  says text not null,
  reality public.reality not null default 'real',
  source_id bigint references public.source_registry (id),
  status public.content_status not null default 'draft',
  -- An invented statute is fine in an invented case. A real one has to come from somewhere.
  check (reality <> 'real' or source_id is not null)
);

-- `file` is what the player sees. `marking` holds the rubric, unasked answers and closing panels, and never leaves the server.
create table public.constitutional_cases (
  id text primary key,
  jurisdiction text not null check (jurisdiction in ('india', 'uk', 'us', 'france')),
  title text not null,
  reality public.reality not null default 'fictional' check (reality = 'fictional'),
  file jsonb not null,
  marking jsonb not null,
  status public.content_status not null default 'draft'
);

create table public.case_precedents (
  case_id text not null references public.constitutional_cases (id) on delete cascade,
  precedent_id text not null references public.legal_precedents (id),
  primary key (case_id, precedent_id)
);

create function public.require_legal_review() returns trigger language plpgsql as $$
begin
  if new.status = 'approved' and not exists (
    select 1 from public.content_reviews
    where content_table = tg_table_name and content_id = new.id and approved_by is not null
  ) then
    raise exception '% has not been approved by a second person', new.id;
  end if;
  return new;
end $$;
create trigger require_legal_review before insert or update of status on public.legal_precedents
  for each row execute function public.require_legal_review();
create trigger require_legal_review before insert or update of status on public.legal_provisions
  for each row execute function public.require_legal_review();
create trigger require_legal_review before insert or update of status on public.constitutional_cases
  for each row execute function public.require_legal_review();

-- One row per sitting. `actions` is the whole game, as in daily_attempts. `draft` is what's on the desk.
create table public.case_sittings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  case_id text not null references public.constitutional_cases (id),
  role text not null check (role in ('judge', 'petitioner', 'respondent', 'researcher')),
  strict boolean not null default false,
  actions jsonb not null default '[]' check (jsonb_typeof(actions) = 'array'),
  draft jsonb not null default '{}',
  score integer check (score between 0 and 100),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  check ((score is null) = (finished_at is null))
);
create index on public.case_sittings (user_id, case_id);

alter table public.legal_precedents enable row level security;
alter table public.legal_provisions enable row level security;
alter table public.constitutional_cases enable row level security;
alter table public.case_precedents enable row level security;
alter table public.case_sittings enable row level security;

create policy "read your own sittings" on public.case_sittings for select using (auth.uid() = user_id);

update public.games set is_open = true where id = 'constitution';
