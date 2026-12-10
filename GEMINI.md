# T Sports — No Man Show V2: Strict UI & Product Memory

Always follow these non-negotiable UI, UX, and business rules on every task in this repository:

## 1. Visual System: Flat Architectural Dark UI (Windows 11 Precision — Zero "Clouded" UI)
- **Theme:** Clean, flat Midnight Stadium Slate dark surfaces (`#0c1018` canvas, `#151a24` section, `#171d28` card) with Electric Court Cobalt (`#2f73f0`), Championship Gold (`#f9a816`), and Arena Crimson (`#f13b60`). Green (`#20b757`) is strictly reserved for tiny `FREE` / `LIVE` hardware dots—never decorative washes or primary buttons.
- **No "Clouded" Design:**
  - Zero `backdrop-blur` frosted haze on panels, cards, headers, or modals (use crisp solid opaque surfaces with `1px` borders).
  - Zero glowing `box-shadow` / radial spotlights / `text-shadow` / `animate-ping` halos on resting or hover states.
  - Zero oversized rounded bubbles: outer panels/sections use `rounded-lg` (`8px`), inner cards/buttons/inputs use `rounded-md` (`6px`), and sticky deck cards use `border-radius: 10px`—matching clean Windows 11 flat geometry.
  - Keep surfaces flat and uncluttered—avoid nesting extra card boxes inside cards or piling up redundant pills.
- **Card Hover Border:** `.atto-card` left hover border must be **thin (`2px`)** and animated with a pure **CSS3 `0.3s ease` (`300ms`)** transition—never a thick `5px` stripe.
- **Primary Blue Button Hover:** Hovering onto primary Cobalt blue buttons (`.btn-brand`, `.dual-cta-right` / `Enter Arena`) must turn the fill **black (`#000000`)** with crisp white text and `0.3s ease` transition.
- **Consistent Column Padding & Alignment:** Paired left/right panels (e.g., `/tv`, `/dashboard`, `/bidding`) must use identical padding (`p-6`), matching vertical spacing (`gap-6`), and stretched equal-height alignment (`items-stretch` / `h-full`) so top and bottom edges line up cleanly.
- **Header Control Parity:** Adjacent header buttons (`DualCtaPill`, `55" TV`, `Bell`, `Palette`) must share identical height (`h-10`) and balanced horizontal padding.

## 2. Pricing Rules (Strict 2 Options Only)
- **Only 2 Pass Options Everywhere** (`/`, `/dashboard`, `/plan`):
  1. **Walk-In Guest Pass:** `RM 17 / 3 hours` (reads dynamically from `fees.walkInFee` & `settings.walkInDurationMinutes`).
  2. **Monthly Membership:** Headline price is **ALWAYS `RM 90 / month`** (`whitespace-nowrap`, never replaced by `RM 0.90` even for active members!).
- **Daily / Open-Hours Value Framing:** Alongside `RM 90 / month`, clearly mention that the club is **Open 24/7 (365 Days)** and explain the **RM 0.90 / visit check-in (`~90 sen/day` active-play value across 24/7 open hours)** as supporting sub-text—never as the primary price.

## 3. Authentication, Grids & Layout Rules
- **Login (`/login`):** Whenever copy states "phone or email", provide explicit working **Phone (+60) | Email** tabs with real email input (`type="email"`) and phone input (`type="tel"`).
- **TV Court Occupancy Wall (`/tv`):** Display **3 tables per row on web (`md:grid-cols-3`)** and **2 per row on mobile (`grid-cols-2`)**.
- **Mobile vs Desktop Hero (`/`):**
  - Mobile (`< 1024px`): Minimal 2-control `64px` top bar + visual-first video/photo showcase stage on top, crisp 4-word headline (`Play Anytime. Zero Staff.`), 1-line spec, side-by-side CTAs, `2×2` telemetry grid, and horizontal swipe strips.
  - Desktop (`>= 1024px`): Full-bleed blended highlight video hero with matte directional scrims and honest venue showcase caption (never fake `"LIVE ARENA FEED"` text).
- **7 Unique Public Photos:** Zero duplicated showcase photos on `/` (7 distinct matched table-tennis images).
- **Browser QA Mandatory:** Every UI edit must pass `npm.cmd run build` (`22/22` routes) and visual browser inspection at `1440×900`, `1024×768`, and `375×812`.
