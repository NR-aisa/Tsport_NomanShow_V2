# T Sports — No Man Show: Business Ideology & Commercial Strategy

> Extracted from V1 repository specs (`business_spec.md`, `tsports_nomansho_analysis.md`, `website_business_module_plan.md`) so V2 preserves 100% of the business model.

---

## 1. Core Ideology: "No Man Show"
**"Your game. Your table. No staff needed."**  
T Sports (JOMNITTAKU Arena) is Malaysia's first **24/7 Autonomous, Unmanned Table-Sports Venue** (flagship at *3 Damansara Mall, Level 2, Petaling Jaya*, engineered to scale across **50+ branches**).

| Traditional Venue | T Sports "No Man Show" |
|---|---|
| Front-desk staff checks players in | Player self-registers & scans QR at optical speed gate (`0.3s`) |
| Staff collects cash | Dynamic **DuitNow QR** (Malaysian banks & e-wallets) or **Card (Stripe/Wise)** |
| Staff turns lights on/off | Automated `500 Lux` ITTF court lighting & `22.4°C` HVAC per active session |
| Staff tracks scores & disputes | Overhead AI score tracking + automated **RM 200** overstay fine & admin arbitration |
| Staff announces events | **55" Venue TV** rotates live Leaderboard, Active VS Challenges, Bidding & Offers |

---

## 2. Multi-Tenant Hierarchy & Dynamic Configuration
Every operational rule cascades down:
```
Company (T Sports Sdn. Bhd.)
 └── Branch (e.g., 3 Damansara PJ, Cheras HQ, Bangsar South)
      └── Group / Zone (e.g., Main Arena, VIP Glass Room, Pro Training Zone)
           └── Table (Table 01 – Table 10+)
```
**Zero Hardcoded Rates:** All prices, durations, fines, and XP tiers live in Dynamic Settings and can be overridden at Branch/Group level without code redeployment:
- **Membership Monthly Fee:** `RM 90.00 / month` (`~90 sen / day` positioning)
- **Membership Per-Visit Fee:** `RM 0.90 / check-in` (highlighted green for returning members)
- **Walk-In Session:** `RM 17.00 / 3 hours` (180 min)
- **VIP Annual Pass:** `RM 850.00 / year`
- **Overstay Fine:** `RM 200.00` (contractual penalty; blocks new bookings until paid or waived by admin)

---

## 3. Gamification Economy & PDPA 2010 Compliance
- **XP System:** Chess.com-inspired rating starting at `1500 XP` (floor `0 XP`).
- **Match Types:**
  - *Friendly Match:* `0 XP` at stake, no leaderboard impact.
  - *Challenge Match:* Zero-sum XP wager (`200 XP` Standard / `400–500 XP` High Stakes). System validates both players' XP **at acceptance time**.
  - *Mortal Kombat VS Reveal:* Accepted challenges trigger a dramatic face-off screen on mobile and the 55" Venue TV (`Room Code + Table Number + Countdown`).
- **Social & Retention Loops:** Seek-for-Player radar, Champion Bidding auction, Social XP Loans (`OUTSTANDING` / `REPAID` with explicit non-legal-enforcement notice), and XP Store packs.
- **PDPA 2010 Legal Rules:** Mandatory **unchecked** Privacy Statement checkbox during registration; IC number stored internally only; optional **Leaderboard Privacy Opt-Out** toggle in Profile.
