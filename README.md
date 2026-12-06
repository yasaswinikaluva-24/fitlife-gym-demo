# ELEVATE FITNESS — Modern Gym & Fitness Studio Website Template

> **Template Notice:** This project is a generic, reusable frontend website template built for portfolio presentation and client customization. **ELEVATE FITNESS** is a temporary sample brand name, and all trainer profiles, membership tiers, and contact details are clearly labeled placeholder content until replaced with verified business information.

---

## Project Overview

**ELEVATE FITNESS** is a responsive single-page gym and fitness studio template built with **React** and **Vite**. Designed with a matte black and charcoal surface hierarchy accented by refined neon lime-green highlights, the template separates visual layout from business data so agencies or developers can quickly rebrand and launch websites for different fitness studios.

All brand identity, program tracks, coaching profiles, membership outlines, gallery items, and contact placeholders are centralized in [`src/data/gymData.js`](src/data/gymData.js).

---

## Features

- **Centralized Rebranding & Content Config**: Single source of truth in `src/data/gymData.js` (`BRAND_CONFIG`, `HERO_DATA`, `ABOUT_DATA`, `PROGRAMS_DATA`, `TRAINERS_DATA`, `MEMBERSHIP_DATA`, `GALLERY_ITEMS`, `CONTACT_INFO`).
- **Complete Landing Page Architecture**:
  - **Navigation & Mobile Drawer**: Sticky glass header with desktop links, mobile hamburger drawer, and `Escape`-key dismissal.
  - **Hero Section (Interactive 3D Stage)**: Split-column hero featuring headline/CTAs alongside a lazy-loaded Three.js / React Three Fiber 3D studio stage (`OrbitControls`, studio lighting, shadows, particles, animation state switcher, WebGL fallback, and `public/models/athlete.glb` GLTF/GLB athlete loader with a clearly labeled editorial placeholder until a rigged model is provided).
  - **About Section**: Studio philosophy pillars paired with a 4-zone facility overview grid.
  - **Fitness Programs**: Responsive 5-card grid (`Strength & Conditioning`, `Personal Training`, `HIIT & Functional Fitness`, `Cardio & Endurance`, `Group Fitness`).
  - **Trainers**: Sample coaching profile cards with editorial photography and explicit demo-content labels.
  - **Membership Plans**: Editable `Starter`, `Performance`, and `Elite` tier outlines (no invented pricing) wired to pre-fill and scroll smoothly to the enquiry form.
  - **Interactive Gallery**: Category filter tabs and an accessible click-to-zoom lightbox modal.
  - **Validated Enquiry Form**: Client-side validation with accessible inline errors and a clear frontend-only demo disclosure (no fake backend delivery claims).
- **Accessibility & Performance**: Semantic landmarks, keyboard focus indicators, `prefers-reduced-motion` support, SEO metadata + SVG favicon, and WebP-optimized image assets (`~388 KB` total source image weight).

---

## Technology Stack

- **Framework**: React 19
- **3D Engine**: Three.js (`three`), React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Build Tool**: Vite 8
- **Icons**: Lucide React (`lucide-react`)
- **Styling**: Modular component-level CSS + CSS custom properties (`src/styles/tokens.css`)
- **Typography**: `Space Grotesk` (Display), `Inter` (Body), `JetBrains Mono` (Labels & Tags) via Google Fonts

---

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd <repository-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

---

## Development Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with hot module replacement (HMR) |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally for final verification |
| `npm run lint` | Runs `oxlint` across the codebase |

---

## Customization Instructions

1. **Brand Identity & Copy**: Edit `BRAND_CONFIG`, `HERO_DATA`, `HERO_3D_CONFIG`, and `ABOUT_DATA` in [`src/data/gymData.js`](src/data/gymData.js) to update the gym name, tagline, SEO/banner text, 3D model path, and studio overview.
2. **3D Athlete Model (GLB / GLTF)**: Place an optimized rigged fitness athlete model at `public/models/athlete.glb` (or update `HERO_3D_CONFIG.modelUrl`) to replace the editorial athlete placeholder with the animated 3D character (`Idle`, `Posture`, and `Workout` clips configured in `HERO_3D_CONFIG.animationStates`).
2. **Programs, Trainers & Memberships**:
   - Update `PROGRAMS_DATA` with your client's actual classes and schedules.
   - Replace `TRAINERS_DATA` sample profiles with verified coach names, portraits, bios, and certifications.
   - Replace `MEMBERSHIP_DATA` placeholder labels (`Starter`, `Performance`, `Elite`) with official pricing, billing cycles, and club terms.
3. **Contact Info & Backend Integration**:
   - Replace `CONTACT_INFO` placeholders in [`src/data/gymData.js`](src/data/gymData.js) with verified street address, phone, email, and hours.
   - Connect the form handler in [`src/components/sections/Contact.jsx`](src/components/sections/Contact.jsx) to your backend API, email service, or form provider (e.g., Formspree / Resend / custom REST endpoint), and remove or hide `DemoBanner` in [`src/App.jsx`](src/App.jsx) once live.
4. **Theme Colors & Fonts**: Customize CSS variables (`--bg-primary`, `--bg-surface`, `--accent-lime`, `--font-display`, etc.) in [`src/styles/tokens.css`](src/styles/tokens.css), and update `<title>` and `<meta>` tags in [`index.html`](index.html).

---

## Deployment Instructions

This template compiles into a static single-page application in `dist/`:

1. Run the production build:
   ```bash
   npm run build
   ```
2. Deploy the generated `dist/` folder to any static hosting provider:
   - **Vercel / Netlify / Cloudflare Pages**: Connect your repository, set the build command to `npm run build`, and set the output directory to `dist`.
   - **GitHub Pages**: If deploying to a repository subpath (`https://<user>.github.io/<repo>/`), set `base: '/<repo>/'` in `vite.config.js` before building.

---

## Image Assets & Usage Rights

- All photographs in `src/assets/images/` (`*.webp`) are original AI-generated editorial fitness images created specifically for this template demonstration, containing no third-party watermarks or brand logos.
- For commercial client deployments, you may retain these demonstration assets or swap them with the client's own photography or properly licensed stock media in `src/assets/images/`.

---

## Current Limitations

- **Frontend Only**: The enquiry form validates locally in the browser and does not send emails or persist submissions until connected to a backend service.
- **Placeholder Business Data**: Trainer profiles, membership pricing labels, and studio contact fields are intentional sample placeholders and must be replaced with verified club information before production launch.
