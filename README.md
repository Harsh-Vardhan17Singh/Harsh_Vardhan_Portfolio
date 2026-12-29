<div align="center">

# Harsh Vardhan Singh — Engineering Portfolio

**AI/ML Engineer & Full Stack Developer**  
Building graph intelligence platforms, LLM-powered SaaS products, and resilient full-stack systems.

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Vercel-006A63?style=for-the-badge&logo=vercel&logoColor=FFFFFF)](https://harsh-vardhan-portfolio-nu.vercel.app/)
[![React](https://img.shields.io/badge/React-18.3-161513?style=for-the-badge&logo=react&logoColor=80D5CB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-161513?style=for-the-badge&logo=typescript&logoColor=FFB4A6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-161513?style=for-the-badge&logo=vite&logoColor=80D5CB)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-161513?style=for-the-badge&logo=tailwindcss&logoColor=FFB4A6)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.15-161513?style=for-the-badge&logo=framer&logoColor=80D5CB)](https://www.framer.com/motion/)

[Live Site](https://harsh-vardhan-portfolio-nu.vercel.app/) · [GitHub](https://github.com/Harsh-Vardhan17Singh) · [LinkedIn](https://www.linkedin.com/in/harsh-vardhan-singh/) · [LeetCode](https://leetcode.com/u/Harsh_Vardhan_Singh171827/) · [Panopticon Live](https://panopticongraphai.vercel.app/) · [EchoStream Live](https://micro-saas-repurposing.vercel.app/)

<br />

<img src="public/og-preview.png" alt="Harsh Vardhan Singh Portfolio Social Preview" width="88%" />

</div>

---

## Overview

A modular, production-ready personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed around a dual-theme editorial aesthetic (**Obsidian Dark** & **Warm Ivory Light**), it pairs custom HTML5 3D Canvas engines with interactive engineering sandboxes, live GitHub telemetry, an award gallery, and a print-ready resume dossier.

---

## System Architecture

```mermaid
flowchart TB
    Entry["index.html + SEO / OG Meta"] --> Main["src/main.tsx"]
    Main --> App["src/App.tsx (ToastProvider + PortfolioShell)"]

    Data["src/data/portfolioData.ts (Single Source of Truth)"] --> App
    Hooks["src/hooks/ (useTheme, useToast, useMagnetic, useEscapeClose, useGitHubStats)"] --> App

    subgraph ExperienceLayers["Interactive Portfolio Layers"]
        direction LR
        Chrome["Layout Chrome: BootPreloader, CustomCursor, ScrollProgress, Header, Footer"]
        Hero["Hero & 3D Engine: 72-Node Sphere, Payment Graph, LLM Prism"]
        Work["Flagship Sandboxes: Panopticon Graph Modal & EchoStream 5-Format Runner"]
        Timeline["Career & Research: Timeline Rail + NIDS & Signature Simulators"]
        Skills["3D Matrix & Awards: Particle Constellation + Hackathon Photo Lightbox"]
        Overlays["Global Overlays: Command Palette (Ctrl/Cmd+K) & Printable Resume PDF"]
    end

    App --> Chrome
    App --> Hero
    App --> Work
    App --> Timeline
    App --> Skills
    App --> Overlays
```

---

## Runtime Data & Inquiry Pipeline

```mermaid
flowchart LR
    Visitor["Portfolio Visitor"] -->|1st Visit| Boot["BootPreloader (sessionStorage cache + ESC skip)"]
    Visitor -->|Ctrl/Cmd + K| Cmd["CommandPalette (Fuzzy Jump, Theme, Copy, Live Demos)"]
    Visitor -->|Hero Mount| GH["useGitHubStats (api.github.com -> sessionStorage)"]

    Visitor -->|Submit Inquiry| Form["ContactSection Validation"]
    Form -->|Primary| FormSubmit["FormSubmit AJAX POST -> Gmail Inbox"]
    Form -->|Fallback 1| Gmail["Gmail Web Compose URL"]
    Form -->|Fallback 2| Mailto["Default Mail App (mailto:)"]
    Form -->|Fallback 3| Clipboard["One-Click Copy Draft"]
```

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

## Highlights & Recognition

- **4th Position — Lenovo LEAP Hackathon 2026** (AKTU New Campus, Lucknow · Sep 2026): Awarded **Certificate of Excellence** & Lenovo prize kit (*AI in Education & Skilling*, organized by Lenovo & BharatCares) — integrated with an interactive 3-photo verification lightbox in `AchievementsGrid`.
- **150+ LeetCode Problems Solved**: Including 120+ in C++ and 25+ in SQL.
- **2 Academic Security Research Tracks**: *ML-Based Network Intrusion Detection System (NIDS)* & *AI-Based Digital Signature Verification* with interactive browser simulations.

<p align="center">
  <img src="public/images/hackathon/lenovo-leap-stage.jpg" alt="Lenovo LEAP Hackathon 2026 Award Ceremony at AKTU Lucknow" width="60%" />
</p>

---

## Interactive Modules Breakdown

- **Editorial Boot Sequence & Kinetic UX**: Session-aware `HVS // CORE_BOOT` preloader curtain (`ESC` skippable), dual-ring spring `CustomCursor` with contextual action pills (`ORBIT`, `EXPLORE`, `DEMO`, `COPY`, `PHOTOS`), magnetic CTA pull, and scroll-progress hairline.
- **3-Mode Interactive 3D Hero Canvas (`NeuralSphereCanvas`)**: Switch live between **Sphere** (72-node Fibonacci lattice with synaptic pulses), **Graph** (6-entity GraphSAGE cluster preview), and **LLM** (1-to-5 parallel output stream prism), with drag-to-orbit and **Boost** controls.
- **System Data Flow Diagrams**: Scannable architecture chains embedded directly in both flagship project sections.
- **Interactive Career & Academic Timeline**: Animated vertical progress rail with milestone switching across **Abreonix CyberSecurity** (`+20% AI Accuracy`), **RajSoftTravel** (`+30% Efficiency`), and **IILM University** (`9.04 CGPA`).
- **3D Perspective Skills Matrix & Particle Constellation**: Category filters (`All`, `AI / ML`, `Full Stack`, `Security & DBs`), cursor-steered 3D particle field with **Pulse Field** burst, applied-project context bar, and expandable resume skill taxonomy.
- **Printable Resume Dossier (`ResumeModal`)**: Full formatted resume with clickable portfolio/project links, **Print / Save PDF** (`print.css`), complete **Copy Text** export (Summary, Links, Education, Skills, Experience, Projects, Research, Achievements, Certifications), and `Escape`-key dismissal across all modals (`useEscapeClose`).
- **Accessible Sticky Navigation**: `scroll-mt-20` offsets across all section landmarks and smooth scroll-to-top controls so headings never tuck beneath the sticky header.

### Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Cmd + K` / `Ctrl + K` | Toggle the searchable Command Palette |
| `↑` / `↓` + `Enter` | Navigate and execute Command Palette actions |
| `Esc` | Skip boot preloader or close any open modal / palette |

---

## Design System & Tech Stack

| Category | Specification |
| :--- | :--- |
| **Framework & Language** | React `18.3`, TypeScript `5.7`, Vite `6.0` |
| **Styling & Motion** | Tailwind CSS `3.4`, Framer Motion `11.15`, Custom HTML5 2D/3D Canvas, Lucide React `0.468` |
| **Typography** | `Instrument Serif` (Display), `Instrument Sans` (Body/UI), `Spline Sans Mono` (Telemetry/Code) |
| **Color Tokens** | Obsidian `#161513` · Warm Ivory `#F7F6F2` · Vermilion `#B51D04` / `#FFB4A6` · Teal `#006A63` / `#80D5CB` |
| **SEO & Hosting** | Vercel (`vercel.json`), OpenGraph (`1200×630`), Twitter Cards, Schema.org JSON-LD (`Person` & `WebSite`), `robots.txt`, `sitemap.xml` |

---

## Project Structure

```text
├── index.html                            # SEO, OpenGraph, Twitter Card, canonical & JSON-LD schema
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                           # SPA routing rewrites for Vercel
├── vite.config.ts
├── public/
│   ├── favicon.svg
│   ├── og-preview.png                    # 1200x630 social preview card
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       ├── echostream.jpg
│       ├── panopticon.png
│       └── hackathon/                    # Lenovo LEAP Hackathon 2026 award & certificate photos
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/
    │   └── portfolioData.ts              # Central config (profile, socials, projects, research, skills, awards)
    ├── hooks/
    │   ├── useEscapeClose.ts             # Shared Escape-key + scroll-lock hook for modals
    │   ├── useGitHubStats.ts             # Cached public GitHub repo stats fetcher
    │   ├── useMagnetic.ts
    │   ├── useTheme.ts
    │   └── useToast.tsx
    ├── styles/
    │   ├── index.css
    │   ├── animations.css
    │   └── print.css                     # Clean print stylesheet for Resume Dossier PDF export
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

## Customization & Deployment

- **Content Updates**: Edit [`src/data/portfolioData.ts`](src/data/portfolioData.ts) to update bio, metrics, social/portfolio URLs, projects, experience, research, skills, or achievements without modifying component logic.
- **Live Vercel Hosting**: Deployed at [harsh-vardhan-portfolio-nu.vercel.app](https://harsh-vardhan-portfolio-nu.vercel.app/) with automatic production rebuilds on every push to `main` ([`vercel.json`](vercel.json) handles SPA routing).
- **Direct Contact Form**: Powered by FormSubmit (`ContactSection.tsx`) with live inbox delivery activated for `harshatwork171827@gmail.com` plus Gmail Web, `mailto:`, and Copy Draft fallbacks.
- **Netlify (Alternative)**: Build command `npm run build`, publish directory `dist`.

---

## Contact

- **Name**: Harsh Vardhan Singh
- **Email**: harshatwork171827@gmail.com
- **Location**: Greater Noida, India
- **Live Portfolio**: [harsh-vardhan-portfolio-nu.vercel.app](https://harsh-vardhan-portfolio-nu.vercel.app/)
- **Profiles**: [GitHub](https://github.com/Harsh-Vardhan17Singh) · [LinkedIn](https://www.linkedin.com/in/harsh-vardhan-singh/) · [LeetCode](https://leetcode.com/u/Harsh_Vardhan_Singh171827/)
