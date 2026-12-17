# ASTROPIC ORBITAL NETWORK (AON)

**One Planet. One Connected Network.**

A satellite-first telecommunications technology web platform built with React, TypeScript, Vite, and Tailwind CSS. It brings together interactive RF link-budget diagnostics, subscription & recharge management, a Keplerian orbital constellation simulator, 6G–10G research roadmaps, ground gateway infrastructure views, and regulatory readiness matrices.

> **Epistemological Notice:** ASTROPIC ORBITAL NETWORK is a software architecture, subscription billing prototype, and network simulation ecosystem. Satellite telemetry and research tracks are modeled simulations clearly distinguished from live hardware links.

---

## Key Features & Divisions

- **Hero & Orbital Motion Backdrop** (`src/components/HeroSection.tsx`, `src/components/OrbitalMotionBackdrop.tsx`)
  - Interactive animated orbital backdrop with light/dark theme switching (`Navbar.tsx`) and quick navigation to connectivity services, the research lab, and API documentation.
- **Division A — Master Connectivity Services** (`src/components/ConnectivityServices.tsx`)
  - Covers Satellite Broadband, Direct-to-Device (D2D), IoT & Telemetry, and Maritime/Aviation mobility.
  - Interactive **Link Budget & Speed Diagnostic Simulator** calculating Free-Space Path Loss (FSPL), two-way propagation latency, and elevation-dependent downlink throughput.
- **Division B — Telecom Recharge & Subscription Management** (`src/components/RechargeAndPlans.tsx`)
  - Filterable consumer, D2D, business, and IoT subscription plans with monthly/annual billing toggles and a live recharge flow.
- **Division C — Scientific Constellation Simulation Engine** (`src/components/NetworkTechnologySimulator.tsx`)
  - Models Walker Delta, Polar, MEO Equatorial, and LEO/GEO Hybrid constellations using Keplerian orbital mechanics ($v = \sqrt{GM / (R_e + h)}$, orbital period, optical ISL delay, mesh throughput, and handover intervals).
- **Division D — 6G–10G Future Telecom Research Track** (`src/components/FutureResearch6G10G.tsx`)
  - Separates recognized standardization frameworks (**6G / ITU IMT-2030 / 3GPP Rel-20**) from speculative and theoretical research tracks (**7G–10G**), detailing frequency bands, satellite roles, core themes, and scientific uncertainties.
- **Division E — Ground Gateways & Space Segment** (`src/components/SpaceInfrastructure.tsx`)
  - Interactive view of ground gateway stations (Ladakh, Svalbard, Atacama, Hawaii) with antenna configurations and backhaul specifications.
- **Division F — Regulatory Readiness & Defensive Security** (`src/components/RegulatoryAndSecurity.tsx`)
  - Overview of statutory compliance tracks (IN-SPACe, DoT/WPC, TRAI, ITU) and NIST SP 800-53 Zero Trust resilience.
- **Customer Dashboard & API Docs Modals** (`src/components/CustomerDashboardModal.tsx`, `src/components/ApiDocsModal.tsx`)
  - Terminal diagnostics simulation, data add-on controls, and sample JSON telemetry endpoints.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (`~6.0.2`)
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Linting:** `oxlint`
- **Verification Tests:** Node built-in test runner (`node:test`)

---

## Project Structure

```text
├── public/
│   └── assets/                  # Static imagery (ground-gateway.jpg, hero-constellation.jpg)
├── src/
│   ├── components/
│   │   ├── ApiDocsModal.tsx
│   │   ├── ConnectivityServices.tsx
│   │   ├── CustomerDashboardModal.tsx
│   │   ├── Footer.tsx
│   │   ├── FutureResearch6G10G.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── NetworkTechnologySimulator.tsx
│   │   ├── OrbitalMotionBackdrop.tsx
│   │   ├── RechargeAndPlans.tsx
│   │   ├── RegulatoryAndSecurity.tsx
│   │   └── SpaceInfrastructure.tsx
│   ├── tests/
│   │   └── orbital_verification.test.mjs
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js (v20+ recommended for `node --test` and Vite 8)
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

### Run Verification Tests

Runs unit tests covering Keplerian orbital velocity/period, Ka-band FSPL link budget, billing tax calculations (USOF + GST), and 6G vs. 7G–10G standard demarcation:

```bash
node --test src/tests/orbital_verification.test.mjs
```

---

## Environment Variables

Environment files (`.env`, `.env.*`) are excluded via `.gitignore` and should never be committed to version control.
