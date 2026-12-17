import { load, save, checkPassword, clientKey, lockedFor, recordFail, makeSession, sessionCookie } from "@/lib/investorAuth";
export const dynamic = "force-dynamic";
export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({}));
  const s = await load();
  const key = clientKey(req);
  const mins = lockedFor(s, key);
  if (mins) return Response.json({ ok: false, error: `Too many attempts. Try again in ${mins} minute${mins > 1 ? "s" : ""}.` }, { status: 429 });
  if (!checkPassword(password, s)) {
    recordFail(s, key); await save(s);
    return Response.json({ ok: false, error: "Incorrect password." }, { status: 401 });
  }
  if (s.fails[key]) { delete s.fails[key]; await save(s); }
  return Response.json({ ok: true }, { headers: { "Set-Cookie": sessionCookie(makeSession(s.version)) } });
}
