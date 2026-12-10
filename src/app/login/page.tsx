"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, KeyRound, Mail, Phone } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function LoginPage() {
  const router = useRouter();
  const { loginAsDemoUser, currentUser } = useArena();
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const [phone, setPhone] = useState("+60 12-345 6789");
  const [email, setEmail] = useState("noman@tsports.my");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("123456");

  const activeIdentifier = loginMethod === "phone" ? phone.trim() : email.trim();

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeIdentifier) return;
    setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsDemoUser(activeIdentifier);
    router.push("/plan");
  };

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-lg">
          <div className="atto-card rounded-lg p-8 md:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]">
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
              <form onSubmit={handleRequestOtp} className="mt-7 space-y-5">
                {/* Method Switcher: Phone vs Email */}
                <div className="grid grid-cols-2 gap-1.5 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-1">
                  <button
                    type="button"
                    onClick={() => setLoginMethod("phone")}
                    className={`flex h-9 items-center justify-center gap-2 rounded-sm text-xs font-semibold transition ${
                      loginMethod === "phone"
                        ? "bg-[hsl(var(--primary-bright))] text-white"
                        : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5" /> Phone (+60)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod("email")}
                    className={`flex h-9 items-center justify-center gap-2 rounded-sm text-xs font-semibold transition ${
                      loginMethod === "email"
                        ? "bg-[hsl(var(--primary-bright))] text-white"
                        : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" /> Email
                  </button>
                </div>

                {loginMethod === "phone" ? (
                  <div>
                    <label htmlFor="login-phone" className="block text-xs font-semibold tracking-wider uppercase">
                      Malaysian Phone (+60) <span className="text-red-400">*</span>
                    </label>
                    <div className="mt-2 flex h-11 items-center gap-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3.5">
                      <Phone className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))]" />
                      <input
                        id="login-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+60 12-345 6789"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="login-email" className="block text-xs font-semibold tracking-wider uppercase">
                      Registered Email Address <span className="text-red-400">*</span>
                    </label>
                    <div className="mt-2 flex h-11 items-center gap-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3.5">
                      <Mail className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))]" />
                      <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="noman@tsports.my"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                )}

                <button type="submit" className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md text-sm">
                  Send 6-Digit OTP <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerify} className="mt-8 space-y-5">
                <div className="flex items-center gap-2 rounded-md border border-[hsl(var(--primary-bright))]/40 bg-[hsl(var(--primary-bright))]/10 p-3 text-xs text-[hsl(var(--primary-bright))]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  6-digit verification code sent to {activeIdentifier} (demo code pre-filled).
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
                    className="mt-2 w-full rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
                <button type="submit" className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md text-sm">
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
