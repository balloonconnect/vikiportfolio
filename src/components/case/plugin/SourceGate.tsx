"use client";
import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const GDC_REPO = "https://github.com/balloonconnect/global-design-check";
// SHA-256 of "vgdc-source:" + password. The password itself is not stored anywhere in this code.
const HASH = "b845edf7d5fb7ded45581ddedad6b0563e74d2f564ef38af5f1b0450ecacb996";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// "View the plugin source" asks for a password before opening the repository link.
// This is a courtesy gate in the browser, not real access control (the repository link is only a gate here).
export function SourceGate({ repo = GDC_REPO }: { repo?: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [fails, setFails] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const close = () => { setOpen(false); setValue(""); setError(""); trigger.current?.focus(); };
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === "Escape" && close(); addEventListener("keydown", k); return () => removeEventListener("keydown", k); });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Date.now() < lockedUntil) { setError("Too many attempts. Try again in a moment."); return; }
    const ok = (await sha256("vgdc-source:" + value)) === HASH;
    if (ok) { window.open(repo, "_blank", "noopener,noreferrer"); close(); setFails(0); return; }
    const n = fails + 1; setFails(n); setValue(""); setError("Incorrect password.");
    if (n >= 5) { setLockedUntil(Date.now() + 15000); setFails(0); setError("Too many attempts. Try again in 15 seconds."); }
    input.current?.focus();
  };

  return (
    <>
      <button ref={trigger} type="button" onClick={() => (open ? close() : setOpen(true))} aria-expanded={open} className="underline underline-offset-2 hover:text-fg">View the plugin source</button>.
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="block overflow-hidden">
            <form onSubmit={submit} aria-labelledby="src-gate-title" className="mt-4 max-w-[460px] rounded-[10px] border border-secondary bg-surface p-5 text-fg">
              <div className="flex items-center gap-2"><Lock size={16} /><h3 id="src-gate-title" className="text-[16px] font-semibold">Plugin source</h3></div>
              <p className="mt-1 text-[14px] text-muted">Enter the password to open the repository.</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label className="sr-only" htmlFor="src-gate-pw">Password</label>
                <input id="src-gate-pw" ref={input} type="password" autoComplete="off" value={value} onChange={(e) => { setValue(e.target.value); setError(""); }} placeholder="Password"
                  className="min-w-0 flex-1 rounded-[6px] border border-secondary bg-transparent px-3 py-2 text-[16px]" aria-invalid={!!error} aria-describedby={error ? "src-gate-err" : undefined} />
                <button type="submit" disabled={!value} className="press rounded-full bg-fg px-5 py-2 text-[15px] text-bg disabled:opacity-40">Open</button>
                <button type="button" onClick={close} className="px-2 py-2 text-[15px] text-muted hover:text-fg">Cancel</button>
              </div>
              {error && <p id="src-gate-err" role="alert" className="mt-2 text-[14px] text-[#d84646]">{error}</p>}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
