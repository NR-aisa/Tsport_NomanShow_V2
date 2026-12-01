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

### Phase 1 — Core Foundation (Completed)
- [x] Created GitHub repository `NR-aisa/Tsport_NomanShow_V2`.
- [x] Pulled all **20 media assets** from V1 (`arena_highlight.mp4`, 3 arena photos, `company_logo.png`/`.jpg`, 12 player avatars) into `public/assets/`.
- [x] Installed Next.js 16, React 19, Tailwind CSS v4, TypeScript, and Lucide Icons.
- [x] Built CSS token system (`src/app/globals.css`), live Color Studio (`src/components/ThemeStudioDrawer.tsx`), interactive data store (`src/data/arena-data.ts`, `src/lib/arena-context.tsx`), and shared shell (`src/components/Navbar.tsx`, `src/app/layout.tsx`).

### Phase 1B — Redesign Existing 20 Pages (Next Execution)
1. **Batch A — Entrance & Onboarding (7 Pages):** `/`, `/entry`, `/login`, `/register`, `/plan`, `/payment`, `/pass`
2. **Batch B — Player Arena & Gamification (11 Pages):** `/dashboard`, `/tables`, `/challenges`, `/challenges/post`, `/challenges/accepted`, `/seek`, `/leaderboard`, `/profile`, `/xp-store`, `/bidding`, `/path`
3. **Batch C — Broadcast & Operations (2 Pages):** `/tv`, `/admin`
4. **Verification & Deployment:** Run `npm run build`, visually inspect routes in browser, push updates to `NR-aisa/Tsport_NomanShow_V2`, and deploy to Vercel when ready.

### Phase 2 — Extra Pages (Deferred)
- Only after all 20 existing pages are redesigned and approved will any additional pages (e.g., dedicated tournament bracket builder, IoT hardware diagnostics, or multi-company billing portal) be scoped and added.
