# Dr. Arefin Project — UI Design Specification & Color Grading Evidence

> **Source Codebase Examined:** `C:\Users\naimu\Desktop\DrArefinProject`  
> **Git Remotes:** `origin` (`naimur-rooted/DrArefin.git`) · `upstream` (`alimtvnetwork/dr-arefin-updated-repository-project-v2.git`)  
> **Chats Referenced:** `1683aa24-a933-4344-b55b-a1555f3d214a`, `4fe77937-f725-404b-8d7a-f1b1c25ad7ed`, `39d89091-1810-447a-bd76-deadcd708d63`  
> **Purpose:** Collect exact verified design tokens, color-grading math, typography scales, card hover patterns, and layout rhythms from the client-approved Dr. Arefin UI so T Sports V2 adopts the same visual authority while preserving T Sports' **Hero Video Section** (`arena_highlight.mp4`).

---

## 1. Color Grading & Surface Elevation Ladder (Evidence: `src/index.css`, `Dr-Arefin-Spec/01-design-system.md`, `reviewer/01-brand-design.md`)

### 1.1 The "Two-Greens-Only" Restraint Rule
Dr. Arefin strictly forbids multi-hue neon clutter. All primary brand accents resolve to **two exact green tokens**:
- **Resting / Default Accent (`--primary-bright`):** `hsl(133 80% 41%)` / `#14bb3e` — buttons at rest, accent numerals (`01`/`02`/`03`), links, active icons.
- **Hover / Emphasis Only (`--primary-darker`):** `hsl(128 91% 32%)` / `#079a14` — hover states, hovered card titles, and deeper CTA states.
- **Rule:** Never scatter extra teal/cyan/pink/purple gradients across cards; keep secondary color tokens solely for semantic statuses (e.g., Reserved / Error / Gold XP).

### 1.2 Dark Mode Surface Elevation Ladder (`src/index.css` `.arefin.dark`)
Instead of flat black or glowing neon cards, Dr. Arefin uses a **Cool Slate Blue elevation ladder** with disciplined lightness separation:
| Layer | Token | HSL Value | Visual Role |
|---|---|---|---|
| **Page Canvas** | `--background` | `220 20% 6%` | Deep obsidian-slate backdrop (`~6%` lightness) |
| **Section Surface** | `--surface-section` | `220 15% 9%` | Alternating band differentiation (`6–9%` L, never brighter than cards) |
| **Card Surface (Rest)** | `--card` / `--card-bg` | `220 18% 14%` / `222 30% 11%` | Clearly lifted slate card surface with visible `1px` edge |
| **Card Surface (Hover)** | `--card-bg-hover` | `222 26% 16%` | Subtle tonal lift without layout movement |
| **Borders** | `--border` / `--card-border` | `220 15% 20%` / `220 20% 22%` | Crisp slate hairline outlines |
| **Primary Text** | `--foreground` | `0 0% 95%` | High-contrast near-white (`>= 12:1`) |
| **Muted / Body Text** | `--muted-foreground` | `220 8% 65%`–`70%` | Cool slate secondary copy |
| **Deepest Footer** | `--background-deepest` | `220 30% 4%` | Anchored dark footer floor |

### 1.3 Intentional Light-Band Contrast Rhythm (`.arefin-mint-band`)
Even in Dark Mode (`src/pages/DrArefinHomeDark.tsx` + `src/index.css` lines 115–128, 339–344), Dr. Arefin alternates dark obsidian bands with **high-contrast light mint sections** (`hsl(134 61% 93%)` / `#E2F8E7`) where `--foreground` flips to `0 0% 8%` and cards become crisp white (`0 0% 100%`)—preventing dark-page fatigue!
- **T Sports V2 Adaptation:** Alternate deep slate-obsidian bands (`Hero`, `10-Court Radar`, `Pricing`) with crisp light-contrast showcase bands (`How It Works` / `Olympic Podium`) or offer full 1-click Dark/Light theme switching via CSS tokens.

### 1.4 Hero Radial Grading (`src/components/arefin/hero-variations/HeroV04InteractiveOrgans.tsx` lines 80–90)
Dr. Arefin avoids heavy full-screen linear rainbow gradients; instead it layers two soft, localized radial glows:
```css
background:
  radial-gradient(58% 65% at 82% 45%, hsl(var(--primary) / 0.18) 0%, hsl(var(--surface)) 38%, transparent 78%),
  radial-gradient(28% 40% at 8% 92%, hsl(var(--surface)) 0%, transparent 75%);
```
For **T Sports V2**, this spotlight sits cleanly behind the **Hero Video Stage (`arena_highlight.mp4`)** on the right column, keeping left-column typography razor-sharp.

---

## 2. Fluid Typography & Emphasis System (Evidence: `src/index.css` lines 68–104, `tailwind.config.ts`, `reviewer/01-brand-design.md`)

- **Display Headings:** `Ubuntu` (700) in Dr. Arefin — mapped to `Space Grotesk` / `Ubuntu` in T Sports V2 (`letter-spacing: -0.02em`, `line-height: 1.05–1.20`).
- **Body / UI / Nav:** `Poppins` (400 / 500 / 600) in Dr. Arefin — crisp geometric legibility (`line-height: 1.65`, `60–80ch` line measure).
- **Fluid `clamp()` Type Ramp (`375px → 1440px`):**
  - `--fs-display`: `clamp(2.50rem, 1.55rem + 4.05vw, 5.00rem)` (`40px → 80px`)
  - `--fs-h1`: `clamp(2.00rem, 1.32rem + 2.92vw, 4.50rem)` (`32px → 72px`)
  - `--fs-h2`: `clamp(1.50rem, 1.05rem + 1.95vw, 3.00rem)` (`24px → 48px`)
  - `--fs-h3`: `clamp(1.375rem, 1.10rem + 1.18vw, 2.25rem)` (`22px → 36px`)
  - `--fs-body`: `clamp(0.84375rem, 0.78rem + 0.27vw, 1rem)` (`13.5px → 16px`)
  - `--fs-eyebrow`: `0.75rem`, `uppercase`, `letter-spacing: 0.14em`, weight `600`, colored in `--primary`.
- **Inline Word-Hover Standard (`src/index.css` lines 406–414):**
  - `<strong>` inside body copy inherits weight/color at rest, and transitions to `--primary-light` with a **sharp `0-blur` text shadow** (`1px 0.7px 0 hsl(160 22% 5%)`) on hover.

---

## 3. Canonical Component Patterns (Evidence: `Dr-Arefin-Spec/components/`)

### 3.1 Atto Card Hover Pattern (`atto-card-hover.md`)
Used universally across service cards, metric tiles, testimonials, and feature cards:
- **Zero position shift on hover:** `translateY` / `translateX` on cards is **forbidden**.
- **Resting state:** `border: 1px solid hsl(var(--border))`, `border-left: 5px solid transparent` (reserves space cleanly), subtle resting shadow `0 1px 3px rgba(0, 0, 0, 0.08)`.
- **Hover state:** `border-left: 5px solid hsl(var(--primary-bright))` (`#14bb3e`), soft dark elevation shadow `0 10px 25px rgba(0, 0, 0, 0.25)`, and card heading shifts to `--primary-darker` (`#079a14`).

### 3.2 Dual-State CTA Pill (`cta-button.md`)
Signature unified header & CTA band capsule:
```
[  Walk-In Pass (RM 17)  ] (Or) [  Arena Hub →  ]
```
- Wrapper: `inline-flex items-center relative`
- Left button: `border-radius: 10px 0 0 10px`, dark navy/elevated slate (`#001837` / `160 18% 18%`), white text, `padding: 12px 25px`.
- Center badge (`"Or"`): `20px × 20px` full circle (`border-radius: 50px`), off-white `#FAFAF8` with dark text `#444444`, centered via `position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 5`.
- Right button: `border-radius: 0 10px 10px 0`, brand green (`#14bb3e` / `#079a14`), crisp contrast text, `padding: 12px 25px`.

### 3.3 Sticky-Stack Progression Deck (`sticky-stack-section.md` & `StickyStackServices.tsx`)
Used for **3–6 ordered narrative steps** (e.g., *How "No Man Show" Works* on `/`):
- Each card sits inside `.sss-sticky-wrapper` with staggered `--sss-top: calc(90px + index * 20px)` and `z-index: step`.
- Color progression across cards: **Warm Ivory (`#FAF6EE`) → Pale Mint (`#E8F5E9`) → Brand Green Peak (`#14bb3e`) → Deep Forest (`#0B5E22`) / Midnight Ink (`#0B1733`)**.
- Each card contains: Category eyebrow + Headline + Description + 2 bold Metrics + CTA + Paired Media Tile (`arena_live_rally.jpg`, `arena_match_intensity.jpg`, `arena_table_equipment.jpg`, `arena_highlight.mp4`).

### 3.4 Asymmetric 12-Column Layout & `1248px` Container (`01-design-system.md`, `MetricsV04LightC.tsx`)
- Max container: `1248px`, horizontal padding `24px` (`1.5rem`).
- Section padding: `py-20 md:py-28` (equal top/bottom).
- Hero split: `lg:grid-cols-[minmax(0,13fr)_minmax(0,8fr)] xl:grid-cols-5` (Left `60%` typography/CTAs + Right `40%` **T Sports `arena_highlight.mp4` Video Stage**).
- Metrics / Asymmetric section: `5:7` (`lg:col-span-5` narrative + `lg:col-span-7` 2×2 metric grid).

---

## 4. Motion & Imagery Rules (`07-inherited-patterns.md`, `tailwind.config.ts`)
- **Entry reveals only:** `fade-in-up` (`300–600ms ease-out`) + `CountUp` animated numbers on scroll reveal.
- **No hover jitter:** Never scale or translate cards on hover; use border-left accent, shadow elevation, and color transitions (`200–400ms`).
- **Hero Video Preservation (T Sports V2 Specific):** Retain T Sports' looping muted hero video (`public/assets/videos/arena_highlight.mp4`) inside the right-hand Hero Stage frame with rounded `24px` corners, subtle slate frame border, and clean HUD telemetry overlay—eliminating the messy overlays from V1.
