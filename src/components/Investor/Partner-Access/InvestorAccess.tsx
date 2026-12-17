"use client";

import React, { useEffect, useState } from "react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

type Step = "login" | "change" | "forgot" | "verify" | "done";

const input = "w-full px-[14px] py-[12px] rounded-[8px] bg-white text-[#14205A] text-[16px] border border-[#D5D7DA] focus:outline-none focus:ring-2 focus:ring-brand-yellow";
const primary = "w-full h-[50px] rounded-[8px] bg-brand-yellow text-[#14205A] font-dmSans font-bold text-[17px] cursor-pointer disabled:opacity-60";
const link = "text-brand-yellow underline font-dmSans text-[15px] cursor-pointer bg-transparent border-0";

async function post(url: string, body: object) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return r.json().catch(() => ({ ok: false, error: "Something went wrong." }));
}

const InvestorAccess = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("login");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "info"; text: string } | null>(null);
  const [password, setPassword] = useState("");
  const [current, setCurrent] = useState("");
  const [code, setCode] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("access") === "required") setOpen(true);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (s: Step) => { setStep(s); setMsg(null); };
  const run = async (fn: () => Promise<void>) => { setBusy(true); setMsg(null); try { await fn(); } finally { setBusy(false); } };

  const login = (e: React.FormEvent) => { e.preventDefault(); run(async () => {
    const d = await post("/api/investor/login", { password });
    if (d.ok) window.location.href = "/api/investor/folder"; else setMsg({ type: "error", text: d.error });
  }); };
  const requestCode = (mode: "change" | "forgot") => (e: React.FormEvent) => { e.preventDefault(); run(async () => {
    const d = await post("/api/investor/code", { mode, current });
    if (d.ok) { go("verify"); setMsg({ type: "info", text: "A 6-digit code was sent to Chris’s email. It expires in 10 minutes." }); }
    else setMsg({ type: "error", text: d.error });
  }); };
  const setNew = (e: React.FormEvent) => { e.preventDefault();
    if (newPw !== confirm) return setMsg({ type: "error", text: "The new passwords don’t match." });
    run(async () => {
      const d = await post("/api/investor/set", { code, newPassword: newPw });
      if (d.ok) { go("done"); setCurrent(""); setCode(""); setNewPw(""); setConfirm(""); } else setMsg({ type: "error", text: d.error });
    });
  };

  return (
    <>
      <ShimmerButton type="button" onClick={() => { setOpen(true); go("login"); }} className="w-full max-w-[290px] mx-auto text-[18px] font-dmSans font-bold rounded-[8px] mt-[90px]">
        Access the Folder
      </ShimmerButton>

      {open && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 px-4" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-labelledby="inv-title">
          <div className="relative w-full max-w-[440px] rounded-[24px] bg-[#14205A] text-white p-[28px] md:p-[36px] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute right-4 top-3 text-[28px] text-white/80 hover:text-white cursor-pointer">×</button>

            {step === "login" && (
              <form onSubmit={login} className="flex flex-col gap-4">
                <h2 id="inv-title" className="font-montserrat text-[24px] font-semibold">Investor <span className="text-brand-yellow">Access</span></h2>
                <p className="font-dmSans text-[15px] text-white/80">Enter the password to open the protected investor folder.</p>
                <input className={input} type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
                {msg && <p className={msg.type === "error" ? "text-[#FF8A8A] text-[15px]" : "text-brand-yellow text-[15px]"} role="alert">{msg.text}</p>}
                <button className={primary} disabled={busy}>{busy ? "Checking…" : "Open folder"}</button>
                <div className="flex justify-between gap-3 flex-wrap">
                  <button type="button" className={link} onClick={() => go("change")}>Change password</button>
                  <button type="button" className={link} onClick={() => go("forgot")}>Forgot password?</button>
                </div>
              </form>
            )}

            {step === "change" && (
              <form onSubmit={requestCode("change")} className="flex flex-col gap-4">
                <h2 id="inv-title" className="font-montserrat text-[24px] font-semibold">Change <span className="text-brand-yellow">Password</span></h2>
                <p className="font-dmSans text-[15px] text-white/80">Enter the current password. A verification code will then be sent to Chris’s email to confirm the change.</p>
                <input className={input} type="password" autoComplete="current-password" placeholder="Current password" value={current} onChange={(e) => setCurrent(e.target.value)} required autoFocus />
                {msg && <p className="text-[#FF8A8A] text-[15px]" role="alert">{msg.text}</p>}
                <button className={primary} disabled={busy}>{busy ? "Sending…" : "Send verification code"}</button>
                <button type="button" className={link} onClick={() => go("login")}>← Back</button>
              </form>
            )}

            {step === "forgot" && (
              <form onSubmit={requestCode("forgot")} className="flex flex-col gap-4">
                <h2 id="inv-title" className="font-montserrat text-[24px] font-semibold">Reset <span className="text-brand-yellow">Password</span></h2>
                <p className="font-dmSans text-[15px] text-white/80">A verification code will be sent to Chris’s email (Ch•••@hotmail.com). Only Chris can complete the reset.</p>
                {msg && <p className="text-[#FF8A8A] text-[15px]" role="alert">{msg.text}</p>}
                <button className={primary} disabled={busy}>{busy ? "Sending…" : "Send code to Chris"}</button>
                <button type="button" className={link} onClick={() => go("login")}>← Back</button>
              </form>
            )}

            {step === "verify" && (
              <form onSubmit={setNew} className="flex flex-col gap-4">
                <h2 id="inv-title" className="font-montserrat text-[24px] font-semibold">Set a new <span className="text-brand-yellow">Password</span></h2>
                {msg && <p className={msg.type === "error" ? "text-[#FF8A8A] text-[15px]" : "text-brand-yellow text-[15px]"} role="alert">{msg.text}</p>}
                <input className={input} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} required autoFocus />
                <input className={input} type="password" autoComplete="new-password" placeholder="New password (min. 8 characters)" minLength={8} value={newPw} onChange={(e) => setNewPw(e.target.value)} required />
                <input className={input} type="password" autoComplete="new-password" placeholder="Confirm new password" minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
                <button className={primary} disabled={busy}>{busy ? "Saving…" : "Save new password"}</button>
                <button type="button" className={link} onClick={() => go("login")}>← Back</button>
              </form>
            )}

            {step === "done" && (
              <div className="flex flex-col gap-4">
                <h2 id="inv-title" className="font-montserrat text-[24px] font-semibold">Password <span className="text-brand-yellow">updated</span></h2>
                <p className="font-dmSans text-[15px] text-white/80">The new password is active. Anyone using the old password has been signed out.</p>
                <button type="button" className={primary} onClick={() => (window.location.href = "/api/investor/folder")}>Open folder</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default InvestorAccess;
