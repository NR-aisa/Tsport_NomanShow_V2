"use client";

import React, { useState } from "react";
import { Crown, Flame, Gavel, ShieldAlert } from "lucide-react";
import { useArena } from "@/lib/arena-context";

export default function ChampionBiddingPage() {
  const {
    players,
    bids,
    currentUser,
    activeBranch,
    placeChampionBid,
    resolveChampionBid,
  } = useArena();

  const champion = players.find((p) => p.isChampion) ?? players[0];
  const topBid = bids[0]?.amountXp ?? 500;
  const [bidAmount, setBidAmount] = useState(topBid + 100);
  const [message, setMessage] = useState("Ready for the 9 PM Title Match!");
  const [error, setError] = useState("");

  const handleBid = (e: React.FormEvent) => {
    e.preventDefault();
    const res = placeChampionBid(bidAmount, message);
    if (!res.ok) {
      setError(res.error ?? "Bid rejected.");
      return;
    }
    setError("");
    setBidAmount(bidAmount + 100);
  };

  return (
    <section className="py-12 md:py-20">
      <div className="arefin-container space-y-8">
        {/* Reigning Champion Card */}
        <div className="atto-card grid grid-cols-1 items-center gap-8 rounded-3xl p-8 lg:grid-cols-12">
          <div className="flex items-center gap-5 lg:col-span-7">
            <img
              src={champion.avatar}
              alt={champion.displayName}
              className="h-24 w-24 rounded-full border-4 border-amber-400 object-cover"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400 uppercase">
                <Crown className="h-3.5 w-3.5" /> Reigning Branch Champion · {activeBranch.code}
              </span>
              <h1 className="font-heading mt-3 text-3xl font-bold">{champion.displayName}</h1>
              <p className="mt-1 flex items-center gap-3 text-sm text-[hsl(var(--muted-foreground))]">
                <span className="font-bold text-[hsl(var(--status-gold))]">{champion.xp.toLocaleString()} XP</span>
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-4 w-4 text-amber-400" /> {champion.wins}W – {champion.losses}L
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-5 lg:col-span-5">
            <div className="text-xs font-semibold uppercase text-[hsl(var(--muted-foreground))]">
              Current Highest Bid
            </div>
            <div className="font-heading mt-1 text-3xl font-bold text-amber-400">
              {topBid.toLocaleString()} XP
            </div>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              Winner of the auction earns a televised 55&quot; TV title shot on Table 01.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleBid} className="atto-card space-y-4 rounded-2xl p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              <Gavel className="h-4 w-4" /> Place Challenger Bid
            </div>
            <h2 className="font-heading text-xl font-bold">
              Bid XP ({currentUser.xp.toLocaleString()} XP Available)
            </h2>
            <div>
              <label htmlFor="bid-xp" className="block text-xs font-semibold uppercase">
                Bid Amount (XP)
              </label>
              <input
                id="bid-xp"
                type="number"
                min={topBid + 50}
                value={bidAmount}
                onChange={(e) => setBidAmount(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 font-mono text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {[topBid + 50, topBid + 150, topBid + 300].map((preset) => (
                <button
                  type="button"
                  key={preset}
                  onClick={() => setBidAmount(preset)}
                  className="rounded-lg border border-[hsl(var(--border))] px-3 py-1.5 text-xs font-semibold hover:border-[hsl(var(--primary-bright))]"
                >
                  {preset} XP
                </button>
              ))}
            </div>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Challenge message"
              className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2.5 text-sm"
            />
            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                <ShieldAlert className="h-4 w-4 shrink-0" /> {error}
              </div>
            )}
            <button type="submit" className="btn-brand min-h-[44px] w-full rounded-xl text-sm">
              Submit {bidAmount} XP Bid
            </button>
          </form>

          <div className="atto-card rounded-2xl p-6 lg:col-span-7">
            <h2 className="font-heading text-xl font-bold">Live Auction Ladder</h2>
            <div className="mt-4 space-y-3">
              {bids.map((b, i) => {
                const p = players.find((pl) => pl.id === b.playerId);
                return (
                  <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-lg font-bold text-amber-400">#{i + 1}</span>
                      <img src={p?.avatar ?? "/assets/images/avatars/dp_user.png"} alt={p?.displayName ?? "Bidder"} className="h-10 w-10 rounded-full object-cover" />
                      <div>
                        <div className="text-sm font-bold">{p?.displayName}</div>
                        <div className="text-xs text-[hsl(var(--muted-foreground))]">
                          &ldquo;{b.message}&rdquo; · {b.timestamp}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-lg font-bold text-[hsl(var(--status-gold))]">
                        {b.amountXp} XP
                      </span>
                      {b.status === "pending" ? (
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => resolveChampionBid(b.id, "accepted")}
                            className="rounded-lg bg-[hsl(var(--primary-bright))] px-2.5 py-1 text-[11px] font-bold text-white"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => resolveChampionBid(b.id, "declined")}
                            className="rounded-lg border border-[hsl(var(--border))] px-2.5 py-1 text-[11px] text-[hsl(var(--muted-foreground))]"
                          >
                            Decline
                          </button>
                        </div>
                      ) : (
                        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase">
                          {b.status}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
