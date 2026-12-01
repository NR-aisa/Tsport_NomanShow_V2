# Voice Call Action Instructions — T Sports No Man Show V2

**Source:** User voice call (`18:19–18:38`, `2026-12-01`) + direct audio verification of `.user_uploaded/*.wav` and subsequent UI color audit.

---

## 1. Non-Negotiable Product & UI Rules (From Voice Call)

### Rule 1 — Reject V1 "Dumb UI"; Build Strictly in the V2 Design System
- **Voice Requirement:** V1's previous dashboard UI was rejected as a *"dumb UI."* Do **not** copy V1 layouts or visual structure.
- **Execution:** Carry over V1 business logic only (`RM 90/mo`, `RM 0.90/visit`, `RM 17` walk-in, `RM 200` overstay fine, `1500 XP` start, zero-sum challenges, Champion Bidding, dynamic admin settings), and render all 20 mapped routes in the V2 Next.js + Tailwind CSS architecture.

### Rule 2 — Duolingo-Style Leveling & Discoverable `/path` Navigation
- **Voice Requirement:** Preserve Duolingo-style sequential leveling & animations in an S-curve progression path, and ensure players on `/` or `/dashboard` can find it immediately without guessing URLs.
- **Execution:**
  - Keep `"Path"` visible in the primary top navigation bar (`SiteHeader.tsx`).
  - Keep direct `"Open S-Curve Path ->"` and `MASTERY PATH` entry cards inside `/dashboard`.
  - Keep interactive S-curve nodes, bouncing `Start Here` / active node pulse, milestone chests, and Quests/Drills tabs active on `/path`.

### Rule 3 — Showcase Pricing Statement & Check-In in Layer 2
- **Voice Requirement:** Pricing must sit prominently in the **second layer / second stage** of the page/dashboard so players immediately see the pricing statement and can check in (core business strategy).
- **Execution:**
  - On `/`: `#pricing` (Walk-In `RM 17`, Monthly Unlimited `RM 90 + RM 0.90/visit`, Annual VIP `RM 850`) stays in Layer 2 right after Hero + Telemetry Ticker and before `#how-it-works`.
  - On `/dashboard`: `LAYER 2 · DYNAMIC PRICING STATEMENT & CHECK-IN` sits directly beneath the Player Command HUD banner with immediate Check-In / Select Pass actions.

### Rule 4 — Eliminate Clinical "Greenish UI" Dominance (Pending Full Overhaul)
- **Voice Requirement:** Dr. Arefin's emerald theme suits medical trust, **not** a gamified competitive sports arena. Provide and execute a concrete palette change across all sections rather than keeping the green-heavy template.
- **Observed Gap (Browser Audit Confirmed):** Almost every section on `/`, `/tables`, `/challenges`, `/path`, and `/leaderboard` is still dominated by bright green (`#19bd52`, `#14bb3e`, `#079a14`, `#0f963d`).
- **Execution Rules:**
  1. **Replace the default `:root` / `[data-theme="arena-dark"]` primary brand tokens** in `src/app/globals.css` with a non-green competitive palette (recommended: **Midnight Stadium Slate** base + **Electric Court Cobalt `#3b82f6`** primary CTA/nav + **Championship Gold `#f9a816`** XP/streaks/pricing highlight + **Arena Crimson `#f13b60`** 1v1 challenges/stakes; or `slate-crimson` + gold).
  2. **Remove all hardcoded green hex overrides** (`#14bb3e`, `#079a14`, `#0f963d`, `#19bd52`) in `src/app/page.tsx` (including Pricing checkmarks/border/badge/price, `#how-it-works` headings & solid green Card 03, and court hover buttons) and across sub-routes (`/tables`, `/challenges`, `/path`, `/leaderboard`, `/dashboard`, `GlobalCTABand.tsx`, `SiteHeader.tsx`).
  3. **Reserve green strictly for tiny semantic live signals** (e.g., `FREE` court dot/badge or `GATE UNLOCKED` hardware status—never full headings, giant prices, cards, or primary CTA walls).

### Rule 5 — Honest Media Labels (No Fake "Live TV" or "Live Arena Feed")
- **Voice Requirement:** Do not display a pre-recorded video or static graphic as a *"LIVE ARENA FEED"* or live match broadcast—it creates a fake impression.
- **Execution:**
  - Keep honest showcase labels on `/` (`ARENA SHOWCASE · 3 DAMANSARA`, `VENUE HIGHLIGHT REEL`, `Court Radar ->`).
  - Audit `/dashboard`, `/tables`, and `/tv` to ensure no pre-recorded video/mock ticker pretends to be live stadium video hardware unless clearly marked as simulator/showcase preview.

### Rule 6 — Zero Duplicated Photos on Public Website (Matched Table-Tennis Imagery)
- **Voice Requirement:** Remove repeated photos across the public website, search online for real table tennis photos, and ensure lighting/color tone matches existing indoor arena photos.
- **Execution:** Maintain 7 distinct verified table tennis images across the 7 showcase cards on `/` (`arena_modern_courts.jpg`, `arena_table_equipment.jpg`, `arena_match_intensity.jpg`, `arena_championship_rally.jpg`, `arena_live_rally.jpg`, `arena_tournament_hall.jpg`, `arena_paddles_closeup.jpg`)—no reuse across cards.

### Rule 7 — Mandatory Section-by-Section Browser Verification
- **Execution:** After any color, layout, or media update:
  1. Run `npm.cmd run build` (must pass `0` errors across all 22 routes).
  2. Launch the `browser` agent to scroll **top-to-bottom across every section of `/`** and visit **`/dashboard`, `/tables`, `/challenges`, `/path`, `/leaderboard`** at desktop (`1440x900`) and mobile (`375x812`).
  3. Report the **actual rendered colors and layout state** honestly section by section before claiming completion.

---

## 2. Current Execution Status

| Rule | Topic | Current Status | Next Action |
| :--- | :--- | :--- | :--- |
| 1 | V2 Redesign (No V1 "Dumb UI") | Done | Maintain V2 architecture |
| 2 | Duolingo S-Curve `/path` + Nav | Done (`SiteHeader` + `/dashboard` + `/path`) | Re-theme colors in Rule 4 |
| 3 | Layer 2 Pricing & Check-In | Done on `/` and `/dashboard` | Remove `#14bb3e`/`#079a14` green overrides in Rule 4 |
| 4 | Non-Green Gamified Palette | Done (Cobalt + Gold + Crimson, zero glows) | Verified via browser scroll |
| 5 | Honest Video / Feed Copy | Done across `/`, `/dashboard`, `/tv`, footer | Verified via browser |
| 6 | 7 Unique Table-Tennis Photos | Done on `/` (7/7 unique, verified) | Keep unique mapping |
| 7 | Full-Section Browser Audit | In Progress (post-color overhaul) | Verify all sections & routes |
