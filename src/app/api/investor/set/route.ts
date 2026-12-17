import { load, save, verifyCode, hashPassword, makeSession, sessionCookie } from "@/lib/investorAuth";
export const dynamic = "force-dynamic";
export async function POST(req: Request) {
  const { code, newPassword } = await req.json().catch(() => ({}));
  if (typeof newPassword !== "string" || newPassword.length < 8 || newPassword.length > 100) return Response.json({ ok: false, error: "New password must be at least 8 characters." }, { status: 400 });
  const s = await load();
  const r = verifyCode(s, code);
  if (!r.ok) { await save(s); return Response.json(r, { status: 400 }); }
  s.hash = hashPassword(newPassword);
  s.version += 1; // signs everyone else out
  await save(s);
  return Response.json({ ok: true }, { headers: { "Set-Cookie": sessionCookie(makeSession(s.version)) } });
}
