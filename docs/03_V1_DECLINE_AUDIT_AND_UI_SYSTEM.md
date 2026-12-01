# V1 Client Decline Root-Cause Audit & V2 UI System

> Captures every reason the V1 UI was declined by the client and defines the exact visual rules V2 enforces.

---

## 1. Why V1 Was Declined

| Client Issue | Root Cause in V1 | V2 Fix |
|---|---|---|
| **Flutter Web Gradient & Editing Limits** | Canvas-rendered Flutter Web gradients looked muddy and slowed rapid color/layout edits. | Native **Tailwind CSS v4** + CSS custom properties in `src/app/globals.css` + live in-app **Color & Gradient Studio**. |
| **"App-in-a-Trenchcoat" Desktop UI** | Mobile widgets ("Borrow XP", win-streak pills, cramped 3-column micro-boxes) were stretched onto the public desktop landing page. | Strict separation: `/` is a clean **commercial sports-venue flagship**, while player gamification lives in `/dashboard`, `/challenges`, etc. |
| **Colliding Pricing Copy** | `RM17 / day` collided with `90 sen / day` inside narrow horizontal columns. | Dedicated responsive **3-card Pricing Matrix** with generous spacing and zero text overlap. |
| **Debug Controls Exposed** | Top `Mobile \| Tab \| Web \| 55" TV` developer switcher pills and mobile coachmark popups interrupted visitors. | Removed all debug switchers and intrusive first-load coachmark popups. |
| **Missing Commercial Basics** | Public homepage lacked unmanned turnstile explanation, 10-table layout, and 3 Damansara location/amenities. | Dedicated sections on `/` for **How It Works (4 Steps)**, **10-Court Floorplan**, **Amenities & IoT Telemetry**, and **PDPA Footer**. |

---

## 2. V2 Design Principles ("The Luxury of Restraint")
1. **Editable Token Hierarchy:** 4 curated presets (`midnight-arena`, `crimson-pro`, `royal-cobalt`, `warm-sand`) controlled solely via CSS variables (`--bg-canvas`, `--bg-surface`, `--accent-primary`, `--accent-secondary`, `--accent-gold`, `--gradient-hero`, `--gradient-cta`).
2. **`gap-px` Precision Grids:** Stat strips use a `1px` border background with `gap-px` so every divider is razor-sharp with zero clipping.
3. **No-Shift Hover Stability:** Interactive cards use border/opacity/glow transitions rather than layout-shifting geometry jumps.
4. **Dual-State CTA Capsule:** Unifies quick conversion (`Walk-In Pass RM 17`) with regular entry (`Arena Hub →`) in one signature header pill.
