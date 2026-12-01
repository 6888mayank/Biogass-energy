/*
# Create contact_leads table (single-tenant, no auth)

1. New Tables
- `contact_leads` — stores enquiries submitted through the website contact form.
  - `id` (uuid, primary key)
  - `name` (text, not null) — person submitting the enquiry
  - `company` (text, nullable) — company / organisation name
  - `phone` (text, not null)
  - `email` (text, not null)
  - `interest` (text, not null) — selected interest area (waste treatment, CBG, fertilizer, partnership, etc.)
  - `message` (text, nullable)
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `contact_leads`.
- No sign-in exists on this marketing site, so policies target `anon, authenticated`.
- Visitors may INSERT enquiries only. No SELECT / UPDATE / DELETE policies are
  created, so submitted leads can never be read or modified through the public
  Data API — only written once.
- Grant INSERT (on the allowed columns) to `anon, authenticated` so the
  anon-key frontend can submit the form.

3. Notes
- The table is write-only from the public side; reading leads requires the
  service role (e.g. the Supabase dashboard or a future internal tool).
*/

CREATE TABLE IF NOT EXISTS contact_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text NOT NULL,
  interest text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, company, phone, email, interest, message) ON contact_leads TO anon, authenticated;

DROP POLICY IF EXISTS "Visitors can submit enquiries" ON contact_leads;
CREATE POLICY "Visitors can submit enquiries"
ON contact_leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);
