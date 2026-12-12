<div align="center">

# Harsh Vardhan Singh — Engineering Portfolio

**AI/ML Engineer & Full Stack Developer**  
Building graph intelligence platforms, LLM-powered SaaS products, and resilient full-stack systems.

[![React](https://img.shields.io/badge/React-18.3-161513?style=for-the-badge&logo=react&logoColor=80D5CB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-161513?style=for-the-badge&logo=typescript&logoColor=FFB4A6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-161513?style=for-the-badge&logo=vite&logoColor=80D5CB)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-161513?style=for-the-badge&logo=tailwindcss&logoColor=FFB4A6)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.15-161513?style=for-the-badge&logo=framer&logoColor=80D5CB)](https://www.framer.com/motion/)

[GitHub](https://github.com/Harsh-Vardhan17Singh) · [LinkedIn](https://www.linkedin.com/in/harsh-vardhan-singh/) · [LeetCode](https://leetcode.com/u/Harsh_Vardhan_Singh171827/) · [Panopticon Live](https://panopticongraphai.vercel.app/) · [EchoStream Live](https://micro-saas-repurposing.vercel.app/)

</div>

---

## Overview

A modular, production-ready personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed with an editorial Obsidian / Warm Ivory palette (`Instrument Serif`, `Instrument Sans`, `Spline Sans Mono`), custom 3D HTML5 Canvas engines, interactive project sandboxes, and a printable resume dossier.

---

## Featured Systems Included

| Project | Stack | Repository | Live Deployment | Interactive Portfolio Sandbox |
| :--- | :--- | :--- | :--- | :--- |
| **Panopticon — Intelligent Payment Graph AI** | Next.js, TypeScript, FastAPI, Neo4j, GraphSAGE, Louvain | [Panopticon_Graph_AI](https://github.com/Harsh-Vardhan17Singh/Panopticon_Graph_AI) | [panopticongraphai.vercel.app](https://panopticongraphai.vercel.app/) | Clickable 6-entity graph explorer modal with Louvain cluster filtering & 2-hop anomaly trace |
| **EchoStream — AI Content Repurposing SaaS** | Flask, Python, HTML/CSS, JavaScript, LLM APIs | [Micro-Saas-Repurposing](https://github.com/Harsh-Vardhan17Singh/Micro-Saas-Repurposing) | [micro-saas-repurposing.vercel.app](https://micro-saas-repurposing.vercel.app/) | Live 5-format pipeline sandbox (LinkedIn, Thread, Blog, Digest, Script) with copyable output |

<p align="center">
  <img src="public/images/panopticon.png" alt="Panopticon — Intelligent Payment Graph AI" width="48%" />
  &nbsp;
  <img src="public/images/echostream.jpg" alt="EchoStream — AI Content Repurposing SaaS" width="48%" />
</p>

---

## Key Features & Interactive Modules

- **Editorial Boot Sequence & Kinetic UX**: Animated `HVS // CORE_BOOT` preloader curtain, dual-ring spring `CustomCursor` with contextual action pills (`ORBIT`, `EXPLORE`, `DEMO`, `COPY`), magnetic CTA hover pull, and scroll-progress hairline.
- **3-Mode Interactive 3D Hero Canvas (`NeuralSphereCanvas`)**: Switch live between **Sphere** (72-node Fibonacci lattice with synaptic pulses), **Graph** (6-entity GraphSAGE cluster preview), and **LLM** (1-to-5 parallel output stream prism), with drag-to-orbit and **Boost** controls.
- **Interactive Career & Academic Timeline**: Animated vertical progress rail with milestone switching across **Abreonix CyberSecurity** (`+20% AI Accuracy`), **RajSoftTravel** (`+30% Efficiency`), and **IILM University** (`9.04 CGPA`).
- **Security & AI Research Lab**: Detailed research briefs with built-in interactive simulations for **ML-Based Network Intrusion Detection (NIDS)** and **AI-Based Digital Signature Verification**.
- **3D Perspective Skills Matrix & Particle Constellation**: Category filters (`All`, `AI / ML`, `Full Stack`, `Security & DBs`), cursor-steered 3D particle field with **Pulse Field** burst, applied-project context bar, and expandable resume skill taxonomy.
- **Searchable Command Palette (`⌘K` / `Ctrl+K`)**: Keyboard-navigable (`↑`, `↓`, `Enter`, `Esc`) quick launcher for sections, live project demos, GitHub/LeetCode profiles, theme switching, and clipboard copy actions.
- **Printable Resume Dossier (`ResumeModal`)**: Formatted full-resume view with **Print / Save PDF** (`print.css`) and **Copy Text** support.
- **Multi-Channel Contact Form (`ContactSection`)**: Direct async submission via FormSubmit with validation, loading/success feedback, plus **Gmail Web**, **Mail App (`mailto:`)**, and **Copy Draft** fallbacks.
- **Studio Dark / Light Theme**: Persistent Obsidian Dark (`#161513`) and Warm Ivory Light (`#F7F6F2`) modes.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | React `18.3`, TypeScript `5.7`, Vite `6.0` |
| **Styling & Typography** | Tailwind CSS `3.4`, PostCSS, Autoprefixer, Instrument Serif / Sans, Spline Sans Mono |
| **Animation & Icons** | Framer Motion `11.15`, Custom HTML5 2D/3D Canvas, Lucide React `0.468` |
| **Deployment** | Vercel (`vercel.json` SPA rewrites pre-configured) |

---

## Project Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
├── vite.config.ts
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── echostream.jpg
│       └── panopticon.png
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/
    │   └── portfolioData.ts              # Central data config (profile, socials, projects, research, skills)
    ├── hooks/
    │   ├── useMagnetic.ts
    │   ├── useTheme.ts
    │   └── useToast.tsx
    ├── styles/
    │   ├── index.css
    │   ├── animations.css
    │   └── print.css
    └── components/
        ├── layout/                       # BootPreloader, CommandPalette, CustomCursor, Header, Footer, ScrollProgress, ToastContainer
        ├── hero/                         # HeroSection, NeuralSphereCanvas, TelemetryBar
        ├── work/                         # ProjectsSection, PanopticonDemoModal, EchoStreamSandbox
        ├── experience/                   # ExperienceTimeline
        ├── research/                     # ResearchSection, ResearchModal
        ├── skills/                       # SkillsMatrix, ParticleFieldCanvas, AchievementsGrid
        └── contact/                      # ContactSection, ResumeModal
```

---

## Getting Started Locally

```bash
# 1. Clone the repository
git clone https://github.com/Harsh-Vardhan17Singh/Harsh_Vardhan_Portfolio.git
cd Harsh_Vardhan_Portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Build & Preview Production Bundle

```bash
npm run build
npm run preview
```

---

## Customization

All portfolio content—including bio, metrics, social links, project details, experience bullets, research briefs, skills, and certifications—is centralized in [`src/data/portfolioData.ts`](src/data/portfolioData.ts). Update that file to modify content without touching component logic.

---

## Deployment

### Vercel (Recommended)
1. Push changes to GitHub.
2. Import [`Harsh-Vardhan17Singh/Harsh_Vardhan_Portfolio`](https://github.com/Harsh-Vardhan17Singh/Harsh_Vardhan_Portfolio) on [vercel.com/new](https://vercel.com/new).
3. Keep the default **Vite** preset (`npm run build`, output directory `dist`) and deploy — [`vercel.json`](vercel.json) is already configured.
4. **Contact Form Activation**: Send one test message through the Contact form on your live site and click **Activate Form** in the confirmation email sent to your inbox.

### Netlify
- **Build command**: `npm run build`
- **Publish directory**: `dist`

---

## Contact

- **Name**: Harsh Vardhan Singh
- **Email**: harshatwork171827@gmail.com
- **Location**: Greater Noida, India
- **Profiles**: [GitHub](https://github.com/Harsh-Vardhan17Singh) · [LinkedIn](https://www.linkedin.com/in/harsh-vardhan-singh/) · [LeetCode](https://leetcode.com/u/Harsh_Vardhan_Singh171827/)
