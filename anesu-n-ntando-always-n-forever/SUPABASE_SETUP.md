# Supabase Database Setup Guide

This guide walks through setting up the PostgreSQL database on **Supabase** for the **Anesu & Ntando** wedding RSVP website.

The app connects directly to PostgreSQL from Next.js API routes using [`lib/db.ts`](./lib/db.ts), so you only need the tables below and your connection string (`DATABASE_URL`).

---

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New project**.
3. Choose an organization and fill in:
   - **Project name:** e.g. `anesu-ntando-rsvp`
   - **Database password:** generate a strong password and **save it** (you will need it in Step 3; avoid special URL characters like `@`, `#`, `:`, `/` or URL-encode them).
   - **Region:** pick the region closest to your guests/deployment (e.g. `eu-west-1` or `eu-central-1` for Harare/UK guests).
4. Click **Create new project** and wait ~1–2 minutes for provisioning to finish.

---

## 2. Create the Database Tables

1. In your Supabase dashboard, open **SQL Editor** from the left sidebar.
2. Click **New query**.
3. Paste and run the following SQL:

```sql
-- Table storing guest RSVP submissions (matches lib/db.ts)
CREATE TABLE IF NOT EXISTS public.rsvps (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name    TEXT        NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  attendance   TEXT        NOT NULL CHECK (attendance IN ('accept', 'decline')),
  partner_name TEXT,
  contact      TEXT        NOT NULL CHECK (char_length(contact) BETWEEN 5 AND 150),
  dietary      TEXT,
  song         TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for newest-first listing via GET /api/rsvp
CREATE INDEX IF NOT EXISTS rsvps_submitted_at_idx
  ON public.rsvps (submitted_at DESC);

-- Table pinged by GET /api/keepalive to keep free-tier projects active
CREATE TABLE IF NOT EXISTS public.keepalive (
  id        INTEGER     PRIMARY KEY,
  pinged_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed the keepalive row
INSERT INTO public.keepalive (id, pinged_at)
VALUES (1, NOW())
ON CONFLICT (id) DO UPDATE SET pinged_at = NOW();

-- Lock down Supabase's public Data API (the app connects server-side via DATABASE_URL)
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.keepalive ENABLE ROW LEVEL SECURITY;
```

> **Verify:** Open **Table Editor** in the left sidebar and confirm both `rsvps` and `keepalive` appear.

---

## 3. Get Your `DATABASE_URL` Connection String

Because [`lib/db.ts`](./lib/db.ts) is configured for serverless deployments (`max: 1`, `prepare: false`, `ssl: { rejectUnauthorized: false }`), use Supabase's **Transaction pooler** URL (port `6543`):

1. In your Supabase dashboard, click **Connect** at the top of the project page (or go to **Project Settings → Database**).
2. Under **Connection string**, select:
   - **Type:** `URI`
   - **Mode:** **Transaction pooler** (port `6543`, IPv4-compatible — recommended for Vercel/serverless)
3. Copy the URI and replace `[YOUR-PASSWORD]` with the database password you created in Step 1.

Example format:

```text
postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres
```

> **Tip:** If your password contains special characters, URL-encode them (e.g. `@` → `%40`, `#` → `%23`, `$` → `%24`, `&` → `%26`).

---

## 4. Configure Environment Variables

### Local Development (`.env.local`)

Copy [`.env.example`](./.env.example) to `.env.local` in `anesu-n-ntando-always-n-forever/` and fill in your values:

```env
# Supabase Transaction pooler connection string
DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres

# Optional: Resend email notifications when a guest submits an RSVP
RESEND_API_KEY=
EMAIL_TO=

# Secret token to view all RSVPs via GET /api/rsvp?token=<ADMIN_TOKEN>
ADMIN_TOKEN=replace-with-a-long-random-secret

# Public deployment URL for OpenGraph preview tags
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Never commit `.env.local` to Git.

### Production (Vercel)

In your Vercel project go to **Settings → Environment Variables** and add the same variables (`DATABASE_URL`, `ADMIN_TOKEN`, `NEXT_PUBLIC_SITE_URL`, plus `RESEND_API_KEY` and `EMAIL_TO` if using email alerts), then **redeploy**.

---

## 5. Test the Connection

Restart your dev server (`npm run dev`), then verify each endpoint:

1. **Keepalive check**
   - Visit `http://localhost:3000/api/keepalive`
   - Expected response: `{ "ok": true, "pinged_at": "..." }`
2. **Submit a test RSVP**
   - Fill out and submit the RSVP form on the website.
   - Expected result: confirmation message appears on screen, and a new row appears in Supabase **Table Editor → `rsvps`**.
3. **Read all RSVPs (admin)**
   - Visit `http://localhost:3000/api/rsvp?token=<YOUR_ADMIN_TOKEN>`
   - Expected response: JSON array containing your test RSVP.
   - Without the token (or with a wrong token), it returns `401 Unauthorized`.

*(Delete your test row from **Table Editor → `rsvps`** when finished.)*

---

## 6. Prevent Free-Tier Pausing (Optional)

Free Supabase projects pause after 7 days of inactivity. You can ping `/api/keepalive` automatically using one of:

- **Vercel Cron** (`vercel.json`):
  ```json
  {
    "crons": [
      {
        "path": "/api/keepalive",
        "schedule": "0 8 */3 * *"
      }
    ]
  }
  ```
  *(Note: Vercel Hobby supports daily or less frequent crons; every 3 days at 08:00 UTC is plenty to keep Supabase active.)*
- **External ping service** (e.g. UptimeRobot or cron-job.org): send a `GET` request to `https://<your-domain>/api/keepalive` once per day.

---

## Troubleshooting

| Symptom | Cause / Fix |
| --- | --- |
| `503 RSVP database is not configured yet` | `DATABASE_URL` is missing in `.env.local` (or Vercel). Add it and restart/redeploy. |
| `ENOTFOUND` / `ENETUNREACH` on port `5432` | Direct connections are IPv6-only on Supabase. Switch to the **Transaction pooler** URI on port **`6543`**. |
| `password authentication failed` | Check the password in `DATABASE_URL` and URL-encode special characters. |
| `relation "rsvps" does not exist` | Run the SQL script from Step 2 in Supabase **SQL Editor**. |
| `401 Unauthorized` on `GET /api/rsvp` | Ensure `ADMIN_TOKEN` is set and matches `?token=...` in the URL. |
| Email not sent (but RSVP is saved) | Expected if `RESEND_API_KEY` is unset; RSVPs still save cleanly to Supabase. |
| Changing `.env.local` has no effect | Stop and restart `npm run dev` so Next.js reloads environment variables. |
