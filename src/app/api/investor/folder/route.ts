import { load, readSession, validSession } from "@/lib/investorAuth";
export const dynamic = "force-dynamic";
// The Drive link is only ever handed out here, after the password check.
export async function GET(req: Request) {
  const s = await load();
  const url = process.env.INVESTOR_FOLDER_URL;
  if (!url || !validSession(readSession(req), s.version)) return Response.redirect(new URL("/investor?access=required", req.url), 302);
  return new Response(null, { status: 302, headers: { Location: url, "Cache-Control": "no-store" } });
}
