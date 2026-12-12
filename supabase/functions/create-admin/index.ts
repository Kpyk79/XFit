// XFit — створення акаунта адміністратора залу з адмінки.
// Викликати може лише власник (перевірка через is_owner() з його токеном).
// Службовий ключ Supabase є лише тут, на сервері, і в браузер не потрапляє.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);

  const url = Deno.env.get('SUPABASE_URL')!;
  const caller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  });
  const { data: owner, error: ownErr } = await caller.rpc('is_owner');
  if (ownErr || owner !== true) return json({ error: 'forbidden' }, 403);

  let body: { email?: string; password?: string; role?: string } = {};
  try { body = await req.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const email = String(body.email ?? '').trim().toLowerCase();
  const password = String(body.password ?? '');
  const role = String(body.role ?? '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return json({ error: 'bad_email' }, 400);
  if (password.length < 8 || password.length > 72) return json({ error: 'bad_password' }, 400);
  if (!['podilsk', 'balta', 'owner'].includes(role)) return json({ error: 'bad_role' }, 400);

  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error || !data.user) {
    const exists = /already|registered|exists/i.test(error?.message ?? '');
    return json({ error: exists ? 'exists' : 'create_failed' }, exists ? 409 : 500);
  }
  const { error: pErr } = await admin.from('admin_profiles')
    .upsert({ user_id: data.user.id, gym: role === 'owner' ? null : role });
  if (pErr) return json({ error: 'role_failed' }, 500);
  return json({ ok: true, email, role });
});
