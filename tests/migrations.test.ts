/** Runs the real migrations on a real Postgres (in memory) and tries to break their promises. */
import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";
let db: PGlite;
const as = async (user: string | null, sql: string) => {
  await db.exec(`set role ${user ? "authenticated" : "anon"}; select set_config('test.uid', '${user ?? ""}', false);`);
  try { return (await db.query(sql)).rows; } finally { await db.exec("reset role"); }
};

beforeAll(async () => {
  db = new PGlite();
  // The parts of Supabase the migrations lean on.
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  for (const f of readdirSync("supabase/migrations").sort()) await db.exec(readFileSync(`supabase/migrations/${f}`, "utf8"));
  await db.exec(`
    insert into auth.users values ('${A}'), ('${B}');
    insert into profiles (id, username, on_leaderboard) values ('${A}', 'asha', true), ('${B}', 'bilal', false);
    insert into historical_questions (id, format, category, region, difficulty, quote, prompt, answer, said_on, occasion, context)
      values ('wsi-900', 'speaker', 'leaders', 'world', 1, 'q', 'p', 'secret', 'd', 'o', 'c');
    insert into daily_attempts (user_id, day, score, finished_at) values ('${A}', '2027-01-01', 400, now()), ('${B}', '2027-01-01', 500, now());
  `);
});

describe("the database", () => {
  it("puts row level security on every table", async () => {
    const { rows } = await db.query("select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity");
    expect(rows).toEqual([]);
  });
  it("never shows a player the questions", async () => {
    for (const t of ["historical_questions", "answer_variants", "question_hints", "content_sources", "daily_challenges", "source_registry", "content_reviews", "legal_precedents", "legal_provisions", "constitutional_cases", "case_precedents"]) {
      expect(await as(A, `select * from ${t}`), t).toEqual([]);
    }
  });
  it("shows players only their own attempts and profile", async () => {
    expect(await as(A, "select user_id from daily_attempts")).toEqual([{ user_id: A }]);
    expect(await as(B, "select username from profiles")).toEqual([{ username: "bilal" }]);
    expect(await as(null, "select * from daily_attempts")).toEqual([]);
  });
  it("won't let players write their own score or XP", async () => {
    await expect(as(A, `insert into xp_events (user_id, game_id, reason, amount) values ('${A}', 'who-said-it', 'x', 999)`)).rejects.toThrow(/row-level security/);
    await as(A, "update daily_attempts set score = 500");
    expect((await db.query(`select score from daily_attempts where user_id = '${A}'`)).rows).toEqual([{ score: 400 }]);
  });
  it("lists only players who asked to be on the leaderboard", async () => {
    expect(await as(null, "select username, score from daily_leaderboard('2027-01-01')")).toEqual([{ username: "asha", score: 400 }]);
  });
  it("refuses approval without a source and a second person", async () => {
    const approve = () => db.query("update historical_questions set status = 'approved' where id = 'wsi-900'");
    await expect(approve()).rejects.toThrow(/no source/);
    await db.exec(`insert into source_registry (title, url, kind) values ('t', 'https://example.org', 'primary');
      insert into content_sources select 'wsi-900', id from source_registry;`);
    await expect(approve()).rejects.toThrow(/second person/);
    await expect(db.query("insert into content_reviews (content_table, content_id, checked_by, approved_by) values ('historical_questions', 'wsi-900', 'x', 'x')")).rejects.toThrow(/check constraint/);
    await db.query("insert into content_reviews (content_table, content_id, checked_by, approved_by) values ('historical_questions', 'wsi-900', 'x', 'y')");
    await approve();
  });
  it("keeps invented cases and real law apart, and sittings private", async () => {
    await expect(db.query("insert into legal_provisions (id, jurisdiction, name, says) values ('x', 'uk', 'Some Act', 's')")).rejects.toThrow(/check constraint/);
    await db.query("insert into legal_provisions (id, jurisdiction, name, says, reality) values ('y', 'uk', 'Made-up Act', 's', 'fictional')");
    await expect(db.query("insert into constitutional_cases (id, jurisdiction, title, file, marking, reality) values ('z', 'uk', 't', '{}', '{}', 'real')")).rejects.toThrow(/check constraint/);
    await db.exec(`insert into constitutional_cases (id, jurisdiction, title, file, marking) values ('k', 'india', 't', '{}', '{}');
      insert into case_sittings (user_id, case_id, role) values ('${A}', 'k', 'judge'), ('${B}', 'k', 'respondent');`);
    await expect(db.query("update constitutional_cases set status = 'approved' where id = 'k'")).rejects.toThrow(/second person/);
    expect(await as(A, "select role from case_sittings")).toEqual([{ role: "judge" }]);
    expect(await as(A, "select * from constitutional_cases")).toEqual([]);
    await expect(as(A, `insert into case_sittings (user_id, case_id, role, score, finished_at) values ('${A}', 'k', 'judge', 100, now())`)).rejects.toThrow(/row-level security/);
  });
});
