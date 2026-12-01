"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, KeyRound, Phone } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function LoginPage() {
  const router = useRouter();
  const { loginAsDemoUser, currentUser } = useArena();
  const [identifier, setIdentifier] = useState("+60 12-345 6789");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("123456");

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsDemoUser(identifier);
    router.push("/plan");
  };

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-lg">
          <div className="atto-card rounded-3xl p-8 md:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]">
              <KeyRound className="h-6 w-6" />
            </div>
            <p className="mt-5 text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              Returning Member Login
            </p>
            <h1 className="font-heading mt-2 text-3xl font-bold">
              Welcome Back to the Arena
            </h1>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Sign in with your registered phone or email to recognize your active membership ({currentUser.membership.toUpperCase()}).
            </p>

            {!otpSent ? (
              <form onSubmit={handleRequestOtp} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="login-id" className="block text-xs font-semibold tracking-wider uppercase">
                    Malaysian Phone (+60) or Email <span className="text-red-400">*</span>
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3.5 py-2.5">
                    <Phone className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                    <input
                      id="login-id"
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="+60 12-345 6789 or noman@tsports.my"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm">
                  Send 6-Digit OTP <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerify} className="mt-8 space-y-5">
                <div className="flex items-center gap-2 rounded-xl border border-[hsl(var(--primary-bright))]/40 bg-[hsl(var(--primary-bright))]/10 p-3 text-xs text-[hsl(var(--primary-bright))]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  6-digit verification code sent to {identifier} (demo code pre-filled).
                </div>
                <div>
                  <label htmlFor="otp-code" className="block text-xs font-semibold tracking-wider uppercase">
                    6-Digit OTP Code <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="otp-code"
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
                <button type="submit" className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm">
                  Verify &amp; Choose Plan <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-[hsl(var(--border))] pt-5 text-xs text-[hsl(var(--muted-foreground))]">
              <span>New to T Sports?</span>
              <Link href="/register" className="font-semibold text-[hsl(var(--primary-bright))] hover:underline">
                Create New Account →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
