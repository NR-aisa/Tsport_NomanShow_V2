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
  INITIAL_NOTIFICATIONS,
  INITIAL_PLAYERS,
  INITIAL_TABLES,
  INITIAL_TRANSACTIONS,
  NotificationItem,
  Player,
  TableStatus,
  TransactionRecord,
  TvDisplayMode,
  VenueTable,
  XpLoan,
} from "@/data/arena-data";

export type ThemePresetId = "arefin-dark" | "arefin-light" | "slate-crimson";

export interface CustomColors {
  primaryBright: string;
  primaryDarker: string;
  canvasBg: string;
  cardBg: string;
}

interface ArenaContextValue {
  // Theme & Live Gradient Studio
  themePreset: ThemePresetId;
  setThemePreset: (id: ThemePresetId) => void;
  customColors: CustomColors | null;
  setCustomColors: (colors: CustomColors | null) => void;
  themeDrawerOpen: boolean;
  setThemeDrawerOpen: (open: boolean) => void;

  // Notifications Inbox Drawer (#18)
  notifications: NotificationItem[];
  unreadCount: number;
  inboxOpen: boolean;
  setInboxOpen: (open: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Dynamic Settings (zero hardcoded rates)
  settings: DynamicSettings;
  updateSettings: (patch: Partial<DynamicSettings>) => void;

  // Multi-Tenant Branches
  branches: Branch[];
  activeBranchId: string;
  setActiveBranchId: (id: string) => void;
  activeBranch: Branch;
  getEffectiveFees: (branchId?: string) => {
    monthlyFee: number;
    visitFee: number;
    walkInFee: number;
    vipAnnualFee: number;
  };

  // Player Auth / Session / Gate Pass
  currentUserId: string;
  currentUser: Player;
  players: Player[];
  selectedPlan: "membership" | "walkin" | "vip";
  setSelectedPlan: (plan: "membership" | "walkin" | "vip") => void;
  gateRoomCode: string;
  gateUnlocked: boolean;
  toggleGateUnlock: () => void;
  failedPaymentAttempts: number;
  paymentLocked: boolean;
  attemptPaymentFailure: () => void;
  resetPaymentLockout: () => void;
  registerPlayer: (input: {
    name: string;
    phone: string;
    email: string;
    icLast4: string;
    plan: "active" | "walkin";
  }) => void;
  loginAsDemoUser: (phoneOrEmail: string) => boolean;
  toggleLeaderboardOptOut: () => void;

  // Tables & Live Session
  tables: VenueTable[];
  activeTableId: string | null;
  sessionSecondsRemaining: number;
  claimTable: (tableId: string) => void;
  checkoutSession: () => void;
  setTableStatus: (tableId: string, status: TableStatus) => void;
  toggleTableLight: (tableId: string) => void;

  // Challenges & Zero-Sum Settlement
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
  completeMatch: (challengeId: string, winnerId: string) => void;
  toggleSeekingOpponent: () => void;

  // Champion Bidding & XP Loans
  bids: ChampionBid[];
  placeChampionBid: (amountXp: number, message: string) => { ok: boolean; error?: string };
  resolveChampionBid: (bidId: string, decision: "accepted" | "declined") => void;
  loans: XpLoan[];
  requestOrIssueLoan: (targetPlayerId: string, amountXp: number, note: string) => { ok: boolean; error?: string };
  repayLoan: (loanId: string) => { ok: boolean; error?: string };
  buyXpBundle: (xp: number, priceRm: number, method: "DuitNow QR" | "Card (Stripe)") => void;

  // Admin Operations
  transactions: TransactionRecord[];
  recordTransaction: (tx: Omit<TransactionRecord, "id" | "timestamp">) => void;
  refundTransaction: (txId: string) => { ok: boolean; error?: string };
  issueOrWaiveFine: (playerId: string, action: "issue" | "waive" | "pay") => void;
  adjustPlayerXp: (playerId: string, delta: number) => void;
  toggleSuspendPlayer: (playerId: string) => void;

  // TV Display & Announcements
  tvMode: TvDisplayMode;
  setTvMode: (mode: TvDisplayMode) => void;
  tvAnnouncement: string;
  setTvAnnouncement: (msg: string) => void;
  pushAnnouncement: (msg: string) => void;
  tvAutoRotate: boolean;
  setTvAutoRotate: (v: boolean) => void;
}

const ArenaContext = createContext<ArenaContextValue | null>(null);

const PRESET_DEFAULTS: Record<ThemePresetId, CustomColors> = {
  "arefin-dark": {
    primaryBright: "#14bb3e",
    primaryDarker: "#079a14",
    canvasBg: "#0c0f14",
    cardBg: "#131926",
  },
  "arefin-light": {
    primaryBright: "#14bb3e",
    primaryDarker: "#079a14",
    canvasBg: "#f5f9f6",
    cardBg: "#ffffff",
  },
  "slate-crimson": {
    primaryBright: "#ed3b5f",
    primaryDarker: "#d4163c",
    canvasBg: "#0e1118",
    cardBg: "#171c29",
  },
};

function hexToHslTuple(hex: string): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "133 80% 41%";
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export function ArenaProvider({ children }: { children: React.ReactNode }) {
  const [themePreset, setThemePresetState] = useState<ThemePresetId>("arefin-dark");
  const [customColors, setCustomColors] = useState<CustomColors | null>(null);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [inboxOpen, setInboxOpen] = useState(false);

  const [settings, setSettings] = useState<DynamicSettings>(DEFAULT_SETTINGS);
  const [branches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [activeBranchId, setActiveBranchId] = useState<string>("br-pj");

  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [currentUserId, setCurrentUserId] = useState<string>("u001");
  const [selectedPlan, setSelectedPlan] = useState<"membership" | "walkin" | "vip">("membership");
  const [gateRoomCode] = useState<string>("KX8VQS");
  const [gateUnlocked, setGateUnlocked] = useState<boolean>(false);
  const [failedPaymentAttempts, setFailedPaymentAttempts] = useState<number>(0);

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

  const currentUser = players.find((p) => p.id === currentUserId) ?? players[0];
  const activeBranch = branches.find((b) => b.id === activeBranchId) ?? branches[0];
  const unreadCount = notifications.filter((n) => !n.read).length;
  const paymentLocked = failedPaymentAttempts >= settings.failedPaymentMaxAttempts;

  // Apply Dr. Arefin HSL tokens or live custom overrides cleanly
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", themePreset);

    if (customColors) {
      root.style.setProperty("--primary-bright", hexToHslTuple(customColors.primaryBright));
      root.style.setProperty("--primary-darker", hexToHslTuple(customColors.primaryDarker));
      root.style.setProperty("--background", hexToHslTuple(customColors.canvasBg));
      root.style.setProperty("--card-bg", hexToHslTuple(customColors.cardBg));
    } else {
      root.style.removeProperty("--primary-bright");
      root.style.removeProperty("--primary-darker");
      root.style.removeProperty("--background");
      root.style.removeProperty("--card-bg");
    }
  }, [themePreset, customColors]);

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

  const pushNotification = (n: Omit<NotificationItem, "id" | "read" | "timestamp">) => {
    setNotifications((prev) => [
      { ...n, id: `n${Date.now().toString().slice(-4)}`, read: false, timestamp: "Just now" },
      ...prev,
    ]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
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
      vipAnnualFee: settings.vipAnnualFee,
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

  const refundTransaction = (txId: string) => {
    const tx = transactions.find((t) => t.id === txId);
    if (!tx) return { ok: false, error: "Transaction not found." };
    if (tx.type === "Check-In" || tx.type === "Overstay Fine") {
      return { ok: false, error: `${tx.type} payments are non-refundable.` };
    }
    if (tx.type === "Walk-In" && tx.sessionStarted) {
      return { ok: false, error: "Walk-in refund allowed only before session start." };
    }
    setTransactions((prev) =>
      prev.map((t) => (t.id === txId ? { ...t, status: "REFUNDED" } : t))
    );
    return { ok: true };
  };

  const attemptPaymentFailure = () => {
    setFailedPaymentAttempts((prev) => prev + 1);
  };

  const resetPaymentLockout = () => {
    setFailedPaymentAttempts(0);
  };

  const toggleGateUnlock = () => {
    setGateUnlocked((prev) => !prev);
  };

  const registerPlayer = (input: {
    name: string;
    phone: string;
    email: string;
    icLast4: string;
    plan: "active" | "walkin";
  }) => {
    const id = `u${Date.now().toString().slice(-4)}`;
    const parts = input.name.trim().split(/\s+/);
    const displayName = parts[0] + (parts[1] ? ` ${parts[1][0]}.` : "");
    const newPlayer: Player = {
      id,
      name: input.name,
      displayName,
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

  const loginAsDemoUser = (phoneOrEmail: string) => {
    const q = phoneOrEmail.trim().toLowerCase();
    const match = players.find(
      (p) => p.email.toLowerCase() === q || p.phone.replace(/\s+/g, "").includes(q.replace(/\s+/g, ""))
    );
    if (match) {
      setCurrentUserId(match.id);
      return true;
    }
    setCurrentUserId("u001");
    return true;
  };

  const toggleLeaderboardOptOut = () => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === currentUserId ? { ...p, leaderboardOptOut: !p.leaderboardOptOut } : p
      )
    );
  };

  const toggleSeekingOpponent = () => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === currentUserId ? { ...p, seekingOpponent: !p.seekingOpponent } : p
      )
    );
  };

  const claimTable = (tableId: string) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === activeTableId && t.status === "occupied" && t.currentPlayerId === currentUserId) {
          return { ...t, status: "free", lightOn: false, currentPlayerId: undefined, minutesElapsed: 0 };
        }
        if (t.id === tableId) {
          return { ...t, status: "occupied", lightOn: true, currentPlayerId: currentUserId, minutesElapsed: 1 };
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
          ? { ...t, status: "free", lightOn: false, currentPlayerId: undefined, minutesElapsed: 0 }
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
              lightOn: status === "occupied" || status === "reserved",
              currentPlayerId: status === "occupied" ? t.currentPlayerId ?? "u006" : undefined,
            }
          : t
      )
    );
  };

  const toggleTableLight = (tableId: string) => {
    setTables((prev) =>
      prev.map((t) => (t.id === tableId ? { ...t, lightOn: !t.lightOn } : t))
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
    pushNotification({
      title: `Challenge Posted (${input.xpStake} XP)`,
      body: `Your challenge on ${input.tableId.toUpperCase()} is now live on the Arena Board.`,
      kind: "challenge",
      href: "/challenges",
    });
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

    const updated: Challenge = { ...ch, opponentId: currentUserId, status: "accepted" };
    setChallenges((prev) => prev.map((c) => (c.id === challengeId ? updated : c)));
    setAcceptedChallenge(updated);
    pushNotification({
      title: "Match Confirmed — Head to Court!",
      body: `${challenger.displayName} vs ${currentUser.displayName} (${ch.xpStake} XP) synced to 55" TV.`,
      kind: "challenge",
      href: "/challenges/accepted",
    });
    return { ok: true };
  };

  const completeMatch = (challengeId: string, winnerId: string) => {
    const ch = challenges.find((c) => c.id === challengeId);
    if (!ch || ch.status === "completed") return;
    const loserId = winnerId === ch.challengerId ? ch.opponentId ?? currentUserId : ch.challengerId;

    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id === winnerId) {
          return { ...p, xp: p.xp + ch.xpStake, wins: p.wins + 1 };
        }
        if (p.id === loserId) {
          return { ...p, xp: Math.max(0, p.xp - ch.xpStake), losses: p.losses + 1 };
        }
        return p;
      })
    );
    setChallenges((prev) =>
      prev.map((c) => (c.id === challengeId ? { ...c, status: "completed", winnerId } : c))
    );
    setAcceptedChallenge((prev) =>
      prev?.id === challengeId ? { ...prev, status: "completed", winnerId } : prev
    );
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
      status: "pending",
      timestamp: "Just now",
    };
    setBids((prev) => [next, ...prev]);
    return { ok: true };
  };

  const resolveChampionBid = (bidId: string, decision: "accepted" | "declined") => {
    setBids((prev) =>
      prev.map((b) => (b.id === bidId ? { ...b, status: decision } : b))
    );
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
        note: note || "Social XP loan (not legally enforced)",
        createdAt: "Just now",
      },
      ...prev,
    ]);
    return { ok: true };
  };

  const repayLoan = (loanId: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan || loan.status === "REPAID") return { ok: false, error: "Loan already repaid." };
    const borrower = players.find((p) => p.id === loan.borrowerId);
    if (!borrower || borrower.xp < loan.amountXp) {
      return { ok: false, error: `Borrower needs ${loan.amountXp} XP to repay.` };
    }
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id === loan.borrowerId) return { ...p, xp: p.xp - loan.amountXp };
        if (p.id === loan.lenderId) return { ...p, xp: p.xp + loan.amountXp };
        return p;
      })
    );
    setLoans((prev) =>
      prev.map((l) => (l.id === loanId ? { ...l, status: "REPAID" } : l))
    );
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
      sessionStarted: true,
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
    if (action === "issue") {
      pushNotification({
        title: `Overstay Fine Issued (RM ${settings.overstayFineAmount.toFixed(0)})`,
        body: "Clear outstanding overstay fine before starting a new booking.",
        kind: "fine",
        href: "/profile",
      });
    } else if (action === "pay") {
      recordTransaction({
        playerId,
        branchId: activeBranchId,
        type: "Overstay Fine",
        method: "DuitNow QR",
        amountRm: settings.overstayFineAmount,
        status: "PAID",
        sessionStarted: true,
      });
    } else if (action === "waive") {
      recordTransaction({
        playerId,
        branchId: activeBranchId,
        type: "Overstay Fine",
        method: "DuitNow QR",
        amountRm: 0,
        status: "WAIVED",
        sessionStarted: true,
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

  const pushAnnouncement = (msg: string) => {
    setTvAnnouncement(msg);
    setTvMode("announcement");
    pushNotification({
      title: "Venue Broadcast",
      body: msg,
      kind: "offer",
      href: "/tv",
    });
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
        notifications,
        unreadCount,
        inboxOpen,
        setInboxOpen,
        markNotificationRead,
        markAllNotificationsRead,
        settings,
        updateSettings,
        branches,
        activeBranchId,
        setActiveBranchId,
        activeBranch,
        getEffectiveFees,
        currentUserId,
        currentUser,
        players,
        selectedPlan,
        setSelectedPlan,
        gateRoomCode,
        gateUnlocked,
        toggleGateUnlock,
        failedPaymentAttempts,
        paymentLocked,
        attemptPaymentFailure,
        resetPaymentLockout,
        registerPlayer,
        loginAsDemoUser,
        toggleLeaderboardOptOut,
        tables,
        activeTableId,
        sessionSecondsRemaining,
        claimTable,
        checkoutSession,
        setTableStatus,
        toggleTableLight,
        challenges,
        acceptedChallenge,
        setAcceptedChallenge,
        postChallenge,
        acceptChallenge,
        completeMatch,
        toggleSeekingOpponent,
        bids,
        placeChampionBid,
        resolveChampionBid,
        loans,
        requestOrIssueLoan,
        repayLoan,
        buyXpBundle,
        transactions,
        recordTransaction,
        refundTransaction,
        issueOrWaiveFine,
        adjustPlayerXp,
        toggleSuspendPlayer,
        tvMode,
        setTvMode,
        tvAnnouncement,
        setTvAnnouncement,
        pushAnnouncement,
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
