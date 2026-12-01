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

## 2. V2 Design Principles (Adopted from Dr. Arefin Approved UI Spec)
See [`docs/05_DR_AREFIN_DESIGN_SPEC_EXTRACTION.md`](./05_DR_AREFIN_DESIGN_SPEC_EXTRACTION.md) for full codebase evidence.
1. **Two-Green & Slate-Elevation Discipline:** Dark canvas (`220 20% 6%`), alternating section band (`9%`), lifted slate cards (`14%`), and Dr. Arefin's two-green accent discipline (`#14bb3e` resting / `#079a14` hover) + high-contrast mint/light alternating bands (`#E2F8E7`)—all live-customizable via CSS variables (`src/app/globals.css`) and the **Live Color Studio**.
2. **Atto Canonical Card Hover (No-Shift Stability):** `5px solid transparent` left border at rest → `5px solid #14bb3e` + soft dark drop shadow (`0 10px 25px rgba(0,0,0,0.25)`) + dark-green heading shift on hover—zero `translateY/X` layout jumps.
3. **Hero Video Stage (`arena_highlight.mp4`) Inside 60:40 Split:** Preserves T Sports' signature hero video from V1 inside Dr. Arefin's asymmetric `60:40` hero layout with soft radial spotlighting and crisp left-column typography.
4. **Dual-State CTA Capsule & Sticky-Stack Flow:** Exact Atto/Arefin dual-pill (`Walk-In RM 17` · `Or` · `Arena Hub →`) in the sticky navbar, plus staggered sticky-stack narrative cards (`How "No Man Show" Works`).
