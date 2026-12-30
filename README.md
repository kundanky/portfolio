# Kundan Kumar Yadav — Portfolio

[![Live Site](https://img.shields.io/badge/Live-kundanky.vercel.app-000000?style=flat-square&logo=vercel&logoColor=white)](https://kundanky.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

Personal portfolio website for **Kundan Kumar Yadav** — a second-year B.A. LL.B. student at Yashwantrao Chavan Law College (YCLC), Pune (graduating 2030), based in PCMC, Pune, India. His focus is corporate and commercial law, contract drafting, and legal-tech / legal engineering, combining IRAC legal research with Python (OOP), SQL, and TypeScript.

**Live site:** [kundanky.vercel.app](https://kundanky.vercel.app)

> Open to corporate law and legal-tech internship opportunities.

## About Kundan

- **Education:** B.A. LL.B. (2nd year), Yashwantrao Chavan Law College, Pune — graduating 2030
- **Certification:** Harvey Level 1 Legal Engineer (Oct 2026) — [verify on Credly](https://www.credly.com/badges/cc99120f-c835-4bb9-ac69-c9635f82d2fd)
- **Focus:** Corporate/commercial law, contract drafting, legal operations, and legal-tech / legal engineering
- **Skills:** Python (OOP), SQL, TypeScript, IRAC legal research and statutory analysis
- **Location:** PCMC, Pune, India

## What's on the site

The homepage is a single-page portfolio with dedicated case-study and writing pages:

| Section / route | What it covers |
| --- | --- |
| Hero (`/#about`) | Introduction, location, resume download, and contact actions (including copy-email) |
| Featured Projects (`/#projects`) | Legal-tech systems with live previews and links to source code |
| Writing (`/#research`) | IRAC legal research, including [IRAC Memo #001](https://kundanky.vercel.app/writing/advocates-act-irac-memo) on the Advocates Act, 1961 |
| Credentials (`/#education`) | Harvey Level 1 Legal Engineer credential, education, capabilities, and timeline |
| Focus (`/#capabilities`, `/#focus`) | What Kundan can do, and what he is currently studying, building, and looking for |
| Contact (`/#contact`) | Contact card with resume, LinkedIn, and GitHub |
| [`/projects/legal-clm`](https://kundanky.vercel.app/projects/legal-clm) | Case study: Legal Contract Management System (CLM workflow simulation) |
| [`/projects/legal-case-system`](https://kundanky.vercel.app/projects/legal-case-system) | Case study: Legal Case Management System (structured record architecture) |

Site-wide features include a command palette (⌘K) for quick navigation, pill navigation with active-section tracking, a custom animated "ninja" light/dark theme toggle with instant theme switching, scroll-aware motion that respects `prefers-reduced-motion`, and SEO metadata with Open Graph image, sitemap, robots, JSON-LD structured data, and an [`llms.txt`](https://kundanky.vercel.app/llms.txt).

## Featured work

- **Legal Contract Management System** — Python/OOP prototype modelling NDA and lease agreement lifecycles with enforced Draft → Active → Terminated state transitions. [Case study](https://kundanky.vercel.app/projects/legal-clm) · [Code](https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/Contract_NDA_Agreement_OOP.py)
- **Legal Case Management System** — Python/OOP prototype modelling corporate vs. criminal case records with inheritance and encapsulation. [Case study](https://kundanky.vercel.app/projects/legal-case-system) · [Code](https://github.com/kundanky/python-learning/blob/main/Legal_tech_python_projects/legal_OOP.py)
- **IRAC Memo #001** — Statutory analysis of Sections 24, 29, 30, and 33 of the Advocates Act, 1961, with BCI / AIBE eligibility rules. [Read the memo](https://kundanky.vercel.app/writing/advocates-act-irac-memo)

The Python legal-tech systems live in [`kundanky/python-learning`](https://github.com/kundanky/python-learning) under `Legal_tech_python_projects/`.

### Other projects by Kundan

- **[Keplix AI](https://keplixai.vercel.app)** — AI YouTube summarizer. [Source](https://github.com/kundanky/youtube_video_summarizer)
- **[sql-code](https://github.com/kundanky/sql-code)** — Offline SQL editor for Android that runs real SQLite on-device, with no server or internet required.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16.5.3](https://nextjs.org) (App Router) with [React 19.3.1](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4.3.3](https://tailwindcss.com), Geist Sans / Geist Mono via `next/font` |
| Components | [EasyUI](https://easyui.site) components (via the `@easyui` registry in `components.json`), shadcn-style UI primitives, Radix UI, Lucide icons |
| Animation | Framer Motion |
| Theming | `next-themes` with a custom instant-switch theme toggle |
| Hosting & insights | [Vercel](https://vercel.com), Vercel Analytics, and Vercel Speed Insights |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) and npm

No environment variables are required to run the site locally.

### Run locally

```bash
git clone https://github.com/kundanky/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

These are the scripts defined in `package.json`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project structure

```text
portfolio/
├── public/
│   ├── llms.txt            # Machine-readable profile summary
│   └── resume.pdf          # Downloadable resume
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout, metadata, JSON-LD, analytics
│   │   ├── page.tsx        # Homepage sections
│   │   ├── globals.css     # Global styles and theme tokens
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── projects/       # Project case-study pages
│   │   └── writing/        # IRAC memo page
│   ├── components/
│   │   ├── ui/             # Reusable UI components (incl. EasyUI)
│   │   └── *.tsx           # Page sections, navbar, command palette, theme toggle
│   └── lib/                # Utilities, motion tokens, theme helpers
├── components.json         # shadcn / EasyUI registry configuration
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Deployment

The site is deployed on [Vercel](https://vercel.com) and is live at [kundanky.vercel.app](https://kundanky.vercel.app). Pushing to the production branch triggers a new deployment; pull requests get their own preview deployments.

## Credits

- UI components from [EasyUI](https://easyui.site), alongside shadcn-style primitives and [Radix UI](https://www.radix-ui.com).
- Icons by [Lucide](https://lucide.dev).
- Fonts: [Geist](https://vercel.com/font) by Vercel.
- Built with [Next.js](https://nextjs.org), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Tailwind CSS](https://tailwindcss.com), and [Framer Motion](https://www.framer.com/motion/).

## Author

**Kundan Kumar Yadav**

- Portfolio: [kundanky.vercel.app](https://kundanky.vercel.app)
- GitHub: [github.com/kundanky](https://github.com/kundanky)
- LinkedIn: [linkedin.com/in/kundanky](https://www.linkedin.com/in/kundanky)

For internship or collaboration enquiries, please reach out via LinkedIn or the contact section on the portfolio.

## License

This is a personal portfolio. All rights reserved — the content (text, resume, and personal details) may not be reused without permission. No open-source license is granted for this repository.
