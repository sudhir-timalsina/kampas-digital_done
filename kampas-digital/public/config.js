// KAMPAS DIGITAL — runtime configuration
//
// This file is loaded directly by the browser (not bundled by Astro), so it
// can be edited after the site is built/deployed without a rebuild.
//
// To connect the contact form to Supabase:
// 1. Create a Supabase project.
// 2. Create a table called "contact_submissions" with columns:
//    id (uuid, default gen_random_uuid(), primary key)
//    created_at (timestamptz, default now())
//    full_name (text)
//    email (text)
//    phone (text)
//    service (text)
//    message (text)
// 3. Enable Row Level Security and add an INSERT policy that allows the
//    anon role to insert rows (do NOT allow SELECT/UPDATE/DELETE for anon).
// 4. Paste your Project URL and anon public API key below.
//
// Leave both values empty to keep the form WhatsApp-only (default).

window.KAMPAS_CONFIG = {
  supabaseUrl: '',      // e.g. "https://xxxxxxxx.supabase.co"
  supabaseAnonKey: '',  // e.g. "eyJhbGciOi..."
};
