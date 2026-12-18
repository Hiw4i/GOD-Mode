"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { getBrowserAuth } from "@/lib/account-auth";
import { PremiumRequestError, requestPremium } from "@/lib/premium-api";
import {
  availablePlans,
  isPlanId,
  parseAccountQuery,
  premiumPlans,
  providerCheckoutUrl,
  type CheckoutState,
  type PlanId,
  type PremiumCatalog,
  type Subscription,
} from "@/lib/premium-model";
import { premiumFeatures } from "@/lib/content";
import { AccountSignIn, oauthReturnIntent } from "./account-sign-in";
import { usePremiumCatalog } from "./use-premium-catalog";

const requestErrors: Record<string, string> = {
  unauthorized: "Your session ended. Sign in again to continue.",
  checkout_disabled: "New purchases are currently unavailable.",
  plan_unavailable: "That plan is no longer available. Refresh and choose another plan.",
  already_premium: "This account already has Premium.",
  checkout_pending: "A checkout is already in progress. Refresh to check its status.",
  checkout_not_found: "This checkout does not belong to the signed-in account. Sign in with the account you used to buy Premium.",
  cancel_unavailable: "Cancellation is currently unavailable. Refresh your subscription and try again.",
  promo_invalid: "This code is invalid, expired or already used.",
  promo_rate_limited: "Too many attempts. Wait before trying again.",
};

function errorMessage(error: unknown, fallback: string) {
  return error instanceof PremiumRequestError && Object.hasOwn(requestErrors, error.code)
    ? requestErrors[error.code]
    : fallback;
}

function formatDate(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString(undefined, { dateStyle: "long" }) : null;
}

function planName(plan: string | null) {
  if (isPlanId(plan)) return plan === "lifetime" ? "Founders Edition Lifetime" : `Premium ${premiumPlans[plan].name}`;
  if (plan?.startsWith("promo")) return "Premium · Promo";
  return plan ? "Premium" : "Free";
}

function isPending(state: CheckoutState | undefined) {
  return state === "creating" || state === "open" || state === "unknown";
}

function hasCurrentAccess(subscription: Subscription) {
  return subscription.status === "active"
    || ((subscription.status === "cancelled" || subscription.status === "past_due")
      && subscription.access_until !== null
      && Date.parse(subscription.access_until) > Date.now());
}

const TICKS = Array.from({ length: 60 }, (_, i) => {
  const a = (i / 60) * Math.PI * 2;
  const r1 = 95;
  const r2 = i % 5 ? 97.5 : 99.5;
  return { x1: 100 + Math.cos(a) * r1, y1: 100 + Math.sin(a) * r1, x2: 100 + Math.cos(a) * r2, y2: 100 + Math.sin(a) * r2 };
});

export function PremiumAccount() {
  const search = useSearchParams();
  const { checkoutId, plan } = parseAccountQuery(search.toString());
  const [authState, setAuthState] = useState<{ session: Session | null; error?: string } | null>(null);
  const { catalog, loaded } = usePremiumCatalog();

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!rm) document.documentElement.classList.add("fx");
    let mounted = true;
    const callback = new URLSearchParams(window.location.search);
    const auth = getBrowserAuth();
    if (!auth) {
      queueMicrotask(() => {
        if (mounted) setAuthState({ session: null, error: "Account services are currently unavailable." });
      });
      return () => { mounted = false; };
    }
    const { data: { subscription } } = auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === "INITIAL_SESSION") {
        const providerError = callback.has("error") || (callback.has("code") && !session);
        let restored = parseAccountQuery(window.location.search);
        try {
          const intent = sessionStorage.getItem(oauthReturnIntent);
          sessionStorage.removeItem(oauthReturnIntent);
          if (intent && (callback.has("code") || callback.has("error"))) {
            if (new URLSearchParams(intent).get("returnTo") === "delete-account") {
              window.location.replace(providerError ? "/delete-account/?error=sign_in_failed" : "/delete-account/");
              return;
            }
            restored = parseAccountQuery(intent);
          }
        } catch {
          // Restoring plan selection is optional.
        }
        const params = new URLSearchParams();
        if (restored.checkoutId) params.set("checkout", restored.checkoutId);
        if (restored.plan) params.set("plan", restored.plan);
        if (window.location.search.slice(1) !== params.toString()) {
          window.history.replaceState(null, "", params.size ? `/account/?${params}` : "/account/");
        }
        setAuthState({
          session,
          error: providerError ? "Sign-in did not complete. Try again or use email." : undefined,
        });
      } else {
        setAuthState({ session });
      }
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);

  // cursor follower
  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const cursor = document.querySelector(".cur") as HTMLElement | null;
    const dot = document.querySelector(".cur-dot") as HTMLElement | null;
    if (rm || !cursor || !dot) return;
    if (!matchMedia("(pointer:fine)").matches) return;
    let X = -100, Y = -100, cX = -100, cY = -100;
    const onMove = (e: PointerEvent) => { X = e.clientX; Y = e.clientY; };
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement | null;
      cursor.classList.toggle("big", !!t?.closest("a,button,.tab"));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    let raf = 0;
    const loop = () => {
      cX += (X - cX) * 0.22;
      cY += (Y - cY) * 0.22;
      cursor.style.transform = `translate(${cX}px,${cY}px)`;
      dot.style.transform = `translate(${X}px,${Y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!authState) return <p role="status" className="account-muted">Loading your account…</p>;

  if (authState.session) {
    return (
      <SignedInAccount
        key={authState.session.user.id}
        session={authState.session}
        checkoutId={checkoutId}
        plan={plan}
        catalog={catalog}
        catalogLoaded={loaded}
      />
    );
  }

  const selected = availablePlans(catalog).find((item) => item.id === plan);
  return (
    <section className="view signin" id="vOut" aria-labelledby="account-title">
      <h1 id="account-title" aria-label="Account">
        {"Account".split("").map((c, i) => (
          <span key={i} className="l" aria-hidden="true" style={{ "--i": i } as CSSProperties}>
            <i>{c}</i>
          </span>
        ))}
      </h1>
      {selected && <p className="account-selection">Premium {selected.name} · {selected.price} {selected.period}</p>}
      {plan === "lifetime" && loaded && catalog && !selected && <p>Founders Edition is sold out.</p>}
      {authState.error && <p role="alert" className="account-error">{authState.error}</p>}
      {getBrowserAuth() && <AccountSignIn checkoutId={checkoutId} plan={plan} />}
    </section>
  );
}

function SignedInAccount({
  session,
  checkoutId,
  plan,
  catalog,
  catalogLoaded,
}: {
  session: Session;
  checkoutId: string | null;
  plan: PlanId | null;
  catalog: PremiumCatalog | null;
  catalogLoaded: boolean;
}) {
  const [snapshot, setSnapshot] = useState<{ checkoutId: string | null; value?: Subscription; error?: string } | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState<{ message: string; error: boolean } | null>(null);
  const [tier, setTier] = useState<"month" | "year" | "lifetime">("year");
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoMsg, setPromoMsg] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    const place = () => {
      const ind = document.getElementById("ind");
      const btn = document.querySelector(`.tab[data-t="${tier}"]`) as HTMLElement | null;
      if (!ind || !btn || !btn.offsetWidth) return;
      ind.classList.remove("nt");
      ind.style.width = btn.offsetWidth + "px";
      ind.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    const t = window.setTimeout(place, 50);
    window.addEventListener("resize", place);
    return () => { window.clearTimeout(t); window.removeEventListener("resize", place); };
  }, [tier, catalogLoaded]);
  const token = session.access_token;
  const current = snapshot?.checkoutId === checkoutId ? snapshot : null;
  const subscription = current?.value;
  const pending = isPending(subscription?.checkout_state);
  const foundersSoldOut = plan === "lifetime" && catalog && !availablePlans(catalog).some((item) => item.id === plan);
  const canPurchase = !!subscription && !pending && !hasCurrentAccess(subscription) && !subscription.can_cancel;
  const resumeUrl = subscription?.checkout_state === "open" ? providerCheckoutUrl(subscription.checkout_url) : null;

  useEffect(() => {
    if (busy) return;
    const controller = new AbortController();
    let timer: number | undefined;
    let polling = false;
    const pollUntil = Date.now() + 60_000;

    async function load() {
      if (polling || document.hidden) return;
      window.clearTimeout(timer);
      polling = true;
      try {
        const value = await requestPremium("status", {
          input: checkoutId ? { checkout_id: checkoutId } : {},
          token,
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setSnapshot({ checkoutId, value });
        if (isPending(value.checkout_state) && Date.now() < pollUntil) {
          timer = window.setTimeout(load, 4_000);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setSnapshot({ checkoutId, error: errorMessage(error, "Could not load your subscription. Try refreshing.") });
        }
      } finally {
        polling = false;
      }
    }

    void load();
    document.addEventListener("visibilitychange", load);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, [token, checkoutId, refresh, busy]);

  async function startCheckout(selected: PlanId) {
    if (busy || !catalog?.checkout_enabled) return;
    setBusy(true);
    setFeedback(null);
    try {
      const result = await requestPremium("checkout", { input: { plan: selected }, token });
      const auth = getBrowserAuth();
      const currentSession = await auth?.getSession();
      if (currentSession?.data.session?.user.id !== session.user.id) return;
      const query = new URLSearchParams({ plan: selected, checkout: result.checkout_id });
      window.history.replaceState(null, "", `/account/?${query}`);
      const link = result.checkout_state === "open" ? providerCheckoutUrl(result.checkout_url) : null;
      if (link) {
        window.location.assign(link);
      } else if (result.checkout_state === "open") {
        setFeedback({ error: true, message: "The checkout link is unavailable. Refresh your subscription and try again." });
      }
    } catch (error) {
      setFeedback({ error: true, message: errorMessage(error, "Could not start checkout. Refresh your subscription and try again.") });
    } finally {
      setBusy(false);
    }
  }

  async function manage(action: "cancel" | "redeem" | "signout", event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      if (action === "signout") {
        const auth = getBrowserAuth();
        if (!auth) throw new Error("Auth unavailable");
        const { error } = await auth.signOut({ scope: "local" });
        if (error) throw error;
        return;
      }
      if (action === "redeem") {
        const value = await requestPremium("redeem", { input: { code: code.trim() }, token });
        setSnapshot({ checkoutId, value });
        setConfirmCancel(false);
        setCode("");
        setPromoMsg({ text: "Promo applied.", ok: true });
      } else {
        const value = await requestPremium("cancel", { token });
        setSnapshot({ checkoutId, value });
        setConfirmCancel(false);
        setFeedback({ error: false, message: value.can_cancel ? "Cancellation requested. Refresh your status to confirm." : "Automatic renewal cancelled." });
      }
    } catch (error) {
      if (action === "redeem") {
        setPromoMsg({ text: errorMessage(error, "This code isn’t valid."), ok: false });
      } else {
        setFeedback({ error: true, message: errorMessage(error, "Could not complete this request. Try again.") });
      }
    } finally {
      setBusy(false);
    }
  }

  const sub = subscription;
  const gaugeStatus = hasCurrentAccess(sub ?? { status: "free", plan: null, access_until: null, next_charge_at: null, can_cancel: false })
    ? "active"
    : (sub?.status === "expired" || sub?.status === "revoked" || sub?.status === "past_due")
      ? "expired"
      : "free";
  const pupR = gaugeStatus === "active" ? 11 : gaugeStatus === "expired" ? 7 : 8;

  const tierPlanId: PlanId = tier === "month" ? "monthly" : tier === "year" ? "yearly" : "lifetime";
  const plans = availablePlans(catalog);
  const selectedPlan = plans.find((p) => p.id === tierPlanId) ?? plans.find((p) => p.id === "yearly") ?? plans[0];
  const monthly = plans.find((p) => p.id === "monthly");
  const savings = monthly && selectedPlan && selectedPlan.id !== "monthly"
    ? Math.floor(100 * (1 - selectedPlan.price_minor / (12 * monthly.price_minor)))
    : 0;
  const foundersSold = Math.min(100, Math.max(0, catalog?.founders_sold ?? 0));
  const isLifetime = tier === "lifetime";

  const untilText = sub
    ? (sub.access_until
        ? `${sub.status === "expired" ? "Ended" : "Access until"} ${formatDate(sub.access_until)}`
        : sub.next_charge_at
          ? `Next charge ${formatDate(sub.next_charge_at)}`
          : (sub.status === "free" ? "No subscription yet" : ""))
    : "Checking your subscription…";

  return (
    <>
      <section className="view acct" id="vIn" aria-label="Subscription">
        <div className="me">
          <div className="gauge" data-s={gaugeStatus} aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <g>
                {TICKS.map((t, i) => (
                  <line key={i} className="tick" x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
                ))}
              </g>
              <circle className="trk" cx={100} cy={100} r={86} />
              <circle
                className="arc drawn"
                id="arc"
                cx={100}
                cy={100}
                r={86}
                pathLength={1}
                style={gaugeStatus === "expired" ? { strokeDasharray: ".2 .05" } : undefined}
              />
              <circle className="pup" id="pup" cx={100} cy={100} r={pupR} />
            </svg>
          </div>
          <div className="who">
            <p className="plan">{planName(sub?.plan ?? null)}</p>
            <span className="chip" data-s={gaugeStatus}>
              <i />
              <span id="chipT">{gaugeStatus === "active" ? "Active" : gaugeStatus === "expired" ? "Expired" : "Free"}</span>
            </span>
            <div className="facts">
              <span className="mut" id="until">{untilText}</span>
              <span className="mail" id="mail">{session.user.email}</span>
            </div>
          </div>
          <div className="tools">
            <button
              className="rf"
              type="button"
              aria-label="Refresh subscription"
              title="Refresh status"
              disabled={busy}
              onClick={() => setRefresh((v) => v + 1)}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M16.500 10a6.500 6.500 0 1 1-2-4.700M16.500 3v3.500H13" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="ghost" type="button" disabled={busy} onClick={() => void manage("signout")}>
              Sign out
            </button>
            {sub?.can_cancel && (
              confirmCancel ? (
                <div className="account-confirm">
                  <p>Your access continues until the end of the paid period.</p>
                  <div className="account-actions">
                    <button className="btn btn-outline" type="button" disabled={busy} onClick={() => void manage("cancel")}>
                      Confirm cancellation
                    </button>
                    <button className="account-text-button" type="button" disabled={busy} onClick={() => setConfirmCancel(false)}>
                      Keep subscription
                    </button>
                  </div>
                </div>
              ) : (
                <button className="account-text-button" type="button" disabled={busy} onClick={() => setConfirmCancel(true)}>
                  Cancel automatic renewal
                </button>
              )
            )}
          </div>
        </div>

        <div className="buy">
          <div className="panel go" id="panel">
            <p className="k" style={{ color: "var(--gold)" }}>Premium</p>
            <div className="tabs" id="tabs" role="group" aria-label="Billing period">
              <i className="ind nt" id="ind" style={{ width: undefined }} />
              <button className="tab" type="button" data-t="month" aria-pressed={tier === "month"} onClick={() => setTier("month")}>month</button>
              <button className="tab" type="button" data-t="year" aria-pressed={tier === "year"} onClick={() => setTier("year")}>year</button>
              <button className="tab" type="button" data-t="lifetime" aria-pressed={tier === "lifetime"} onClick={() => setTier("lifetime")}>lifetime</button>
            </div>
            <div className="price">
              <span className="n" id="priceN">{selectedPlan?.price ?? ""}</span>
              <span className="per" id="priceP">{selectedPlan?.period ?? ""}</span>
            </div>
            <p className="save" id="save">
              {isLifetime ? "" : (tier === "year" && savings > 0 ? `Save ${savings}% compared with monthly` : "")}
            </p>
            <div className={`fnd${isLifetime ? " on" : ""}`} id="fnd">
              <div className="fbar">
                <b id="fbar" style={{ "--f": foundersSold / 100 } as CSSProperties } />
              </div>
              <div className="flab" id="flab">Founders Edition · {foundersSold}/100 claimed</div>
            </div>
            <ul className="list" id="list">
              {[...premiumFeatures, isLifetime ? "One-time payment" : "Renews automatically · Cancel anytime"].map((label, i) => (
                <li key={label} style={{ "--i": i } as CSSProperties}>
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M3 9.500 7 13.500 15 4.500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                  </svg>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <p className="bill" id="bill">
              {isLifetime ? "One payment · No renewals" : "Renews automatically · Cancel anytime"}
            </p>
            <p className="link">Premium will be linked to <b id="linkMail">{session.user.email}</b></p>
            {resumeUrl && <a className="btn download-card-btn premium-cta" href={resumeUrl}>Continue to lava.top</a>}
            <a
              className={`btn gold${busy ? " busy" : ""}`}
              id="buy"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (canPurchase && selectedPlan) void startCheckout(selectedPlan.id);
              }}
              aria-disabled={!canPurchase}
            >
              <span className="bt" id="buyT">
                Continue to lava.top · {selectedPlan?.price ?? ""}
              </span>
            </a>
            <p className="note" id="note" role="status">
              {!catalogLoaded
                ? "Loading plans…"
                : !catalog?.checkout_enabled
                  ? "New purchases are currently unavailable."
                  : !canPurchase && subscription
                    ? (hasCurrentAccess(subscription) ? "This account already has Premium." : "")
                    : (foundersSoldOut ? "Founders Edition is sold out." : "")}
            </p>
          </div>

          <div className={`promo${promoOpen ? " open" : ""}`} id="promo">
            <button
              type="button"
              id="promoBtn"
              aria-expanded={promoOpen}
              onClick={() => {
                const o = !promoOpen;
                setPromoOpen(o);
                if (o) setTimeout(() => document.getElementById("promoIn")?.focus({ preventScroll: true }), 350);
              }}
            >
              <svg viewBox="0 0 14 14" aria-hidden="true">
                <path d="M4.500 2.500 9 7l-4.500 4.500" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Redeem a promo code
            </button>
            <div className="pw">
              <div>
                <form className="pf" id="pf" noValidate onSubmit={(e) => void manage("redeem", e)}>
                  <label className="fld">
                    <input
                      id="promoIn"
                      type="text"
                      autoComplete="off"
                      autoCapitalize="characters"
                      spellCheck={false}
                      placeholder="Promo code"
                      aria-label="Promo code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      disabled={busy}
                    />
                  </label>
                  <button className="btn" type="submit" id="bRedeem" disabled={busy || !code.trim()}>
                    <span className="bt">Redeem</span>
                  </button>
                </form>
                <p className={`pm${promoMsg?.ok ? " ok" : ""}`} id="pm" role="status">
                  {promoMsg?.text ?? ""}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {feedback && (
        <p role={feedback.error ? "alert" : "status"} className={feedback.error ? "account-error" : "account-status"}>
          {feedback.message}
        </p>
      )}

      {current?.error && (
        <p className="account-error" role="alert">
          {current.error}
          {checkoutId && <Link href="/account/"> View subscription without this checkout</Link>}
        </p>
      )}

      {!current && <p role="status" className="account-muted">Checking your subscription…</p>}
    </>
  );
}
