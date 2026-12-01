export type MembershipStatus = "active" | "walkin" | "expired";
export type TableStatus = "free" | "occupied" | "reserved" | "maintenance";
export type BetTier = "friendly" | "standard" | "high" | "custom";
export type TvDisplayMode = "leaderboard" | "challenge" | "bidding" | "tables" | "announcement";

export interface DynamicSettings {
  membershipMonthlyFee: number;       // RM 90.00 (~90 sen/day)
  membershipVisitFee: number;         // RM 0.90 per check-in
  walkInSessionFee: number;           // RM 17.00 / 3 hours
  vipAnnualFee: number;               // RM 850.00 / year
  walkInDurationMinutes: number;      // 180 min
  overstayFineAmount: number;         // RM 200.00
  xpPurchaseRatePerRm: number;        // 100 XP per RM 1
  xpStartingBalance: number;          // 1500 XP
  betTierStandardXp: number;          // 200 XP
  betTierHighXp: number;              // 500 XP
  failedPaymentMaxAttempts: number;   // 3 attempts -> 15-min lockout
  failedPaymentLockoutMinutes: number;// 15 min
  screenRotationSeconds: number;      // 30s
  branchOpenTime: string;
  branchCloseTime: string;
}

export interface Branch {
  id: string;
  companyName: string;
  name: string;
  address: string;
  city: string;
  code: string;
  groups: string[];
  monthlyFeeOverride?: number;
  walkInFeeOverride?: number;
  telemetry: {
    tempC: number;
    humidityPct: number;
    lightingLux: number;
    aiCamerasOnline: string;
    turnstileSpeed: string;
  };
}

export interface Player {
  id: string;
  name: string;
  displayName: string;
  email: string;
  phone: string;
  icLast4: string;
  avatar: string;
  xp: number;
  wins: number;
  losses: number;
  membership: MembershipStatus;
  outstandingFine: number;
  isChampion?: boolean;
  leaderboardOptOut?: boolean;
  suspended?: boolean;
  seekingOpponent?: boolean;
  branchId: string;
}

export interface VenueTable {
  id: string;
  name: string;
  branchId: string;
  group: string;
  sport: "Table Tennis" | "Snooker" | "9-Ball Pool";
  status: TableStatus;
  lightOn: boolean;
  currentPlayerId?: string;
  minutesElapsed?: number;
  sessionLimitMinutes: number;
}

export interface Challenge {
  id: string;
  challengerId: string;
  opponentId?: string;
  winnerId?: string;
  tableId: string;
  branchId: string;
  betTier: BetTier;
  xpStake: number;
  note: string;
  status: "open" | "accepted" | "completed";
  createdMinutesAgo: number;
}

export interface ChampionBid {
  id: string;
  playerId: string;
  amountXp: number;
  message: string;
  status: "pending" | "accepted" | "declined";
  timestamp: string;
}

export interface XpLoan {
  id: string;
  lenderId: string;
  borrowerId: string;
  amountXp: number;
  status: "OUTSTANDING" | "REPAID";
  note: string;
  createdAt: string;
}

export interface TransactionRecord {
  id: string;
  playerId: string;
  branchId: string;
  type: "Membership" | "Check-In" | "Walk-In" | "VIP Annual" | "XP Pack" | "Overstay Fine";
  method: "DuitNow QR" | "Card (Stripe)" | "Wise";
  amountRm: number;
  status: "PAID" | "REFUNDED" | "WAIVED";
  sessionStarted?: boolean;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  kind: "challenge" | "bid" | "fine" | "offer" | "system";
  href: string;
  read: boolean;
  timestamp: string;
}

export const DEFAULT_SETTINGS: DynamicSettings = {
  membershipMonthlyFee: 90.0,
  membershipVisitFee: 0.9,
  walkInSessionFee: 17.0,
  vipAnnualFee: 850.0,
  walkInDurationMinutes: 180,
  overstayFineAmount: 200.0,
  xpPurchaseRatePerRm: 100,
  xpStartingBalance: 1500,
  betTierStandardXp: 200,
  betTierHighXp: 500,
  failedPaymentMaxAttempts: 3,
  failedPaymentLockoutMinutes: 15,
  screenRotationSeconds: 30,
  branchOpenTime: "00:00",
  branchCloseTime: "24:00",
};

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: "br-pj",
    companyName: "T Sports Sdn. Bhd.",
    name: "3 Damansara Flagship (PJ)",
    address: "Level 2, 3 Damansara Mall, Petaling Jaya, Selangor",
    city: "Petaling Jaya",
    code: "TS-PJ-3D",
    groups: ["VIP Glass Room", "Main Arena", "Pro Training Zone"],
    telemetry: {
      tempC: 22.4,
      humidityPct: 52,
      lightingLux: 500,
      aiCamerasOnline: "10/10 Online",
      turnstileSpeed: "0.3s QR Sync",
    },
  },
  {
    id: "br-cheras",
    companyName: "T Sports Sdn. Bhd.",
    name: "T Sports Cheras HQ",
    address: "Lot G-14, Cheras Sentral, Kuala Lumpur",
    city: "Kuala Lumpur",
    code: "TS-CHR-01",
    groups: ["Main Arena", "VIP Glass Room", "Pro Training Zone"],
    telemetry: {
      tempC: 22.8,
      humidityPct: 50,
      lightingLux: 480,
      aiCamerasOnline: "8/8 Online",
      turnstileSpeed: "0.3s QR Sync",
    },
  },
  {
    id: "br-bangsar",
    companyName: "T Sports Sdn. Bhd.",
    name: "T Sports Bangsar South",
    address: "Level 3, Nexus Bangsar South, Kuala Lumpur",
    city: "Kuala Lumpur",
    code: "TS-BGS-03",
    groups: ["Rooftop Deck", "VIP Pods"],
    monthlyFeeOverride: 95.0,
    telemetry: {
      tempC: 22.1,
      humidityPct: 49,
      lightingLux: 500,
      aiCamerasOnline: "6/6 Online",
      turnstileSpeed: "0.3s QR Sync",
    },
  },
];

export const INITIAL_PLAYERS: Player[] = [
  {
    id: "u002",
    name: "Amir Hassan",
    displayName: "Amir 'Apex' H.",
    email: "amir@tsports.my",
    phone: "+60 12-881 4402",
    icLast4: "5512",
    avatar: "/assets/images/avatars/dp_amir.png",
    xp: 2340,
    wins: 56,
    losses: 8,
    membership: "active",
    outstandingFine: 0,
    isChampion: true,
    branchId: "br-pj",
  },
  {
    id: "u003",
    name: "Priya Nair",
    displayName: "Priya N.",
    email: "priya@tsports.my",
    phone: "+60 16-229 1903",
    icLast4: "8841",
    avatar: "/assets/images/avatars/dp_priya.png",
    xp: 1890,
    wins: 41,
    losses: 14,
    membership: "active",
    outstandingFine: 0,
    seekingOpponent: true,
    branchId: "br-pj",
  },
  {
    id: "u004",
    name: "Lee Wei Ming",
    displayName: "Wei Ming",
    email: "weiming@tsports.my",
    phone: "+60 17-340 7721",
    icLast4: "3390",
    avatar: "/assets/images/avatars/dp_lee.png",
    xp: 1650,
    wins: 35,
    losses: 18,
    membership: "walkin",
    outstandingFine: 0,
    branchId: "br-pj",
  },
  {
    id: "u005",
    name: "Farah Zainudin",
    displayName: "Farah Z.",
    email: "farah@tsports.my",
    phone: "+60 19-412 8830",
    icLast4: "7120",
    avatar: "/assets/images/avatars/dp_nurul.png",
    xp: 1540,
    wins: 29,
    losses: 15,
    membership: "active",
    outstandingFine: 0,
    seekingOpponent: true,
    branchId: "br-pj",
  },
  {
    id: "u006",
    name: "Rajan Kumar",
    displayName: "Rajan K.",
    email: "rajan@tsports.my",
    phone: "+60 11-903 2219",
    icLast4: "4408",
    avatar: "/assets/images/avatars/dp_rajan.png",
    xp: 1500,
    wins: 25,
    losses: 20,
    membership: "active",
    outstandingFine: 0,
    branchId: "br-pj",
  },
  {
    id: "u007",
    name: "Siti Rahimah",
    displayName: "Siti R.",
    email: "siti@tsports.my",
    phone: "+60 13-552 6011",
    icLast4: "9032",
    avatar: "/assets/images/avatars/dp_siti.png",
    xp: 1480,
    wins: 22,
    losses: 17,
    membership: "expired",
    outstandingFine: 200,
    branchId: "br-bangsar",
  },
  {
    id: "u001",
    name: "Noman Rashid",
    displayName: "Noman R.",
    email: "noman@tsports.my",
    phone: "+60 12-345 6789",
    icLast4: "6124",
    avatar: "/assets/images/avatars/dp_user.png",
    xp: 1500,
    wins: 23,
    losses: 11,
    membership: "active",
    outstandingFine: 0,
    branchId: "br-pj",
  },
  {
    id: "u008",
    name: "Mei Lin Tan",
    displayName: "Mei Lin",
    email: "meilin@tsports.my",
    phone: "+60 14-778 9012",
    icLast4: "2091",
    avatar: "/assets/images/avatars/dp_mei.png",
    xp: 1390,
    wins: 18,
    losses: 13,
    membership: "active",
    outstandingFine: 0,
    seekingOpponent: true,
    branchId: "br-pj",
  },
  {
    id: "u009",
    name: "Daniel Chong",
    displayName: "Dan C.",
    email: "daniel@tsports.my",
    phone: "+60 18-610 3314",
    icLast4: "1183",
    avatar: "/assets/images/avatars/dp_daniel.png",
    xp: 1340,
    wins: 16,
    losses: 14,
    membership: "walkin",
    outstandingFine: 0,
    branchId: "br-pj",
  },
  {
    id: "u010",
    name: "Jason Lim",
    displayName: "Jason L.",
    email: "jason@tsports.my",
    phone: "+60 12-990 1128",
    icLast4: "6731",
    avatar: "/assets/images/avatars/dp_jason.png",
    xp: 1290,
    wins: 14,
    losses: 16,
    membership: "active",
    outstandingFine: 0,
    branchId: "br-cheras",
  },
  {
    id: "u011",
    name: "Sara Al-Mansoor",
    displayName: "Sara M.",
    email: "sara@tsports.my",
    phone: "+60 16-771 4520",
    icLast4: "8819",
    avatar: "/assets/images/avatars/dp_sara.png",
    xp: 1250,
    wins: 12,
    losses: 10,
    membership: "active",
    outstandingFine: 0,
    branchId: "br-pj",
  },
];

export const INITIAL_TABLES: VenueTable[] = [
  { id: "t01", name: "Table 01", branchId: "br-pj", group: "VIP Glass Room", sport: "Table Tennis", status: "occupied", lightOn: true, currentPlayerId: "u002", minutesElapsed: 80, sessionLimitMinutes: 180 },
  { id: "t02", name: "Table 02", branchId: "br-pj", group: "VIP Glass Room", sport: "Table Tennis", status: "free", lightOn: false, sessionLimitMinutes: 180 },
  { id: "t03", name: "Table 03", branchId: "br-pj", group: "Main Arena", sport: "Table Tennis", status: "free", lightOn: false, sessionLimitMinutes: 180 },
  { id: "t04", name: "Table 04", branchId: "br-pj", group: "Main Arena", sport: "Table Tennis", status: "occupied", lightOn: true, currentPlayerId: "u003", minutesElapsed: 45, sessionLimitMinutes: 180 },
  { id: "t05", name: "Table 05", branchId: "br-pj", group: "Main Arena", sport: "Table Tennis", status: "reserved", lightOn: true, sessionLimitMinutes: 180 },
  { id: "t06", name: "Table 06", branchId: "br-pj", group: "Main Arena", sport: "Table Tennis", status: "free", lightOn: false, sessionLimitMinutes: 180 },
  { id: "t07", name: "Table 07", branchId: "br-pj", group: "Pro Training Zone", sport: "Table Tennis", status: "occupied", lightOn: true, currentPlayerId: "u004", minutesElapsed: 155, sessionLimitMinutes: 180 },
  { id: "t08", name: "Table 08", branchId: "br-pj", group: "Pro Training Zone", sport: "Table Tennis", status: "free", lightOn: false, sessionLimitMinutes: 180 },
  { id: "t09", name: "Table 09", branchId: "br-pj", group: "Pro Training Zone", sport: "Table Tennis", status: "free", lightOn: false, sessionLimitMinutes: 180 },
  { id: "t10", name: "Table 10", branchId: "br-pj", group: "VIP Glass Room", sport: "Table Tennis", status: "occupied", lightOn: true, currentPlayerId: "u005", minutesElapsed: 22, sessionLimitMinutes: 180 },
  { id: "t11", name: "Table CHR-01", branchId: "br-cheras", group: "Main Arena", sport: "Snooker", status: "free", lightOn: false, sessionLimitMinutes: 180 },
  { id: "t12", name: "Table BGS-01", branchId: "br-bangsar", group: "Rooftop Deck", sport: "9-Ball Pool", status: "occupied", lightOn: true, currentPlayerId: "u010", minutesElapsed: 60, sessionLimitMinutes: 180 },
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: "c001",
    challengerId: "u002",
    tableId: "t01",
    branchId: "br-pj",
    betTier: "high",
    xpStake: 500,
    note: "Best of 5 sets — VIP Glass Room. Pro spin players welcome.",
    status: "open",
    createdMinutesAgo: 4,
  },
  {
    id: "c002",
    challengerId: "u004",
    tableId: "t07",
    branchId: "br-pj",
    betTier: "standard",
    xpStake: 200,
    note: "Quick 200 XP ladder match before my 3-hour window closes.",
    status: "open",
    createdMinutesAgo: 11,
  },
  {
    id: "c003",
    challengerId: "u006",
    tableId: "t03",
    branchId: "br-pj",
    betTier: "friendly",
    xpStake: 0,
    note: "Warm-up friendly rally, zero XP risk.",
    status: "open",
    createdMinutesAgo: 18,
  },
];

export const INITIAL_BIDS: ChampionBid[] = [
  { id: "b01", playerId: "u003", amountXp: 650, message: "Ready to challenge Amir for the 3 Damansara Crown tonight.", status: "pending", timestamp: "14:22" },
  { id: "b02", playerId: "u004", amountXp: 450, message: "Putting 450 XP on the table for the 9 PM showcase.", status: "pending", timestamp: "13:50" },
];

export const INITIAL_LOANS: XpLoan[] = [
  {
    id: "ln01",
    lenderId: "u002",
    borrowerId: "u001",
    amountXp: 200,
    status: "OUTSTANDING",
    note: "For tonight's Standard ladder entry — social loan, repay after win.",
    createdAt: "Today, 12:40",
  },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  { id: "TX-9041", playerId: "u001", branchId: "br-pj", type: "Check-In", method: "DuitNow QR", amountRm: 0.9, status: "PAID", sessionStarted: true, timestamp: "Today, 14:15" },
  { id: "TX-9040", playerId: "u004", branchId: "br-pj", type: "Walk-In", method: "DuitNow QR", amountRm: 17.0, status: "PAID", sessionStarted: true, timestamp: "Today, 12:10" },
  { id: "TX-9039", playerId: "u003", branchId: "br-pj", type: "XP Pack", method: "Card (Stripe)", amountRm: 10.0, status: "PAID", sessionStarted: true, timestamp: "Today, 11:32" },
  { id: "TX-9038", playerId: "u007", branchId: "br-bangsar", type: "Overstay Fine", method: "DuitNow QR", amountRm: 200.0, status: "PAID", sessionStarted: true, timestamp: "Yesterday, 23:45" },
  { id: "TX-9037", playerId: "u005", branchId: "br-pj", type: "Membership", method: "Card (Stripe)", amountRm: 90.0, status: "PAID", sessionStarted: true, timestamp: "Yesterday, 19:08" },
  { id: "TX-9036", playerId: "u009", branchId: "br-pj", type: "Walk-In", method: "Wise", amountRm: 17.0, status: "PAID", sessionStarted: false, timestamp: "Yesterday, 17:20" },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n01",
    title: "High-Stakes Challenge Open (500 XP)",
    body: "Amir 'Apex' H. posted a 500 XP match on Table 01 (VIP Glass Room).",
    kind: "challenge",
    href: "/challenges",
    read: false,
    timestamp: "4m ago",
  },
  {
    id: "n02",
    title: "Champion Auction Heat",
    body: "Priya N. bid 650 XP for tonight's 55\" TV Champion Match.",
    kind: "bid",
    href: "/bidding",
    read: false,
    timestamp: "18m ago",
  },
  {
    id: "n03",
    title: "Happy Hour Active (50 sen/hr)",
    body: "Members get 50% off additional gear & happy-hour perks until 17:00.",
    kind: "offer",
    href: "/plan",
    read: true,
    timestamp: "1h ago",
  },
];

export const XP_BUNDLES = [
  { id: "xp-500", label: "Starter Boost", xp: 500, priceRm: 5, bonus: "+0%" },
  { id: "xp-1200", label: "Club Challenger", xp: 1200, priceRm: 10, bonus: "+20%" },
  { id: "xp-3000", label: "Champion Vault", xp: 3000, priceRm: 22, bonus: "+36%" },
];
