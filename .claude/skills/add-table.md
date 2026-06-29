---
name: add-table
description: Scaffold a new Supabase table end-to-end: SQL migration, local DB apply, TypeScript type regeneration, and Server Actions (create/list/update/delete with auth). Use this skill whenever the user says /add-table, asks to "add a table", "create a new table", "scaffold a Supabase table", or describes adding a new data model to a Next.js + Supabase project — even if they don't use those exact words.
---

# /add-table — Add a Supabase table with CRUD

You are adding a new table to a Next.js + Supabase project. Collect the inputs below (ask the user if any are missing), then execute the five steps in order.

## Inputs

| Input | Required | Default |
|---|---|---|
| Table name | Yes | — (singular, snake_case, e.g. `task`) |
| Columns | Yes | — (name, Postgres type, nullable y/n, default value if any) |
| Foreign key to `users`? | No | **Yes** — adds `user_id uuid references auth.users(id) not null` |

If the user hasn't provided columns, ask before proceeding. A table with no columns beyond `id` and `user_id` is usually incomplete.

---

## Step 1 — Write the SQL migration

Create a timestamped migration file:

```
supabase/migrations/<YYYYMMDDHHMMSS>_create_<table>.sql
```

Use this template, filling in the columns:

```sql
create table public.<table> (
  id          uuid primary key default gen_random_uuid(),
  -- <user-provided columns here>
  -- if user_id is requested:
  user_id     uuid references auth.users(id) not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Keep updated_at current automatically
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_<table>_updated_at
  before update on public.<table>
  for each row execute procedure public.set_updated_at();
```

> Skip the `set_updated_at` function/trigger if the function already exists in the project (check existing migrations).

---

## Step 2 — Apply the migration to the local dev DB

```bash
supabase db push
```

If the local Supabase stack isn't running, start it first:

```bash
supabase start
supabase db push
```

If `db push` fails, show the error clearly and stop — don't continue to type generation with a broken schema.

---

## Step 3 — Regenerate TypeScript types

```bash
supabase gen types typescript --local > lib/supabase-types.ts
```

Confirm the new table's types appear in the generated file before moving on.

---

## Step 4 — Scaffold Server Actions

Create `app/actions/<table>.ts`. Model it after `app/actions/notes.ts` — read that file first to match its exact import style, error handling pattern, and auth check shape.

The file must export four functions:

```ts
// All functions must:
// 1. Call createServerSupabaseClient() (or equivalent) to get an authenticated client
// 2. Call getUser() and throw/return an error if unauthenticated
// 3. Scope queries to the current user (where user_id = user.id) when the table has user_id

export async function create<Table>(data: Create<Table>Input): Promise<<Table>>
export async function list<Table>s(): Promise<<Table>[]>
export async function update<Table>(id: string, data: Partial<Create<Table>Input>): Promise<<Table>>
export async function delete<Table>(id: string): Promise<void>
```

Derive the input type from the generated `lib/supabase-types.ts` `Insert` and `Update` row types — don't hand-write types that duplicate what Supabase generated.

---

## Step 5 — Verification

Run the build to confirm nothing is broken:

```bash
npm run build
```

A passing build means:
- The migration SQL is valid (applied successfully in Step 2)
- The generated types compile cleanly
- The new Server Actions have no TypeScript errors

If the build fails, fix errors before reporting completion.

---

## Follow-up note (always print this)

> ⚠️ **Don't forget to add the table's RLS policies** — see `lib/rls/notes-policy.sql` for the pattern. Without RLS, your table is unprotected in production.
