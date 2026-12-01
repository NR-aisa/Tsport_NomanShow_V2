# T Sports V2 — Comprehensive Plan Gap Audit

> **Audit Scope:** Re-examined all three source pools—(1) V1 `NR-aisa/Tsport_NomanShow` codebase & `tsports/` specs, (2) **Dr. Arefin Project** (`C:\Users\naimu\Desktop\DrArefinProject`) CSS/components/reviewer specs, and (3) current `noManshow-V2` scaffold—to catch everything left behind before page execution begins.

---

## Summary of Gaps Found & How V2 Closes Each One

### Gap 1 — Design Tokens & Color Grading Mismatch in Current `globals.css` & `layout.tsx`
- **Finding:** Current `src/app/globals.css` still uses `#10b981` + `#06b6d4` cyan gradients and `#060b16`/`#0d1526`/`#141f38`, and `src/app/layout.tsx` loads `Plus Jakarta Sans` + `Space Grotesk`.
- **Dr. Arefin Spec Evidence (`src/index.css`, `01-design-system.md`, `reviewer/01-brand-design.md`):**
  - **Two-Greens-Only Rule:** `--primary-bright` (`hsl(133 80% 41%)` / `#14bb3e` resting) and `--primary-darker` (`hsl(128 91% 32%)` / `#079a14` hover) — no scatter of cyan/teal accents on cards.
  - **Cool Slate Elevation Ladder:** `--background` (`220 20% 6%`) → `--surface-section` (`220 15% 9%`) → `--card` (`220 18% 14%`) → `--card-bg-hover` (`222 26% 16%`), plus alternating **`.arefin-mint-band`** (`#E2F8E7`) high-contrast light bands.
  - **Typography:** `Ubuntu` (700) headings + `Poppins` (400/500/600) body with Dr. Arefin's fluid `clamp()` ramp (`--fs-display` through `--fs-micro`), plus `0-blur` keyword hover shadow (`1px 0.7px 0`).
  - **Atto Canonical Card Hover:** `5px solid transparent` left border at rest → `5px solid #14bb3e` + `0 10px 25px rgba(0,0,0,0.25)` + `#079a14` title shift on hover (**zero `translateY/X`**).
- **Resolution:** Refactor `globals.css` and `layout.tsx` to load Dr. Arefin's exact HSL elevation ladder, `Ubuntu` + `Poppins`, Atto card hover utility, and `.mint-band` contrast rules while keeping the **Live Color Studio** functional.

### Gap 2 — Global Shell Parity & Route Link Mismatch (`Navbar.tsx` vs `04_EXISTING_PAGE_MAP.md`)
- **Finding:** Current `src/components/Navbar.tsx` links to `/arena` (which is NOT in the 20-page map!) and lacks a shared `<GlobalCTABand />`, 4-column `<SiteFooter />`, mobile drawer parity, skip-to-content link, and Dr. Arefin's **Dual-State CTA Capsule**.
- **Spec Evidence (`reviewer/08-global-shell-parity.md`, `components/cta-button.md`, `reviewer/02-ui-ux.md`):**
  - Every public/player page (except `/tv` kiosk and `/admin` console) must share identical `<SiteHeader />`, `<GlobalCTABand />`, `<SiteFooter />`, and `<main id="main">`.
  - Desktop nav appears at `lg` (`1024px`) with mobile hamburger sheet below.
  - Dual-State CTA Pill renders `Walk-In RM 17` · `Or` · `Enter Arena` cleanly without wrapping `"Or"` even at `375px`.
- **Resolution:** Replace `/arena` link with valid 20-page routes (`/`, `/tables`, `/challenges`, `/leaderboard`, `/dashboard`, `/tv`, `/admin`) and extract shared `SiteHeader`, `DualCtaPill`, `GlobalCTABand`, and `SiteFooter` components.

### Gap 3 — Missing V1 Landing Sections (`arena_landing_screen.dart`)
- **Finding:** Comparing against `lib/features/landing/screens/arena_landing_screen.dart` and `how_it_works_stacking_deck.dart`, our earlier `/` outline missed:
  - **Live Energy & Stats Ticker** directly under the Hero (`24/7`, `10 Courts`, `0.3s Turnstile`, `RM0.90/day`, `500 Lux`).
  - **"Are You Feeling The Energy?" Vibe & Culture Bento Grid** showcasing `arena_live_rally.jpg`, `arena_match_intensity.jpg`, and `arena_table_equipment.jpg`.
  - **Night Access ("Mall Closed? No Problem!")** explaining 24/7 after-hours access at 3 Damansara Mall.
  - **Explicit Hero Video Treatment:** Preserving `arena_highlight.mp4` inside Dr. Arefin's `60:40` asymmetric Hero Stage with localized radial spotlighting (`radial-gradient(58% 65% at 82% 45%, ...)`).
- **Resolution:** Include all of those V1 sections cleanly inside `/` using Dr. Arefin's alternating dark-slate / light-mint rhythm and Sticky-Stack deck (`how_it_works_stacking_deck`).

### Gap 4 — Screen Inventory Reconciliation (Notifications `#18` & Admin Sub-Modules `#19–#27`)
- **Finding:** `04_screen_specs/screen_inventory.md` lists **31 items** including `Notifications / Inbox (#18)` and 9 Admin sub-views (`#19–#27`), while `AppNavigator.screens` consolidated them into **20 screens**.
- **Resolution (Zero Extra Pages Added):**
  - Keep **exactly 20 routes** matching `04_EXISTING_PAGE_MAP.md`.
  - Include **Notifications / Inbox (`#18`)** as a slide-over **Inbox Drawer** accessible from the Header bell icon & `/dashboard` (challenge alerts, bid updates, fine notices, unread badge).
  - Include all 9 Admin capabilities (`Dashboard`, `Reports + CSV`, `Transactions`, `Users & Fines`, `Display Manager`, `Offer Composer`, `Champion Event Creator`, `Branch/Group/Table Manager`, `Dynamic Settings`) as clean workspace tabs inside `/admin` (`#16`).

### Gap 5 — Missing Business-Rule Logic in `src/lib/arena-context.tsx`
- **Finding:** Auditing against `business_spec.md` §4–§7 & `screen_inventory.md`:
  - Missing **Zero-Sum Match Result Settlement** (`completeMatch`: winner `+stake`, loser `-stake`, win/loss counts & leaderboard update).
  - Missing **XP Loan Repayment** (`repayLoan`) + mandatory non-legal-enforcement warning.
  - Missing **Failed Payment Lockout** simulation (`3` failed attempts → `15-min` lockout) & **Pre-Start Walk-In Refund** (`business_spec.md` §6.4–§6.5).
  - Missing **Gate Room Code (`KX8VQS`) + Turnstile QR Pass** state, **Champion Bid Accept/Decline**, **Admin Offer Push**, **IoT Table Lighting Switch**, and **Venue Telemetry (`22.4°C`, `52% RH`, `500 Lux`, `10/10 AI Cameras`)**.
- **Resolution:** Add all missing state fields and actions to `src/lib/arena-context.tsx` & `src/data/arena-data.ts` before building pages.

### Gap 6 — Responsive QA & Accessibility Verification Gate (`09-responsive-qa.md`, `02-ui-ux.md`)
- **Finding:** Earlier plan only checked `npm run build` + general browser check; Dr. Arefin requires:
  - 6-breakpoint verification (`375px`, `414px`, `768px`, `1024px`, `1280px`, `1440px`) with zero horizontal overflow (`overflow-x: hidden`).
  - `≥ 44×44px` mobile touch targets, visible `focus-visible` rings, single `<h1>` per page, semantic `<main id="main">` + skip link, `prefers-reduced-motion`, and `1248px` max container parity.
- **Resolution:** Add the 6-breakpoint Responsive & Shell Parity QA gate to the final verification step.
