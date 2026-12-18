"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { getBrowserAuth } from "@/lib/account-auth";

const oauthProviders = ["google", "github"] as const;
export const oauthReturnIntent = "godmode.account.return";

type SignInProps = { checkoutId: string | null; plan: string | null; existingAccountOnly?: never }
  | { existingAccountOnly: true; checkoutId?: never; plan?: never };

export function AccountSignIn({ checkoutId, plan, existingAccountOnly }: SignInProps) {
  const [email, setEmail] = useState("");
  const [sentEmail, setSentEmail] = useState("");
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resendLeft, setResendLeft] = useState(0);
  const inputs = useRef<HTMLInputElement[]>([]);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  function startResend() {
    setResendLeft(30);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setResendLeft((s) => {
        if (s <= 1) { window.clearInterval(timerRef.current); return 0; }
        return s - 1;
      });
    }, 1000);
  }

  async function signInWith(provider: (typeof oauthProviders)[number]) {
    const auth = getBrowserAuth();
    if (!auth || busy) return;
    setBusy(true);
    setError("");
    try {
      const intent = new URLSearchParams();
      if (checkoutId) intent.set("checkout", checkoutId);
      if (plan) intent.set("plan", plan);
      if (existingAccountOnly) intent.set("returnTo", "delete-account");
      sessionStorage.setItem(oauthReturnIntent, intent.toString());
      const { error } = await auth.signInWithOAuth({
        provider,
        options: { redirectTo: new URL("/account/", window.location.origin).href },
      });
      if (error) throw error;
    } catch {
      setError("Could not open sign-in. Try again or use email.");
      setBusy(false);
    }
  }

  async function handleEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const auth = getBrowserAuth();
    if (!auth || busy) return;
    const address = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address)) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { error } = await auth.signInWithOtp({
        email: address,
        options: { shouldCreateUser: !existingAccountOnly },
      });
      if (error) throw error;
      setSentEmail(address);
      setDigits(Array(6).fill(""));
      startResend();
      setTimeout(() => inputs.current[0]?.focus({ preventScroll: true }), 50);
    } catch {
      setError("Could not send a code. Check the address and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(code: string) {
    const auth = getBrowserAuth();
    if (!auth || busy) return;
    setBusy(true);
    setError("");
    try {
      const { error } = await auth.verifyOtp({ email: sentEmail, token: code, type: "email" });
      if (error) throw error;
    } catch {
      setError("Could not verify that code. Check it or request a new one.");
      setDigits(Array(6).fill(""));
      setTimeout(() => inputs.current[0]?.focus({ preventScroll: true }), 50);
    } finally {
      setBusy(false);
    }
  }

  function setDigit(i: number, v: string) {
    const val = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) inputs.current[i + 1]?.focus();
    if (next.every((d) => d) && next.join("").length === 6) {
      void verifyCode(next.join(""));
    }
  }

  async function resend() {
    const auth = getBrowserAuth();
    if (!auth || busy || resendLeft > 0) return;
    setBusy(true);
    setError("");
    try {
      const { error } = await auth.signInWithOtp({
        email: sentEmail,
        options: { shouldCreateUser: !existingAccountOnly },
      });
      if (error) throw error;
      setError("");
      const msg = document.getElementById("code-ok");
      if (msg) msg.textContent = "A new code is on its way.";
      startResend();
    } catch {
      setError("Could not resend the code. Try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sentEmail) {
    return (
      <section className="code" aria-labelledby="tCode">
        <h2 id="tCode">Check your email</h2>
        <p>We sent a 6-digit code to <b>{sentEmail}</b>.</p>
        <div className="digits" role="group" aria-label="6-digit code">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { if (el) inputs.current[i] = el; }}
              inputMode="numeric"
              maxLength={1}
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`}
              value={d}
              className={d ? "f" : ""}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !digits[i] && i > 0) {
                  const next = [...digits];
                  next[i - 1] = "";
                  setDigits(next);
                  inputs.current[i - 1]?.focus();
                }
                if (e.key === "ArrowLeft" && i > 0) inputs.current[i - 1]?.focus();
                if (e.key === "ArrowRight" && i < 5) inputs.current[i + 1]?.focus();
              }}
              onPaste={(e) => {
                const t = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
                if (!t) return;
                e.preventDefault();
                const next = Array(6).fill("");
                t.split("").forEach((c, idx) => { next[idx] = c; });
                setDigits(next);
                const focusIdx = Math.min(t.length, 5);
                inputs.current[focusIdx]?.focus();
                if (t.length === 6) void verifyCode(t);
              }}
              disabled={busy}
            />
          ))}
        </div>
        {error && <p className="msg" role="alert">{error}</p>}
        <p className="msg ok" id="code-ok" role="status" />
        <div className="row">
          <button className="ghost" type="button" disabled={busy || resendLeft > 0} onClick={() => void resend()}>
            {resendLeft > 0 ? `Resend in ${resendLeft}s` : "Resend code"}
          </button>
          <button className="ghost" type="button" disabled={busy} onClick={() => { setSentEmail(""); setDigits(Array(6).fill("")); setError(""); if (timerRef.current) window.clearInterval(timerRef.current); }}>
            Use another email
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="provs">
        {oauthProviders.map((provider) => (
          <button
            key={provider}
            className={`prov${busy ? " busy" : ""}`}
            type="button"
            disabled={busy}
            onClick={() => void signInWith(provider)}
            onPointerMove={(e) => {
              const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
              e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
            }}
          >
            <Image src={`/sources/${provider}.png`} alt="" width={22} height={22} />
            {provider === "google" ? "Google" : "GitHub"}
          </button>
        ))}
      </div>
      <div className="or">or</div>
      <form id="fEmail" noValidate onSubmit={handleEmail}>
        <label className="fld" id="fldEmail">
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            placeholder=" "
            required
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            disabled={busy}
          />
          <span>Email address</span>
        </label>
        {error && <p className="msg" role="alert">{error}</p>}
        <button className={`btn${busy ? " busy" : ""}`} type="submit" id="bSend" disabled={busy}>
          <span className="bt">Send code</span>
        </button>
      </form>
    </>
  );
}
