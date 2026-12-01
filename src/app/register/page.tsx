"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldAlert, UserPlus } from "lucide-react";
import { useArena } from "@/lib/arena-context";

const AVATAR_OPTIONS = [
  "/assets/images/avatars/dp_user.png",
  "/assets/images/avatars/dp_amir.png",
  "/assets/images/avatars/dp_priya.png",
  "/assets/images/avatars/dp_lee.png",
  "/assets/images/avatars/dp_nurul.png",
  "/assets/images/avatars/dp_sara.png",
];

export default function RegisterPage() {
  const router = useRouter();
  const { registerPlayer, settings } = useArena();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+60 ");
  const [email, setEmail] = useState("");
  const [icLast4, setIcLast4] = useState("");
  const [dob, setDob] = useState("");
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);
  // Mandatory UNCHECKED PDPA 2010 Privacy Statement consent per business_spec.md §9.1
  const [pdpaConsent, setPdpaConsent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || icLast4.trim().length < 4) {
      setError("Please fill your full name, +60 phone number, and IC last 4 digits.");
      return;
    }
    if (!pdpaConsent) {
      setError("You must actively accept the PDPA 2010 Privacy Statement & Fine Policy before registering.");
      return;
    }
    registerPlayer({ name, phone, email, icLast4, plan: "walkin" });
    router.push("/plan");
  };

  return (
    <section className="hero-spotlight py-16 md:py-24">
      <div className="arefin-container">
        <div className="mx-auto max-w-2xl">
          <div className="atto-card rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[hsl(var(--primary-bright))]/15 text-[hsl(var(--primary-bright))]">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
                  New Player Onboarding · +{settings.xpStartingBalance} XP Welcome
                </p>
                <h1 className="font-heading text-2xl font-bold md:text-3xl">
                  Create Your Arena Profile
                </h1>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Avatar Picker */}
              <div>
                <span className="block text-xs font-semibold tracking-wider uppercase">
                  Choose Arena Avatar (Optional)
                </span>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {AVATAR_OPTIONS.map((src) => (
                    <button
                      type="button"
                      key={src}
                      onClick={() => setAvatar(src)}
                      className={`rounded-full p-0.5 transition ${
                        avatar === src
                          ? "ring-2 ring-[hsl(var(--primary-bright))]"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="Avatar option" className="h-11 w-11 rounded-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-semibold uppercase">
                    Full Name (per IC) <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aiman Hakim"
                    className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-phone" className="block text-xs font-semibold uppercase">
                    Mobile Number (+60) <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+60 12-345 6789"
                    className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold uppercase">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-ic" className="block text-xs font-semibold uppercase">
                    IC Last 4 Digits <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="reg-ic"
                    type="text"
                    required
                    maxLength={4}
                    value={icLast4}
                    onChange={(e) => setIcLast4(e.target.value.replace(/\D/g, ""))}
                    placeholder="e.g. 5512"
                    className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 font-mono text-sm outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-dob" className="block text-xs font-semibold uppercase">
                    Date of Birth
                  </label>
                  <input
                    id="reg-dob"
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </div>
              </div>

              {/* Mandatory Unchecked PDPA 2010 Privacy Statement */}
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                <p className="font-semibold text-[hsl(var(--foreground))]">
                  PDPA 2010 Privacy Notice &amp; Overstay Policy (Malaysia)
                </p>
                <p className="mt-1.5">
                  Your IC number and phone are stored strictly for venue security and unmanned access control (never shown publicly). Public leaderboards display your chosen display name &amp; XP only, and you can opt out anytime in Profile. Overstaying a booked walk-in session or entering without payment incurs a contractual RM {settings.overstayFineAmount.toFixed(0)} fine.
                </p>
                <label className="mt-3 flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-medium text-[hsl(var(--foreground))]">
                  <input
                    type="checkbox"
                    checked={pdpaConsent}
                    onChange={(e) => {
                      setPdpaConsent(e.target.checked);
                      setError("");
                    }}
                    className="h-5 w-5 accent-[hsl(var(--primary-bright))]"
                  />
                  <span>I have read and agree to the PDPA 2010 Privacy Statement &amp; RM {settings.overstayFineAmount.toFixed(0)} fine terms.</span>
                </label>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs font-medium text-red-400">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <button type="submit" className="btn-brand flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm">
                Continue to Plan Selection <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-[hsl(var(--border))] pt-5 text-xs text-[hsl(var(--muted-foreground))]">
              <span>Already a member?</span>
              <Link href="/login" className="font-semibold text-[hsl(var(--primary-bright))] hover:underline">
                Sign In Here →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
