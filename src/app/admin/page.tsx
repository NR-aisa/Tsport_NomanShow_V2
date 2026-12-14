"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Building2,
  Download,
  Lightbulb,
  MonitorPlay,
  Send,
  Settings,
  ShieldAlert,
  Table2,
  Users,
} from "lucide-react";
import { TableStatus, TvDisplayMode } from "@/data/arena-data";
import { useArena } from "@/lib/arena-context";

type AdminTab = "overview" | "tables" | "users" | "transactions" | "tv" | "settings";

export default function AdminDashboardPage() {
  const {
    branches,
    activeBranchId,
    setActiveBranchId,
    activeBranch,
    tables,
    setTableStatus,
    toggleTableLight,
    players,
    issueOrWaiveFine,
    adjustPlayerXp,
    toggleSuspendPlayer,
    transactions,
    refundTransaction,
    tvMode,
    setTvMode,
    tvAnnouncement,
    pushAnnouncement,
    settings,
    updateSettings,
  } = useArena();

  const [tab, setTab] = useState<AdminTab>("overview");
  const [txFilter, setTxFilter] = useState<string>("all");
  const [draftAnnouncement, setDraftAnnouncement] = useState(tvAnnouncement);
  const [adminToast, setAdminToast] = useState("");

  const branchTables = tables.filter((t) => t.branchId === activeBranchId);
  const occupiedCount = branchTables.filter((t) => t.status === "occupied").length;
  const totalRevenue = transactions
    .filter((t) => t.status === "PAID")
    .reduce((acc, t) => acc + t.amountRm, 0);

  const filteredTx = transactions.filter((t) =>
    txFilter === "all" ? true : t.method === txFilter
  );

  const exportCsv = () => {
    const header = "ID,PlayerID,BranchID,Type,Method,AmountRM,Status,Timestamp\n";
    const rows = filteredTx
      .map((t) => `${t.id},${t.playerId},${t.branchId},${t.type},${t.method},${t.amountRm},${t.status},"${t.timestamp}"`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tsports-${activeBranch.code}-transactions.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setAdminToast("Exported transaction CSV report.");
  };

  return (
    <section className="py-12 md:py-16">
      <div className="arefin-container space-y-8">
        {/* Multi-Tenant Header */}
        <div className="atto-card flex flex-col justify-between gap-4 rounded-lg p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[hsl(var(--primary-bright))] uppercase">
              Multi-Tenant Command Center · {activeBranch.companyName}
            </p>
            <h1 className="font-heading mt-1 text-3xl font-bold">
              Admin &amp; IoT Operations
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3.5 py-2">
              <Building2 className="h-4 w-4 text-[hsl(var(--primary-bright))]" />
              <select
                value={activeBranchId}
                onChange={(e) => setActiveBranchId(e.target.value)}
                aria-label="Branch scope"
                className="bg-transparent text-xs font-semibold outline-none"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <Link href="/tv" className="btn-brand inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 text-xs">
              <MonitorPlay className="h-4 w-4" /> Open 55&quot; TV
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview" as const, label: "Reports & KPIs", icon: BarChart3 },
            { id: "tables" as const, label: "Branch & IoT Tables", icon: Table2 },
            { id: "users" as const, label: "Users & Fines", icon: Users },
            { id: "transactions" as const, label: "Transactions", icon: Download },
            { id: "tv" as const, label: "TV & Offers", icon: MonitorPlay },
            { id: "settings" as const, label: "Dynamic Settings", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 text-xs font-semibold transition-all duration-300 ${
                  tab === item.id
                    ? "btn-brand"
                    : "border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary-bright))] hover:bg-[hsl(var(--card-bg-hover))]"
                }`}
              >
                <Icon className="h-4 w-4" /> {item.label}
              </button>
            );
          })}
        </div>

        {adminToast && (
          <div className="rounded-md border border-[hsl(var(--primary-bright))]/40 bg-[hsl(var(--primary-bright))]/10 p-3 text-xs font-semibold text-[hsl(var(--primary-bright))]">
            {adminToast}
          </div>
        )}

        {/* TAB 1: OVERVIEW & REPORTS */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="gap-px-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "PAID REVENUE", val: `RM ${totalRevenue.toFixed(2)}` },
                { label: "OCCUPANCY", val: `${occupiedCount} / ${branchTables.length} Courts` },
                { label: "REGISTERED PLAYERS", val: `${players.length} Accounts` },
                { label: "CLIMATE / LUX", val: `${activeBranch.telemetry.tempC}°C · ${activeBranch.telemetry.lightingLux} Lux` },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-[hsl(var(--card-bg))] p-6">
                  <div className="text-[11px] font-semibold tracking-widest text-[hsl(var(--muted-foreground))] uppercase">
                    {kpi.label}
                  </div>
                  <div className="font-heading mt-2 text-2xl font-bold text-[hsl(var(--primary-bright))]">
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="atto-card rounded-lg p-6">
              <h2 className="font-heading text-lg font-bold">Hourly Occupancy Distribution</h2>
              <div className="mt-6 grid grid-cols-6 items-end gap-3 h-40">
                {[
                  { hr: "10 AM", pct: 35 },
                  { hr: "2 PM", pct: 55 },
                  { hr: "6 PM", pct: 80 },
                  { hr: "9 PM", pct: 95 },
                  { hr: "12 AM", pct: 70 },
                  { hr: "2 AM", pct: 45 },
                ].map((bar) => (
                  <div key={bar.hr} className="flex h-full flex-col items-center justify-end gap-2">
                    <div
                      className="w-full rounded-t-lg bg-[hsl(var(--primary-bright))]"
                      style={{ height: `${bar.pct}%` }}
                    />
                    <span className="text-[11px] text-[hsl(var(--muted-foreground))]">{bar.hr}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BRANCH & IOT TABLES */}
        {tab === "tables" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {branchTables.map((t) => (
              <div key={t.id} className="atto-card space-y-4 rounded-lg p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold">{t.name}</h3>
                    <div className="text-xs text-[hsl(var(--muted-foreground))]">
                      {t.group} · {t.sport}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleTableLight(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                      t.lightOn
                        ? "border-amber-400/50 bg-amber-400/15 text-amber-400 hover:bg-amber-400 hover:text-black"
                        : "border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary-bright))] hover:text-[hsl(var(--foreground))]"
                    }`}
                  >
                    <Lightbulb className="h-3.5 w-3.5" /> {t.lightOn ? "500 Lux ON" : "Light OFF"}
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {(["free", "occupied", "reserved", "maintenance"] as TableStatus[]).map((st) => {
                    const active = t.status === st;
                    const activeClass =
                      st === "free"
                        ? "border-[hsl(var(--status-live))] bg-[hsl(var(--status-live))]/15 text-[hsl(var(--status-live))] hover:bg-[hsl(var(--status-live))] hover:text-black"
                        : st === "occupied"
                        ? "btn-brand border border-[hsl(var(--primary-bright))]"
                        : st === "reserved"
                        ? "border-[hsl(var(--status-gold))] bg-[hsl(var(--status-gold))]/15 text-[hsl(var(--status-gold))] hover:bg-[hsl(var(--status-gold))] hover:text-black"
                        : "border-[hsl(var(--status-crimson))] bg-[hsl(var(--status-crimson))]/15 text-[hsl(var(--status-crimson))] hover:bg-[hsl(var(--status-crimson))] hover:text-white";
                    return (
                      <button
                        key={st}
                        onClick={() => setTableStatus(t.id, st)}
                        className={`rounded-md border py-2 text-[10px] font-bold uppercase transition-all duration-300 ${
                          active
                            ? activeClass
                            : "border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary-bright))] hover:bg-[hsl(var(--card-bg-hover))] hover:text-[hsl(var(--foreground))]"
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: USERS & FINES */}
        {tab === "users" && (
          <div className="atto-card overflow-hidden rounded-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] uppercase text-[hsl(var(--muted-foreground))]">
                  <tr>
                    <th className="px-5 py-3.5">Player</th>
                    <th className="px-5 py-3.5">XP</th>
                    <th className="px-5 py-3.5">Fine</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[hsl(var(--border))]">
                  {players.map((p) => (
                    <tr key={p.id}>
                      <td className="px-5 py-3.5 font-semibold">{p.name}</td>
                      <td className="px-5 py-3.5 font-mono">{p.xp} XP</td>
                      <td className="px-5 py-3.5">
                        {p.outstandingFine > 0 ? (
                          <span className="inline-flex items-center gap-1 font-bold text-red-400">
                            <ShieldAlert className="h-3.5 w-3.5" /> RM {p.outstandingFine}
                          </span>
                        ) : (
                          "Clear"
                        )}
                      </td>
                      <td className="px-5 py-3.5">{p.suspended ? "SUSPENDED" : p.membership.toUpperCase()}</td>
                      <td className="px-5 py-3.5 text-right space-x-1.5">
                        <button onClick={() => adjustPlayerXp(p.id, 100)} className="rounded border border-[hsl(var(--border))] px-2 py-1">+100 XP</button>
                        <button
                          onClick={() => issueOrWaiveFine(p.id, p.outstandingFine > 0 ? "waive" : "issue")}
                          className="rounded border border-[hsl(var(--border))] px-2 py-1"
                        >
                          {p.outstandingFine > 0 ? "Waive Fine" : `Issue RM ${settings.overstayFineAmount}`}
                        </button>
                        <button onClick={() => toggleSuspendPlayer(p.id)} className="rounded border border-red-500/40 px-2 py-1 text-red-400">
                          {p.suspended ? "Unsuspend" : "Suspend"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: TRANSACTIONS */}
        {tab === "transactions" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {["all", "DuitNow QR", "Card (Stripe)", "Wise"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setTxFilter(m)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      txFilter === m ? "btn-brand" : "border border-[hsl(var(--border))]"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button onClick={exportCsv} className="btn-brand-outline inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs">
                <Download className="h-3.5 w-3.5" /> Export CSV
              </button>
            </div>

            <div className="atto-card space-y-2 rounded-lg p-5">
              {filteredTx.map((t) => (
                <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] px-4 py-3 text-xs">
                  <div>
                    <span className="font-mono font-bold">{t.id}</span> · {t.type} ({t.method}) · {t.timestamp}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-sm font-bold text-[hsl(var(--status-gold))]">
                      RM {t.amountRm.toFixed(2)}
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-semibold">{t.status}</span>
                    {t.status === "PAID" && (
                      <button
                        onClick={() => {
                          const res = refundTransaction(t.id);
                          setAdminToast(res.ok ? `Refunded ${t.id}` : res.error ?? "Cannot refund.");
                        }}
                        className="rounded border border-[hsl(var(--border))] px-2 py-1 hover:border-amber-400"
                      >
                        Refund
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TV & OFFERS */}
        {tab === "tv" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="atto-card space-y-4 rounded-lg p-6">
              <h2 className="font-heading text-xl font-bold">55&quot; Display Screen Controller</h2>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Active TV Mode: <strong className="text-[hsl(var(--primary-bright))] uppercase">{tvMode}</strong>
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {(["leaderboard", "challenge", "bidding", "tables", "announcement"] as TvDisplayMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setTvMode(m);
                      setAdminToast(`Pushed ${m.toUpperCase()} mode to 55" Venue TV.`);
                    }}
                    className={`min-h-[44px] rounded-md text-xs font-semibold uppercase ${
                      tvMode === m ? "btn-brand" : "border border-[hsl(var(--border))]"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="atto-card space-y-4 rounded-lg p-6">
              <h2 className="font-heading text-xl font-bold">Offer &amp; Announcement Composer</h2>
              <textarea
                rows={3}
                value={draftAnnouncement}
                onChange={(e) => setDraftAnnouncement(e.target.value)}
                className="w-full rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-3 text-sm outline-none"
              />
              <button
                onClick={() => {
                  pushAnnouncement(draftAnnouncement);
                  setAdminToast("Announcement pushed to 55\" TV & Player Inbox.");
                }}
                className="btn-brand inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 text-xs"
              >
                <Send className="h-4 w-4" /> Push Live to TV &amp; Players
              </button>
            </div>
          </div>
        )}

        {/* TAB 6: DYNAMIC SETTINGS (Zero Hardcoded Rates) */}
        {tab === "settings" && (
          <div className="atto-card rounded-lg p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold">
              Dynamic Business Rules (Live Across All Routes)
            </h2>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              Changing any value below immediately updates `/`, `/plan`, `/payment`, `/challenges`, and `/tv`.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Membership Monthly (RM)", key: "membershipMonthlyFee" as const, step: 1 },
                { label: "Member Per-Visit (RM)", key: "membershipVisitFee" as const, step: 0.1 },
                { label: "Walk-In Session (RM)", key: "walkInSessionFee" as const, step: 1 },
                { label: "VIP Annual (RM)", key: "vipAnnualFee" as const, step: 10 },
                { label: "Overstay Fine (RM)", key: "overstayFineAmount" as const, step: 10 },
                { label: "Standard Challenge Bet (XP)", key: "betTierStandardXp" as const, step: 50 },
                { label: "High Stakes Bet (XP)", key: "betTierHighXp" as const, step: 50 },
                { label: "TV Rotation (Seconds)", key: "screenRotationSeconds" as const, step: 5 },
              ].map((field) => (
                <label key={field.key} className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--surface-section))] p-4">
                  <span className="block text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase">
                    {field.label}
                  </span>
                  <input
                    type="number"
                    step={field.step}
                    value={settings[field.key]}
                    onChange={(e) => updateSettings({ [field.key]: Number(e.target.value) })}
                    className="mt-2 w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 font-mono text-base font-bold outline-none focus:border-[hsl(var(--primary-bright))]"
                  />
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
