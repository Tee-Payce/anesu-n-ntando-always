# Cron Job Setup Guide (cron-job.org)

This guide walks through setting up free automated pings on **[cron-job.org](https://cron-job.org)** for the **Anesu & Ntando** wedding RSVP website so that:

- **`/api/keepalive`** writes a heartbeat row to Supabase (`public.keepalive`) so the free-tier database does not pause after 7 days of inactivity.
- **`/api/ping`** checks that your deployed website is online and responsive.

---

## Prerequisites

1. Your app is **deployed** to a public HTTPS URL (e.g. `https://anesu-n-ntando.vercel.app`).
   - `localhost` URLs cannot be reached by `cron-job.org`.
2. Your Supabase database is set up (see [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md)) and `DATABASE_URL` is configured in your hosting environment (e.g. Vercel → **Settings → Environment Variables**).
3. Verify both endpoints work in your browser first:
   - `https://<your-domain>/api/ping` → should return `ok` (`200 OK`)
   - `https://<your-domain>/api/keepalive` → should return `{ "ok": true, "pinged_at": "..." }` (`200 OK`)

---

## 1. Create a Free Account on cron-job.org

1. Go to [https://cron-job.org](https://cron-job.org) and click **Sign up**.
2. Verify your email address and sign in to the dashboard.

---

## 2. Create the Database Keepalive Cron Job (`/api/keepalive`)

1. From the dashboard, click **Cronjobs** → **Create cronjob**.
2. Fill in the **Common** settings:
   - **Title:** `Anesu & Ntando — DB Keepalive`
   - **URL:** `https://<your-domain>/api/keepalive`
     *(Replace `<your-domain>` with your live domain, with no trailing slash.)*
   - **Execution schedule:** Choose **Custom** or **Every day**
     - Recommended: **Every 1 day** at `08:00` (e.g. `Africa/Harare` or `UTC`) — once a day is plenty to prevent Supabase's 7-day auto-pause without wasting serverless invocations.
     - *(Alternatively, every 2–3 days works too; avoid pinging every few minutes unnecessarily.)*
3. Configure **Notifications** (recommended):
   - Check **Notify me when execution fails** (and optionally **after recovery**) so you get an email if Supabase or Vercel ever goes down.
4. Click **Advanced** (optional):
   - **Request method:** `GET`
   - **Request timeout:** `30` seconds (allows time for cold starts)
5. Click **Create**.

---

## 3. Create the Uptime Ping Cron Job (`/api/ping`)

1. Click **Cronjobs** → **Create cronjob**.
2. Fill in the **Common** settings:
   - **Title:** `Anesu & Ntando — Site Ping`
   - **URL:** `https://<your-domain>/api/ping`
   - **Execution schedule:**
     - Recommended: **Every 1 hour** (or **Every 15 minutes** if you want faster downtime alerts).
     - `/api/ping` does **not** touch the database — it simply returns `ok` (`200`).
3. Configure **Notifications**:
   - Check **Notify me when execution fails**.
4. Click **Advanced** (optional):
   - **Request method:** `GET`
   - **Request timeout:** `15` seconds
5. Click **Create**.

---

## 4. Test Both Jobs Immediately

1. In **Cronjobs**, find **Anesu & Ntando — DB Keepalive**.
2. Open its menu (or click into it) and click **Test run** (play icon).
3. Confirm the response shows:
   - **Status:** `200 OK`
   - **Body:** `{ "ok": true, "pinged_at": "..." }`
4. Repeat **Test run** for **Anesu & Ntando — Site Ping**:
   - **Status:** `200 OK`
   - **Body:** `ok`
5. *(Optional)* In Supabase **Table Editor → `keepalive`**, confirm row `id = 1` now shows the updated `pinged_at` timestamp.

---

## Quick Reference

| Job Name | URL | Recommended Schedule | Touches DB? | Expected Response |
| --- | --- | --- | --- | --- |
| **DB Keepalive** | `https://<your-domain>/api/keepalive` | Once daily (`08:00`) | Yes (`public.keepalive`) | `200` `{ "ok": true, "pinged_at": "..." }` |
| **Site Ping** | `https://<your-domain>/api/ping` | Every `1 hour` | No | `200` `ok` |

---

## Troubleshooting

| Status / Error | Cause / Fix |
| --- | --- |
| `503 Service Unavailable` on `/api/keepalive` | `DATABASE_URL` is missing in production environment variables. Add it in Vercel and redeploy. |
| `500 Internal Server Error` on `/api/keepalive` | Check Vercel Runtime Logs — commonly a wrong DB password, direct port `5432` instead of pooler port `6543`, or missing `keepalive` table (see [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md)). |
| `404 Not Found` | Double-check the domain and exact paths (`/api/keepalive` and `/api/ping`, no trailing typo). |
| `301` / `308 Redirect` | Use your canonical `https://` URL (with or without `www.`, matching your Vercel primary domain) so cron-job.org hits `200 OK` directly. |
| Timeout on first run | Cold start or paused Supabase project. Resume Supabase if paused, then click **Test run** again. |
| No longer needed after the wedding | Disable or delete both jobs in the **cron-job.org** dashboard. |
