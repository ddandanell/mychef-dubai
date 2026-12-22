# myCHEF Dubai — Editorial Dubai Culinary Luxury Design System (`DESIGN.md`)

> Authoritative design system specification for `https://www.mychef.ae/`. Strictly written in English. All UI components, motion primitives, and editorial sections must conform to these tokens.

---

## 1. Brand Aesthetic Direction & Anti-Slop Guardrails

- **Theme:** **Editorial Dubai Culinary Luxury** — Warm architectural minimalism inspired by Michelin-starred dining rooms, private Palm Jumeirah villas at dusk, and superyacht decks.
- **Anti-Slop Rules:**
  - Strictly zero SaaS clichés, purple/neon/pink gradients, floating shadow-heavy card stacks, or emoji UI icons.
  - Near-square editorial geometry (`0.25rem` radius), razor-sharp `1px` architectural hairlines, and generous gallery whitespace.
  - Real culinary photography (`public/images/` and `public/frames/home/`) — zero grey placeholder boxes or broken URLs.
  - Transparent AED pricing with `tabular-nums` shown clearly before 5% VAT.

---

## 2. Semantic Color Tokens

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--surface-obsidian` | `#0B0A09` (`bg-black`) | Primary dark canvas, cinematic hero stage, flagship service showcase |
| `--surface-espresso` | `#141210` / `#1A1A1A` | Elevated dark surfaces, concierge chrome, footer |
| `--surface-alabaster` | `#F6F3EE` | Warm editorial light alternating canvas (`MenusPricesShowcase`, trust & editorial blocks) |
| `--surface-white` | `#FFFFFF` | High-contrast pricing cards, tables, and reading columns |
| `--accent-champagne` | `#C8A97E` / `#C8A45C` | Primary CTA fills on dark, hairline progress rails, active chapter states |
| `--accent-champagne-light` | `#D9BC7A` | Italic serif accents and hover states on dark surfaces |
| `--accent-gold-ink` | `#7A5F1C` | WCAG AA (`>= 4.5:1`) gold text for eyebrows and links on alabaster/white surfaces |
| `--border-hairline-dark` | `rgba(255, 255, 255, 0.14)` | Structural borders on obsidian/espresso surfaces |
| `--border-hairline-light` | `rgba(11, 10, 9, 0.12)` | Structural borders on alabaster/white surfaces |

---

## 3. Typography & Numeral System

- **Display Serif (`font-playfair` — Cormorant Garamond):** High-contrast editorial serif for headlines and emotional storytelling (`clamp(2.25rem, 5.2vw, 4.75rem)`, `-0.02em` tracking, italic emphasis on `<em>`).
- **UI & Pricing Sans (`font-inter` — Manrope):** Crisp geometric/humanist sans-serif for navigation, eyebrows (`0.14em`–`0.16em` uppercase), body copy (`16–18px`, `1.65` line-height), and **`tabular-nums`** across all AED prices, guest counts, and course counts.

---

## 4. Motion Physics & Hero Engine (Lenis + GSAP + FFmpeg + Unicorn Studio Ready)

- **Global Smooth Scroll (`src/components/SmoothScrollProvider.tsx`):** `@studio-freight/lenis` (`lerp: 0.085`, `smoothWheel: true`) synchronized with `gsap.ticker` and `ScrollTrigger.update`. Automatically disabled on touch devices and under `prefers-reduced-motion: reduce`.
- **3D Scroll-Scrubbing Canvas Hero (`src/sections/HeroSection.tsx`):**
  - `120` FFmpeg-extracted WebP frames (`/frames/home/frame_0001.webp` → `frame_0120.webp`, `1280×640`, avg `58 KB`).
  - Instant-LCP base `<img>` (`frame_0001.webp`, `fetchPriority="high"`), DPR-scaled `<canvas>` (`Math.min(devicePixelRatio, 2)`), `ResizeObserver` responsiveness, smooth interpolated scroll scrubbing over a `210vh` sticky desktop stage, centered glass chapter rail (`01 · The Kitchen` → `02 · The Table` → `03 · Your Evening`), and subtle organic film-grain overlay.
- **Unicorn Studio Drop-In Layer (`src/components/UnicornHeroBackground.tsx`):** Zero-CLS `<UnicornHeroBackground projectId="" />` mounted inside the hero — drop in any Unicorn Studio WebGL scene ID with one line.
- **Micro-Interactions (`src/components/MagneticButton.tsx`):** Editorial magnetic cursor pull (`max 7px × 5px`, `power3.out`, elastic settle) on primary CTAs + staggered GSAP reveals across `ServicesSection`, `MenusPricesShowcase`, and `CTASection`.

---

## 5. Conversion Architecture & Component Inventory

1. **Cinematic Hero (`HeroSection.tsx`):** Dual CTAs (*"Explore Menus & Prices"* + *"Enquire on WhatsApp"* + *"Or request a tailored quote"*), 15-minute Dubai concierge proof, and 3-column architectural stats.
2. **Signature Occasions (`ServicesSection.tsx`):** Two photography-led flagship hubs (*Private Chef* & *Event Catering*) + four hairline-bordered service pillars (*Luxury Dining, Events, Corporate, Villas*).
3. **Interactive Transparent Menus & Prices (`MenusPricesShowcase.tsx`):** Live tabbed switcher (*Private Dinners & Chefs* vs *Corporate, Events & Yachts*) displaying published AED prices, inclusions, and direct links to `/menus`, `/private-chef-dubai/pricing`, and `/corporate/menus-prices`.
4. **Unified Iconography:** Single cohesive `lucide-react` stroke family (`strokeWidth={1.5}`–`1.75`) across all navigation, culinary, yacht, villa, and concierge touchpoints.
