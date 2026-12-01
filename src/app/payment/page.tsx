"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CreditCard,
  Lock,
  QrCode,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function PaymentPage() {
  const router = useRouter();
  const {
    currentUser,
    selectedPlan,
    getEffectiveFees,
    settings,
    activeBranch,
    recordTransaction,
    failedPaymentAttempts,
    paymentLocked,
    attemptPaymentFailure,
    resetPaymentLockout,
  } = useArena();

  const [method, setMethod] = useState<"DuitNow QR" | "Card (Stripe)">("DuitNow QR");
  const [fineAck, setFineAck] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(299);
  const [processing, setProcessing] = useState(false);

  const fees = getEffectiveFees();
  const isActiveMember = currentUser.membership === "active";

  const amountDue =
    selectedPlan === "walkin"
      ? fees.walkInFee
      : selectedPlan === "vip"
      ? fees.vipAnnualFee
      : isActiveMember
      ? fees.visitFee
      : fees.monthlyFee;

  const txType =
    selectedPlan === "walkin"
      ? "Walk-In"
      : selectedPlan === "vip"
      ? "VIP Annual"
      : isActiveMember
      ? "Check-In"
      : "Membership";

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const handleConfirmPayment = () => {
    if (paymentLocked || !fineAck) return;
    setProcessing(true);
    setTimeout(() => {
      recordTransaction({
        playerId: currentUser.id,
        branchId: activeBranch.id,
        type: txType,
        method,
        amountRm: amountDue,
        status: "PAID",
        sessionStarted: false,
      });
      resetPaymentLockout();
      router.push("/pass");
    }, 450);
  };

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-3xl">
          <div className="atto-card rounded-3xl p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[hsl(var(--border))] pb-6">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                  PayNet DuitNow &amp; Stripe Gateway · Step 3 of 4
                </p>
                <h1 className="font-heading mt-1 text-2xl font-bold md:text-3xl">
                  Complete Checkout
                </h1>
              </div>
              <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2 text-right">
                <div className="text-[11px] text-[hsl(var(--muted-foreground))] uppercase">
                  Amount Due ({txType})
                </div>
                <div className="font-heading text-2xl font-bold text-[hsl(var(--primary-bright))]">
                  RM {amountDue.toFixed(2)}
                </div>
              </div>
            </div>

            {paymentLocked && (
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-red-500/40 bg-red-500/10 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <div className="text-sm font-bold text-red-300">
                      15-Minute Security Lockout Active
                    </div>
                    <p className="mt-1 text-xs text-red-200/80">
                      Reached {settings.failedPaymentMaxAttempts} failed payment attempts per security policy.
                    </p>
                  </div>
                </div>
                <button
                  onClick={resetPaymentLockout}
                  className="rounded-lg border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/20"
                >
                  Reset Demo Lockout
                </button>
              </div>
            )}

            {/* Payment Method Selector */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMethod("DuitNow QR")}
                className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                  method === "DuitNow QR"
                    ? "border-[hsl(var(--primary-bright))] bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]"
                    : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]"
                }`}
              >
                <QrCode className="h-4 w-4" /> DuitNow QR (Malaysia)
              </button>
              <button
                type="button"
                onClick={() => setMethod("Card (Stripe)")}
                className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                  method === "Card (Stripe)"
                    ? "border-[hsl(var(--primary-bright))] bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]"
                    : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]"
                }`}
              >
                <CreditCard className="h-4 w-4" /> Card (Stripe / Wise)
              </button>
            </div>

            {method === "DuitNow QR" ? (
              <div className="mt-6 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6 sm:grid-cols-12">
                <div className="flex flex-col items-center sm:col-span-5">
                  <div className="rounded-2xl bg-white p-4 shadow-md">
                    {/* Crisp SVG QR pattern representing dynamic DuitNow payload */}
                    <svg viewBox="0 0 120 120" className="h-40 w-40 text-slate-900" role="img" aria-label="Dynamic DuitNow QR code">
                      <rect width="120" height="120" fill="#ffffff" />
                      <rect x="8" y="8" width="32" height="32" fill="none" stroke="#db2777" strokeWidth="6" />
                      <rect x="18" y="18" width="12" height="12" fill="#0f172a" />
                      <rect x="80" y="8" width="32" height="32" fill="none" stroke="#db2777" strokeWidth="6" />
                      <rect x="90" y="18" width="12" height="12" fill="#0f172a" />
                      <rect x="8" y="80" width="32" height="32" fill="none" stroke="#db2777" strokeWidth="6" />
                      <rect x="18" y="90" width="12" height="12" fill="#0f172a" />
                      <path
                        d="M50 12h8v8h-8zm12 8h8v12h-8zm-12 16h12v8H50zm0 16h24v8H50zm32 0h16v8H82zm-32 16h8v16h-8zm16 8h16v8H66zm24-8h16v16H90zm-24 24h24v8H66zm-16 12h12v8H50zm28 0h28v8H78z"
                        fill="#0f172a"
                      />
                    </svg>
                  </div>
                  <div className="mt-3 flex items-center gap-2 font-mono text-xs text-[hsl(var(--muted-foreground))]">
                    <span>Expires in {mm}:{ss}</span>
                    <button
                      type="button"
                      onClick={() => setSecondsLeft(299)}
                      className="text-[hsl(var(--primary-bright))] hover:underline"
                      title="Refresh QR"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 sm:col-span-7">
                  <span className="inline-block rounded-full bg-pink-500/15 px-3 py-1 text-[11px] font-bold text-pink-400">
                    DUITNOW NATIONAL QR · PAYNET READY
                  </span>
                  <h2 className="font-heading text-lg font-bold">
                    Scan with any Malaysian Bank or E-Wallet
                  </h2>
                  <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                    Works with Maybank MAE, CIMB OCTO, Touch &apos;n Go eWallet, GrabPay, and Boost. Dynamic QR locks your exact RM {amountDue.toFixed(2)} session pass.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-medium text-[hsl(var(--muted-foreground))]">
                    {["Maybank MAE", "CIMB", "TNG eWallet", "GrabPay"].map((b) => (
                      <span key={b} className="rounded-md border border-[hsl(var(--border))] px-2.5 py-1">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-4 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[hsl(var(--primary-bright))]">
                  <ShieldCheck className="h-4 w-4" /> Tokenized via Stripe / Wise PCI-DSS Checkout
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    aria-label="Card number"
                    className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 font-mono text-sm outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      defaultValue="08/29"
                      aria-label="Card expiry"
                      className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 font-mono text-sm outline-none"
                    />
                    <input
                      type="text"
                      defaultValue="884"
                      aria-label="Card CVC"
                      className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 font-mono text-sm outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Overstay Fine Policy Acknowledgement */}
            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
              <input
                type="checkbox"
                checked={fineAck}
                onChange={(e) => setFineAck(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary-bright))]"
              />
              <span>
                I acknowledge the RM {settings.overstayFineAmount.toFixed(0)} contractual overstay penalty if I exceed my booked session window ({settings.walkInDurationMinutes / 60} hours for walk-in).
              </span>
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={attemptPaymentFailure}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[hsl(var(--border))] px-4 py-2.5 text-xs font-medium text-[hsl(var(--muted-foreground))] hover:border-amber-400/60"
              >
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                Simulate Failed Attempt ({failedPaymentAttempts}/{settings.failedPaymentMaxAttempts})
              </button>

              <button
                type="button"
                disabled={paymentLocked || !fineAck || processing}
                onClick={handleConfirmPayment}
                className="btn-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm disabled:opacity-50"
              >
                {processing ? "Verifying Webhook..." : `Confirm RM ${amountDue.toFixed(2)} Payment`}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
