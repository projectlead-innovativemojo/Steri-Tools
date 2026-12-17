// Password protection for the Investor Resources folder.
// State lives in a PRIVATE Vercel Blob; secrets live in Vercel env vars.
import { get, put } from "@vercel/blob";
import crypto from "node:crypto";
import nodemailer from "nodemailer";

const PATH = "investor/auth.json";
const SESSION_COOKIE = "st_investor";
const SESSION_HOURS = 12;
export const MAX_LOGIN_FAILS = 5;
const LOCK_MINUTES = 15;
const CODE_MINUTES = 10;
const MAX_CODE_TRIES = 5;

type Fail = { n: number; until?: number };
type State = {
  hash?: string; // scrypt "salt:hash" — falls back to INVESTOR_DEFAULT_HASH
  version: number;
  code?: { hash: string; exp: number; tries: number; sentAt: number };
  fails: Record<string, Fail>;
};

const secret = () => {
  const s = process.env.INVESTOR_SECRET;
  if (!s) throw new Error("INVESTOR_SECRET missing");
  return s;
};

export async function load(): Promise<State> {
  try {
    const r = await get(PATH, { access: "private", useCache: false });
    if (r?.statusCode === 200 && r.stream) {
      return JSON.parse(await new Response(r.stream).text());
    }
  } catch {}
  return { version: 1, fails: {} };
}

export async function save(s: State) {
  const now = Date.now();
  for (const [k, v] of Object.entries(s.fails)) if ((v.until && v.until < now) || (!v.until && v.n === 0)) delete s.fails[k];
  await put(PATH, JSON.stringify(s), { access: "private", allowOverwrite: true, addRandomSuffix: false, contentType: "application/json" });
}

export function hashPassword(pw: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  return salt + ":" + crypto.scryptSync(pw, salt, 64).toString("hex");
}
function checkHash(pw: string, stored: string) {
  const [salt, h] = stored.split(":");
  if (!salt || !h) return false;
  const a = crypto.scryptSync(pw, salt, 64);
  const b = Buffer.from(h, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export function checkPassword(pw: string, s: State) {
  const stored = s.hash || process.env.INVESTOR_DEFAULT_HASH || "";
  return typeof pw === "string" && pw.length > 0 && pw.length < 200 && !!stored && checkHash(pw, stored);
}

export function clientKey(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  return crypto.createHmac("sha256", secret()).update(ip).digest("hex").slice(0, 16);
}
export function lockedFor(s: State, key: string) {
  const f = s.fails[key];
  return f?.until && f.until > Date.now() ? Math.ceil((f.until - Date.now()) / 60000) : 0;
}
export function recordFail(s: State, key: string) {
  const f = s.fails[key] || { n: 0 };
  f.n += 1;
  if (f.n >= MAX_LOGIN_FAILS) { f.until = Date.now() + LOCK_MINUTES * 60000; f.n = 0; }
  s.fails[key] = f;
}

// Signed session cookie (HMAC); invalidated when the password changes.
export function makeSession(version: number) {
  const body = `${version}.${Date.now() + SESSION_HOURS * 3600000}`;
  return body + "." + crypto.createHmac("sha256", secret()).update(body).digest("hex");
}
export function validSession(token: string | undefined, version: number) {
  if (!token) return false;
  const [v, exp, sig] = token.split(".");
  const good = crypto.createHmac("sha256", secret()).update(`${v}.${exp}`).digest("hex");
  return !!sig && sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good)) && +v === version && +exp > Date.now();
}
export const sessionCookie = (value: string) => `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_HOURS * 3600}`;
export const readSession = (req: Request) => (req.headers.get("cookie") || "").split(/;\s*/).find((c) => c.startsWith(SESSION_COOKIE + "="))?.slice(SESSION_COOKIE.length + 1);

const codeHash = (code: string) => crypto.createHmac("sha256", secret()).update("code:" + code).digest("hex");

export async function sendCode(s: State) {
  if (s.code && Date.now() - s.code.sentAt < 60000) return { ok: false, error: "A code was just sent. Please wait a minute before asking again." };
  const code = String(crypto.randomInt(100000, 1000000));
  s.code = { hash: codeHash(code), exp: Date.now() + CODE_MINUTES * 60000, tries: 0, sentAt: Date.now() };
  const to = process.env.INVESTOR_ADMIN_EMAIL || "ChrisGT2001@hotmail.com";
  const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 587, secure: false, auth: { user: process.env.PRIVATEEMAIL_USER, pass: process.env.PRIVATEEMAIL_PASS } });
  await transport.sendMail({
    from: `SteriTools Website <${process.env.PRIVATEEMAIL_USER}>`,
    to,
    subject: `Your Investor Resources verification code: ${code}`,
    text: `Your verification code to set a new Investor Resources password is: ${code}\n\nIt expires in ${CODE_MINUTES} minutes. If you didn't request this, you can ignore this email — the password has not changed.`,
    html: `<p>Your verification code to set a new <b>Investor Resources</b> password is:</p><p style="font-size:28px;font-weight:bold;letter-spacing:6px">${code}</p><p>It expires in ${CODE_MINUTES} minutes. If you didn't request this, you can ignore this email — the password has not changed.</p>`,
  });
  return { ok: true };
}

export function verifyCode(s: State, code: string) {
  const c = s.code;
  if (!c || c.exp < Date.now()) { s.code = undefined; return { ok: false, error: "This code has expired. Please request a new one." }; }
  if (c.tries >= MAX_CODE_TRIES) { s.code = undefined; return { ok: false, error: "Too many wrong attempts. Please request a new code." }; }
  const a = Buffer.from(codeHash(String(code || "").trim())), b = Buffer.from(c.hash);
  if (!(a.length === b.length && crypto.timingSafeEqual(a, b))) { c.tries += 1; return { ok: false, error: "That code is not correct." }; }
  s.code = undefined;
  return { ok: true };
}
