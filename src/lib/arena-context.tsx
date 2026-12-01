"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Branch,
  Challenge,
  ChampionBid,
  DEFAULT_SETTINGS,
  DynamicSettings,
  INITIAL_BIDS,
  INITIAL_BRANCHES,
  INITIAL_CHALLENGES,
  INITIAL_LOANS,
  INITIAL_PLAYERS,
  INITIAL_TABLES,
  INITIAL_TRANSACTIONS,
  Player,
  TableStatus,
  TransactionRecord,
  TvDisplayMode,
  VenueTable,
  XpLoan,
} from "@/data/arena-data";

export type ThemePresetId =
  | "midnight-arena"
  | "crimson-pro"
  | "royal-cobalt"
  | "warm-sand";

export interface CustomColors {
  accentPrimary: string;
  accentSecondary: string;
  accentGold: string;
  canvasBg: string;
}

interface ArenaContextValue {
  // Theme & Live Gradient Studio
  themePreset: ThemePresetId;
  setThemePreset: (id: ThemePresetId) => void;
  customColors: CustomColors | null;
  setCustomColors: (colors: CustomColors | null) => void;
  themeDrawerOpen: boolean;
  setThemeDrawerOpen: (open: boolean) => void;

  // Dynamic Settings (editable in Admin, live across entire app)
  settings: DynamicSettings;
  updateSettings: (patch: Partial<DynamicSettings>) => void;

  // Multi-Tenant Branches
  branches: Branch[];
  activeBranchId: string;
  setActiveBranchId: (id: string) => void;
  getEffectiveFees: (branchId?: string) => {
    monthlyFee: number;
    visitFee: number;
    walkInFee: number;
  };

  // Current User & Players
  currentUserId: string;
  currentUser: Player;
  players: Player[];
  registerPlayer: (input: {
    name: string;
    phone: string;
    email: string;
    icLast4: string;
    plan: "active" | "walkin";
  }) => void;
  toggleLeaderboardOptOut: () => void;

  // Tables & Live Session
  tables: VenueTable[];
  activeTableId: string | null;
  sessionSecondsRemaining: number;
  claimTable: (tableId: string) => void;
  checkoutSession: () => void;
  setTableStatus: (tableId: string, status: TableStatus) => void;

  // Gamification
  challenges: Challenge[];
  acceptedChallenge: Challenge | null;
  setAcceptedChallenge: (c: Challenge | null) => void;
  postChallenge: (input: {
    tableId: string;
    betTier: "friendly" | "standard" | "high";
    xpStake: number;
    note: string;
  }) => { ok: boolean; error?: string };
  acceptChallenge: (challengeId: string) => { ok: boolean; error?: string };

  // Champion Bidding & XP Loans
  bids: ChampionBid[];
  placeChampionBid: (amountXp: number, message: string) => { ok: boolean; error?: string };
  loans: XpLoan[];
  requestOrIssueLoan: (targetPlayerId: string, amountXp: number, note: string) => { ok: boolean; error?: string };
  buyXpBundle: (xp: number, priceRm: number, method: "DuitNow QR" | "Card (Stripe)") => void;

  // Admin & TV Display
  transactions: TransactionRecord[];
  recordTransaction: (
    tx: Omit<TransactionRecord, "id" | "timestamp">
  ) => void;
  issueOrWaiveFine: (playerId: string, action: "issue" | "waive" | "pay") => void;
  adjustPlayerXp: (playerId: string, delta: number) => void;
  toggleSuspendPlayer: (playerId: string) => void;

  tvMode: TvDisplayMode;
  setTvMode: (mode: TvDisplayMode) => void;
  tvAnnouncement: string;
  setTvAnnouncement: (msg: string) => void;
  tvAutoRotate: boolean;
  setTvAutoRotate: (v: boolean) => void;
}

const ArenaContext = createContext<ArenaContextValue | null>(null);

const PRESET_DEFAULTS: Record<ThemePresetId, CustomColors> = {
  "midnight-arena": {
    accentPrimary: "#10b981",
    accentSecondary: "#06b6d4",
    accentGold: "#f59e0b",
    canvasBg: "#060b16",
  },
  "crimson-pro": {
    accentPrimary: "#f43f5e",
    accentSecondary: "#fb923c",
    accentGold: "#facc15",
    canvasBg: "#0b070c",
  },
  "royal-cobalt": {
    accentPrimary: "#3b82f6",
    accentSecondary: "#22d3ee",
    accentGold: "#fbbf24",
    canvasBg: "#050a18",
  },
  "warm-sand": {
    accentPrimary: "#059669",
    accentSecondary: "#0284c7",
    accentGold: "#d97706",
    canvasBg: "#f5efe6",
  },
};

export function ArenaProvider({ children }: { children: React.ReactNode }) {
  const [themePreset, setThemePresetState] = useState<ThemePresetId>("midnight-arena");
  const [customColors, setCustomColors] = useState<CustomColors | null>(null);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);

  const [settings, setSettings] = useState<DynamicSettings>(DEFAULT_SETTINGS);
  const [branches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [activeBranchId, setActiveBranchId] = useState<string>("br-cheras");

  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [currentUserId, setCurrentUserId] = useState<string>("u001");
  const [tables, setTables] = useState<VenueTable[]>(INITIAL_TABLES);
  const [activeTableId, setActiveTableId] = useState<string | null>("t02");
  const [sessionSecondsRemaining, setSessionSecondsRemaining] = useState<number>(154 * 60);

  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  const [acceptedChallenge, setAcceptedChallenge] = useState<Challenge | null>(null);
  const [bids, setBids] = useState<ChampionBid[]>(INITIAL_BIDS);
  const [loans, setLoans] = useState<XpLoan[]>(INITIAL_LOANS);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);

  const [tvMode, setTvMode] = useState<TvDisplayMode>("leaderboard");
  const [tvAnnouncement, setTvAnnouncement] = useState<string>(
    "Friday Midnight Open: 500 XP High-Stakes Bracket starts at 9:00 PM in VIP Glass Room. Zero staff needed — scan & play!"
  );
  const [tvAutoRotate, setTvAutoRotate] = useState<boolean>(true);

  const currentUser =
    players.find((p) => p.id === currentUserId) ?? players[0];

  // Apply theme preset & custom CSS overrides cleanly to document root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", themePreset);

    if (customColors) {
      root.style.setProperty("--accent-primary", customColors.accentPrimary);
      root.style.setProperty("--accent-secondary", customColors.accentSecondary);
      root.style.setProperty("--accent-gold", customColors.accentGold);
      root.style.setProperty("--bg-canvas", customColors.canvasBg);
      root.style.setProperty(
        "--gradient-cta",
        `linear-gradient(135deg, ${customColors.accentPrimary} 0%, ${customColors.accentSecondary} 100%)`
      );
      root.style.setProperty(
        "--gradient-hero",
        `radial-gradient(ellipse 80% 60% at 20% 10%, ${customColors.accentPrimary}38, transparent 60%), radial-gradient(ellipse 70% 55% at 85% 20%, ${customColors.accentSecondary}30, transparent 60%), linear-gradient(160deg, ${customColors.canvasBg} 0%, #0d1629 55%, ${customColors.canvasBg} 100%)`
      );
    } else {
      root.style.removeProperty("--accent-primary");
      root.style.removeProperty("--accent-secondary");
      root.style.removeProperty("--accent-gold");
      root.style.removeProperty("--bg-canvas");
      root.style.removeProperty("--gradient-cta");
      root.style.removeProperty("--gradient-hero");
    }
  }, [themePreset, customColors]);

  // Live countdown ticker when user is checked into a table
  useEffect(() => {
    if (!activeTableId) return;
    const id = setInterval(() => {
      setSessionSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [activeTableId]);

  const setThemePreset = (id: ThemePresetId) => {
    setThemePresetState(id);
    setCustomColors(null);
  };

  const updateSettings = (patch: Partial<DynamicSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const getEffectiveFees = (branchId = activeBranchId) => {
    const br = branches.find((b) => b.id === branchId);
    return {
      monthlyFee: br?.monthlyFeeOverride ?? settings.membershipMonthlyFee,
      visitFee: settings.membershipVisitFee,
      walkInFee: br?.walkInFeeOverride ?? settings.walkInSessionFee,
    };
  };

  const recordTransaction = (tx: Omit<TransactionRecord, "id" | "timestamp">) => {
    const next: TransactionRecord = {
      ...tx,
      id: `TX-${9042 + transactions.length}`,
      timestamp: "Just now",
    };
    setTransactions((prev) => [next, ...prev]);
  };

  const registerPlayer = (input: {
    name: string;
    phone: string;
    email: string;
    icLast4: string;
    plan: "active" | "walkin";
  }) => {
    const id = `u${Date.now().toString().slice(-4)}`;
    const newPlayer: Player = {
      id,
      name: input.name,
      displayName: input.name.split(" ")[0] + " " + (input.name.split(" ")[1]?.[0] ?? "") + ".",
      email: input.email || "player@tsports.my",
      phone: input.phone,
      icLast4: input.icLast4 || "0000",
      avatar: "/assets/images/avatars/dp_user.png",
      xp: settings.xpStartingBalance,
      wins: 0,
      losses: 0,
      membership: input.plan,
      outstandingFine: 0,
      branchId: activeBranchId,
    };
    setPlayers((prev) => [...prev, newPlayer]);
    setCurrentUserId(id);
  };

  const toggleLeaderboardOptOut = () => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === currentUserId
          ? { ...p, leaderboardOptOut: !p.leaderboardOptOut }
          : p
      )
    );
  };

  const claimTable = (tableId: string) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === activeTableId && t.status === "occupied" && t.currentPlayerId === currentUserId) {
          return { ...t, status: "free", currentPlayerId: undefined, minutesElapsed: 0 };
        }
        if (t.id === tableId) {
          return {
            ...t,
            status: "occupied",
            currentPlayerId: currentUserId,
            minutesElapsed: 1,
          };
        }
        return t;
      })
    );
    setActiveTableId(tableId);
    setSessionSecondsRemaining(settings.walkInDurationMinutes * 60);
  };

  const checkoutSession = () => {
    if (!activeTableId) return;
    setTables((prev) =>
      prev.map((t) =>
        t.id === activeTableId
          ? { ...t, status: "free", currentPlayerId: undefined, minutesElapsed: 0 }
          : t
      )
    );
    setActiveTableId(null);
  };

  const setTableStatus = (tableId: string, status: TableStatus) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status,
              currentPlayerId: status === "occupied" ? t.currentPlayerId ?? "u006" : undefined,
            }
          : t
      )
    );
  };

  const postChallenge = (input: {
    tableId: string;
    betTier: "friendly" | "standard" | "high";
    xpStake: number;
    note: string;
  }) => {
    if (input.xpStake > currentUser.xp) {
      return { ok: false, error: `Insufficient XP (${currentUser.xp} XP available).` };
    }
    const created: Challenge = {
      id: `c${Date.now().toString().slice(-4)}`,
      challengerId: currentUserId,
      tableId: input.tableId,
      branchId: activeBranchId,
      betTier: input.betTier,
      xpStake: input.xpStake,
      note: input.note || "Open challenge — step up to the table!",
      status: "open",
      createdMinutesAgo: 0,
    };
    setChallenges((prev) => [created, ...prev]);
    return { ok: true };
  };

  const acceptChallenge = (challengeId: string) => {
    const ch = challenges.find((c) => c.id === challengeId);
    if (!ch) return { ok: false, error: "Challenge not found." };
    const challenger = players.find((p) => p.id === ch.challengerId);
    if (!challenger) return { ok: false, error: "Challenger unavailable." };

    if (currentUser.xp < ch.xpStake) {
      return { ok: false, error: `You need ${ch.xpStake} XP to accept this match.` };
    }
    if (challenger.xp < ch.xpStake) {
      return { ok: false, error: `${challenger.displayName} no longer has ${ch.xpStake} XP.` };
    }

    const updated: Challenge = {
      ...ch,
      opponentId: currentUserId,
      status: "accepted",
    };
    setChallenges((prev) => prev.map((c) => (c.id === challengeId ? updated : c)));
    setAcceptedChallenge(updated);
    return { ok: true };
  };

  const placeChampionBid = (amountXp: number, message: string) => {
    if (amountXp > currentUser.xp) {
      return { ok: false, error: `Bid exceeds your ${currentUser.xp} XP balance.` };
    }
    const topBid = bids[0]?.amountXp ?? 0;
    if (amountXp <= topBid) {
      return { ok: false, error: `Bid must exceed current top bid (${topBid} XP).` };
    }
    const next: ChampionBid = {
      id: `b${Date.now().toString().slice(-4)}`,
      playerId: currentUserId,
      amountXp,
      message: message || "Challenging for the branch crown!",
      timestamp: "Just now",
    };
    setBids((prev) => [next, ...prev]);
    return { ok: true };
  };

  const requestOrIssueLoan = (targetPlayerId: string, amountXp: number, note: string) => {
    if (amountXp <= 0 || amountXp > currentUser.xp) {
      return { ok: false, error: "Invalid XP loan amount." };
    }
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id === currentUserId) return { ...p, xp: p.xp - amountXp };
        if (p.id === targetPlayerId) return { ...p, xp: p.xp + amountXp };
        return p;
      })
    );
    setLoans((prev) => [
      {
        id: `ln${Date.now().toString().slice(-4)}`,
        lenderId: currentUserId,
        borrowerId: targetPlayerId,
        amountXp,
        status: "OUTSTANDING",
        note: note || "Friendly XP loan",
        createdAt: "Just now",
      },
      ...prev,
    ]);
    return { ok: true };
  };

  const buyXpBundle = (
    xp: number,
    priceRm: number,
    method: "DuitNow QR" | "Card (Stripe)"
  ) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === currentUserId ? { ...p, xp: p.xp + xp } : p))
    );
    recordTransaction({
      playerId: currentUserId,
      branchId: activeBranchId,
      type: "XP Pack",
      method,
      amountRm: priceRm,
      status: "PAID",
    });
  };

  const issueOrWaiveFine = (playerId: string, action: "issue" | "waive" | "pay") => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p;
        if (action === "issue") return { ...p, outstandingFine: settings.overstayFineAmount };
        return { ...p, outstandingFine: 0 };
      })
    );
    if (action === "pay") {
      recordTransaction({
        playerId,
        branchId: activeBranchId,
        type: "Overstay Fine",
        method: "DuitNow QR",
        amountRm: settings.overstayFineAmount,
        status: "PAID",
      });
    } else if (action === "waive") {
      recordTransaction({
        playerId,
        branchId: activeBranchId,
        type: "Overstay Fine",
        method: "DuitNow QR",
        amountRm: 0,
        status: "WAIVED",
      });
    }
  };

  const adjustPlayerXp = (playerId: string, delta: number) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, xp: Math.max(0, p.xp + delta) } : p
      )
    );
  };

  const toggleSuspendPlayer = (playerId: string) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, suspended: !p.suspended } : p))
    );
  };

  return (
    <ArenaContext.Provider
      value={{
        themePreset,
        setThemePreset,
        customColors: customColors ?? PRESET_DEFAULTS[themePreset],
        setCustomColors,
        themeDrawerOpen,
        setThemeDrawerOpen,
        settings,
        updateSettings,
        branches,
        activeBranchId,
        setActiveBranchId,
        getEffectiveFees,
        currentUserId,
        currentUser,
        players,
        registerPlayer,
        toggleLeaderboardOptOut,
        tables,
        activeTableId,
        sessionSecondsRemaining,
        claimTable,
        checkoutSession,
        setTableStatus,
        challenges,
        acceptedChallenge,
        setAcceptedChallenge,
        postChallenge,
        acceptChallenge,
        bids,
        placeChampionBid,
        loans,
        requestOrIssueLoan,
        buyXpBundle,
        transactions,
        recordTransaction,
        issueOrWaiveFine,
        adjustPlayerXp,
        toggleSuspendPlayer,
        tvMode,
        setTvMode,
        tvAnnouncement,
        setTvAnnouncement,
        tvAutoRotate,
        setTvAutoRotate,
      }}
    >
      {children}
    </ArenaContext.Provider>
  );
}

export function useArena() {
  const ctx = useContext(ArenaContext);
  if (!ctx) throw new Error("useArena must be used within ArenaProvider");
  return ctx;
}
