# AI Memory — T Sports No Man Show V2 UI & Product Rules

This document mirrors [GEMINI.md](file:///c:/Users/naimu/Desktop/noManshow-V2/GEMINI.md) (our always-loaded workspace rule file) so every rule stays strictly enforced across all sessions and contributors.

## 1. Visual Geometry & Anti-"Clouded" Flat Standard (Option A)
- **Canvas & Contrast:** Solid crisp dark slate surfaces (`#0c1018` / `#151a24` / `#171d28`) with Cobalt (`#2f73f0`), Gold (`#f9a816`), and Crimson (`#f13b60`). Green is strictly for tiny `FREE` / `LIVE` hardware status dots.
- **Zero Blur / Glow / Over-Rounding:**
  - Never use `backdrop-blur`, radial spotlights, heavy drop-shadows, or `animate-ping` halos.
  - Outer containers use `rounded-lg` (`8px`); inner cards, buttons, and inputs use `rounded-md` (`6px`); `.sss-card` uses `10px`. Avoid `rounded-3xl` / `rounded-2xl` / excessive `rounded-full` pills on structured tiles.
  - Declutter nested card-inside-card stacks and match left/right column padding (`p-6`) and height (`items-stretch` / `h-full`).
- **Hover Spec:** `.atto-card` uses a slim **`2px`** left accent border transitioning with CSS3 **`0.3s ease`** (`transition: border-left-color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease`).
- **Blue Button Hover:** Hovering primary blue buttons (`.btn-brand`, `.dual-cta-right` / `Enter Arena`) must turn the background **black (`#000000`)** with white text over `0.3s ease`.
- **Header Parity:** All header controls (`DualCtaPill`, `55" TV`, `Bell`, `Palette`) share `h-10` height and symmetric horizontal padding.

## 2. Pricing Copy & 2-Option Standard
- Show **only 2 options** on `/`, `/dashboard`, and `/plan`: **RM 17 / 3 hours** (Walk-In) and **RM 90 / month** (Monthly Membership).
- Headline price for Monthly Membership is **always `RM 90` (`/ month`, single line)**—never `RM 0.90`.
- Clearly explain the **~90 sen** value alongside **Open 24/7 (365 Days)**: `+ RM 0.90 / visit check-in · Open 24/7 (365 days/year)`.

## 3. Route-Specific Mandates
- **`/login`:** Working **Phone (+60) | Email** tabs (`type="tel"` and `type="email"`).
- **`/tv` (`Court Occupancy Wall`):** **`grid-cols-2 md:grid-cols-3`** (3 per row on web, 2 on mobile) with matched `p-6` left/right padding and equal column heights.
- **Public `/`:** Dedicated visual-first mobile hero vs blended desktop hero, `2×2` mobile telemetry, 7 distinct table-tennis photos, no fake `"LIVE ARENA FEED"` text.
