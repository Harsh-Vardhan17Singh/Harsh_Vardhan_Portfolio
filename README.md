# Harsh Vardhan Singh — Portfolio

A full-fledged, multi-module portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion** — featuring interactive 3D visualizations, live project sandboxes, and a printable resume dossier.

## Project Structure

```
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/
    │   └── portfolioData.ts        # Single source of truth for resume, links, projects & skills
    ├── hooks/
    │   ├── useTheme.ts
    │   ├── useToast.tsx
    │   └── useMagnetic.ts
    ├── styles/
    │   ├── index.css
    │   ├── animations.css
    │   └── print.css
    └── components/
        ├── layout/                 # BootPreloader, CustomCursor, Header, Footer, CommandPalette, ToastContainer
        ├── hero/                   # HeroSection, 3D NeuralSphereCanvas (3 modes), TelemetryBar, Marquee
        ├── work/                   # ProjectsSection, PanopticonDemoModal, EchoStreamSandbox
        ├── experience/             # Interactive ExperienceTimeline
        ├── research/               # ResearchSection, ResearchModal (NIDS & Signature simulators)
        ├── skills/                 # 3D SkillsMatrix, ParticleFieldCanvas, AchievementsGrid
        └── contact/                # ContactSection, ResumeModal (Print / PDF support)
```

## Getting Started Locally

```bash
npm install
npm run dev
```

## Updating Your Profile & Links

Edit `src/data/portfolioData.ts` to update your exact GitHub, LinkedIn, LeetCode URLs, or project repository links before publishing.

## Building & Publishing

```bash
npm run build
```

- **Vercel**: Push this repository to GitHub and import it on [vercel.com](https://vercel.com) (`vercel.json` is pre-configured).
- **Netlify**: Connect the repo with build command `npm run build` and publish directory `dist`.
