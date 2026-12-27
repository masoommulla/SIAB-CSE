<div align="center">

# STARTUP IN A BOX 2026 (SIAB KLECET)

**One Problem. One Team. One Startup.**

Official web platform for **STARTUP IN A BOX 2026**, a one-day innovation and entrepreneurship challenge hosted by **C-TEC** and the **Coding Club**, Department of Computer Science & Engineering, **KLE College of Engineering & Technology (KLECET), Chikodi**.

[![Live Site](https://img.shields.io/badge/Live_Site-siabcse.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://siabcse.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-000000?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-000000?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-000000?style=for-the-badge)](https://gsap.com)

</div>

---

## Overview

**STARTUP IN A BOX (SIAB KLECET / SIABCSE)** brings together student innovators, developers, and problem-solvers to turn a real-world problem statement into a validated startup concept in a single day. This website serves as the central event hub for schedules, domains, guidelines, live notifications, verified FAQs, and the official winners showcase with downloadable pitch decks.

- **Event Date:** 26th November 2026 · 9:00 AM IST
- **Venue:** KLE College of Engineering & Technology, Chikodi, Karnataka
- **Prize Pool:** ₹15,000+
- **Organizers:** C-TEC & Coding Club · Dept. of CSE, KLECET Chikodi
- **Live URL:** [https://siabcse.vercel.app](https://siabcse.vercel.app)

---

## Official Winners — 2026

| Rank | Team | Team ID | Project | Presentation Deck |
| :--- | :--- | :--- | :--- | :--- |
| **1st Place** | **GRIND** | `SIB-033` | Franchise Micro-Cold Storage Network & Crate-Level Booking Platform | [Download PPTX](public/winners/1st_rank.pptx) |
| **2nd Place** | **WE-NNOVATE** | `SIB-016` | LifeLine LoRaVo — Off-Grid LoRa Push-to-Talk Emergency Voice Device | [Download PPTX](public/winners/2nd_rank.pptx) |
| **3rd Place** | **GESTURE CONTROL** | — | Wireless Finger Gesture Controlled Device | [Download PPTX](public/winners/3rd_rank.pptx) |

View the full winners experience on [`/winners`](https://siabcse.vercel.app/winners).

---

## Highlights & Features

- **Editorial Monochrome UI:** High-contrast black-and-white visual language with Apple-style curved section dividers, custom typography (`Instrument Sans`, `Frijole`, `Audiowide`, `Bricolage Grotesque`, `JetBrains Mono`), and responsive layouts across desktop and mobile.
- **Scroll-Choreographed Motion:**
  - **GSAP + ScrollTrigger** powered expanding stage guidelines, rotating milestones wheel, horizontal Event Details & Venue showcase (desktop & mobile), and scalloped summary / swing-accordion FAQ sections.
  - **Winners Showcase:** Pinned horizontal scroll panels on desktop and a smooth sticky full-screen deck on mobile.
  - **Lenis Smooth Scrolling** on desktop (automatically disabled on touch devices for native mobile performance).
- **Interactive UI Components:** Combination-lock countdown timer, WebGL2 liquid-metal `VenomButton` (desktop hero), magnetic display lettering (`MagnetoText`), color-fill stacked domain cards (`ColorFillCard`), and custom retro TV status page (`/closed`).
- **Live Event Updates & Downloads:** Notification feed featuring round announcements, official participant problem booklet PDF, and mandatory PPT template.
- **SEO, AEO & GEO Ready:** Structured JSON-LD (`Event`, `FAQPage`, `Organization`), dynamic `sitemap.ts`, `manifest.ts`, static `robots.txt`, and AI-readable `llms.txt` / `llms-full.txt`.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router), React 18, TypeScript 5 |
| **Styling** | Tailwind CSS 3.4, custom CSS animations in `globals.css` |
| **Animation** | GSAP 3.15 (`ScrollTrigger`), Framer Motion 14, Lenis 1.3 |
| **Icons & Utilities** | Lucide React, `clsx`, `tailwind-merge` |
| **Deployment** | Vercel |

---

## Project Structure

```text
├── public/
│   ├── images/                     # Event artwork, logos, and section visuals
│   ├── winners/                    # Official 1st, 2nd, and 3rd place PPTX decks
│   ├── event_ppt_template.pptx     # Official participant PPT template
│   ├── Startup_in_a_Box_Participant_Problem_Booklet.pdf
│   ├── llms.txt & llms-full.txt    # AI/LLM-readable event reference
│   └── robots.txt                  # Crawler rules & sitemap pointer
├── src/
│   ├── app/
│   │   ├── api/stats/              # Stats API route
│   │   ├── closed/                 # Registration closed page
│   │   ├── winners/                # Dedicated winners showcase page
│   │   ├── globals.css             # Design tokens, animations & section styles
│   │   ├── layout.tsx              # Root layout, fonts & SEO metadata
│   │   ├── manifest.ts             # Web app manifest
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── page.tsx                # Main landing page & view switcher
│   │   └── sitemap.ts              # Dynamic XML sitemap
│   ├── components/
│   │   ├── ui/                     # Reusable primitives (AppleSectionDivider, VenomButton, ColorFillCard, RetroTvStatus, etc.)
│   │   ├── AssociationSection.tsx  # Partners & affiliations showcase
│   │   ├── CombinationLockCountdown.tsx
│   │   ├── ContactSection.tsx      # Organizers & query contacts
│   │   ├── DatesWheelSection.tsx   # Rotating important dates wheel
│   │   ├── DomainsView.tsx         # Interactive stacked domains page
│   │   ├── EditorialAbout.tsx      # Editorial opening & about card
│   │   ├── EventDetailsSection.tsx # Horizontal Event Details & Venue showcase
│   │   ├── FaqSection.tsx          # Official summary & FAQ accordion
│   │   ├── Footer.tsx              # Monochrome footer with credits
│   │   ├── GuidelinesSection.tsx   # Expanding photo card & stage guidelines
│   │   ├── IdeathonSection.tsx     # 5-stage ideathon journey
│   │   ├── ImportantNotificationsSection.tsx
│   │   ├── InitialLoader.tsx       # One-time cinematic intro loader
│   │   ├── Navbar.tsx              # Sticky navigation bar
│   │   ├── PrizeCards.tsx          # Prize pool & perks cards
│   │   ├── ProblemBookletCard.tsx
│   │   ├── ProblemBookletNotification.tsx
│   │   ├── SmoothScroll.tsx        # Desktop Lenis smooth scroll wrapper
│   │   ├── StructuredData.tsx      # Schema.org JSON-LD injection
│   │   ├── TiltCard.tsx            # 3D tilt hover card
│   │   ├── ValueCardsMarquee.tsx   # Infinite horizontal value cards marquee
│   │   ├── WebShotButton.tsx       # Interactive button & card effects
│   │   ├── WinnersShowcase.tsx     # Desktop horizontal / mobile sticky deck
│   │   └── WinnersView.tsx         # Standalone winners page wrapper
│   └── lib/
│       ├── site.ts                 # Centralized site metadata & URL config
│       └── utils.ts                # Tailwind class merge helper
├── .env.example                    # Example environment variables
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** 9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/masoommulla/siabcse.git
cd siabcse

# 2. Install dependencies
npm install

# 3. (Optional) Copy environment variables
cp .env.example .env.local

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server locally |
| `npm run lint` | Run ESLint checks |

### Environment Variables

See [`.env.example`](.env.example) for optional variables (canonical site URL, analytics IDs, etc.).

---

## Credits

- **Hosted by:** Department of Computer Science & Engineering, **C-TEC**, and the **Coding Club** — KLE College of Engineering & Technology, Chikodi.
- **Built & Maintained by:** [Masoom Mulla](https://github.com/masoommulla)

---

<div align="center">

**© 2026 STARTUP IN A BOX · C-TEC & Coding Club, KLECET Chikodi**

</div>
