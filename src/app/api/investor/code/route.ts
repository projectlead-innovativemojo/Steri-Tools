import { load, save, checkPassword, clientKey, lockedFor, recordFail, sendCode } from "@/lib/investorAuth";
export const dynamic = "force-dynamic";
// mode "change": requires the current password. mode "forgot": code only (sent to the owner's email).
export async function POST(req: Request) {
  const { mode, current } = await req.json().catch(() => ({}));
  const s = await load();
  const key = clientKey(req);
  const mins = lockedFor(s, key);
  if (mins) return Response.json({ ok: false, error: `Too many attempts. Try again in ${mins} minutes.` }, { status: 429 });
  if (mode === "change" && !checkPassword(current, s)) {
    recordFail(s, key); await save(s);
    return Response.json({ ok: false, error: "Current password is incorrect." }, { status: 401 });
  }
  try {
    const r = await sendCode(s);
    await save(s);
    return Response.json(r, { status: r.ok ? 200 : 429 });
  } catch (e) {
    console.error("investor code email failed", e);
    return Response.json({ ok: false, error: "Could not send the code right now. Please try again later." }, { status: 500 });
  }
}
