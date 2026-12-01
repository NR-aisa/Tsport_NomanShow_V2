# T Sports — No Man Show V2: Master Development Plan

> **Repository:** `https://github.com/NR-aisa/Tsport_NomanShow_V2`  
> **Scope Rule:** **Phase 1 prioritizes redesigning V1's existing 20 pages 1-to-1** with a fresh, client-approved web UI. Any extra pages belong strictly to **Phase 2** if needed later.  
> **Backend Scope:** Frontend-only interactive UI/UX (no backend wiring in this phase; all flows simulated with dynamic state).

---

## 1. Tech Stack & Editability Architecture

| Layer | Technology | Why It Solves V1's Pain Points |
|---|---|---|
| **Framework** | **Next.js 16 (App Router)** + **React 19** + **TypeScript** | Clean file-based routing for every page, zero Flutter Web canvas limits, native Vercel deployment. |
| **Design Reference** | **Dr. Arefin Approved UI Spec** (`docs/05_DR_AREFIN_DESIGN_SPEC_EXTRACTION.md`) | Adopts proven slate-dark elevation (`220 20% 6%` → `14%`), two-green restraint (`#14bb3e` / `#079a14`), Atto 5px left-border card hovers, Dual-CTA pill, and sticky-stack rhythm—while keeping **T Sports' Hero Video (`arena_highlight.mp4`)**. |
| **Styling & Gradients** | **Tailwind CSS v4** + CSS Variables (`src/app/globals.css`) | Every color, gradient stop, surface, glow, and border is editable in one CSS file—plus a live **Color & Gradient Studio** drawer (`src/components/ThemeStudioDrawer.tsx`). |
| **Motion & Media** | Native CSS keyframes, transitions, and HTML5 video (`arena_highlight.mp4`) | 60fps browser motion with zero Python dependencies. |
| **Icons** | `lucide-react` | Crisp, scalable vector iconography across light and dark themes. |
| **State & Config** | React Context (`src/lib/arena-context.tsx`) + `src/data/arena-data.ts` | Single source of truth for multi-tenant branches, dynamic RM pricing, tables, XP economy, and TV broadcast sync. |

---

## 2. Phased Roadmap

### Phase 1 — Core Foundation (Completed, With Gap Alignment Queued First)
- [x] Created GitHub repository `NR-aisa/Tsport_NomanShow_V2`.
- [x] Pulled all **20 media assets** from V1 (`arena_highlight.mp4`, 3 arena photos, `company_logo.png`/`.jpg`, 12 player avatars) into `public/assets/`.
- [x] Installed Next.js 16, React 19, Tailwind CSS v4, TypeScript, and Lucide Icons.
- [x] Built baseline token & store files (`globals.css`, `ThemeStudioDrawer.tsx`, `arena-data.ts`, `arena-context.tsx`, `Navbar.tsx`, `layout.tsx`).
- [x] Audited all sources for gaps in [`docs/06_PLAN_GAP_AUDIT.md`](./06_PLAN_GAP_AUDIT.md).

### Phase 1A — Close Foundation & Shell Gaps (Completed)
- [x] Upgraded `globals.css` & `layout.tsx` to Dr. Arefin's exact HSL Cool Slate ladder (`220 20% 6%` → `14%`), two-green accent discipline (`#14bb3e` / `#079a14`), `.mint-band` contrast section, Atto `5px` left-border hover, `Ubuntu` + `Poppins` fluid ramp, and `prefers-reduced-motion`.
- [x] Expanded `arena-context.tsx` & `arena-data.ts` with match result settlement, XP loan repayment, failed-payment 3x lockout, pre-start refund, `KX8VQS` turnstile gate code, notifications inbox, champion accept/decline, and IoT table lighting controls.
- [x] Replaced `Navbar.tsx` with Dr. Arefin-parity shared shell: `SiteHeader` (Dual-CTA Pill + Notifications bell + valid routes), `NotificationsDrawer`, `GlobalCTABand`, and 4-column `SiteFooter`.

### Phase 1B — Redesign Existing 20 Pages (Execution)
1. **Batch A — Entrance & Onboarding (7 Pages):** `/` (with Hero `arena_highlight.mp4`, Live Ticker, Sticky-Stack How It Works, Vibe & Culture Bento, 10-Court Radar, 3-Tier Pricing, Night Access, Podium & 55" TV, 3 Damansara IoT Amenities), `/entry`, `/login`, `/register`, `/plan`, `/payment`, `/pass`
2. **Batch B — Player Arena & Gamification (11 Pages):** `/dashboard` (+ Notifications Inbox Drawer), `/tables`, `/challenges`, `/challenges/post`, `/challenges/accepted`, `/seek`, `/leaderboard`, `/profile`, `/xp-store`, `/bidding`, `/path`
3. **Batch C — Broadcast & Operations (2 Pages):** `/tv`, `/admin` (all 9 operator tabs inside 1 command center)
4. **Verification & Deployment:** Run `npm run build`, verify Global Shell Parity + 6-breakpoint Responsive QA (`375px` → `1440px`), and push updates to `NR-aisa/Tsport_NomanShow_V2`.

### Phase 2 — Extra Pages (Deferred)
- Only after all 20 existing pages are redesigned and approved will any additional pages (e.g., dedicated tournament bracket builder, IoT hardware diagnostics, or multi-company billing portal) be scoped and added.
