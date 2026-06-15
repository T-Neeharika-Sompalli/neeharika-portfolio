# neeharika-portfolio

Personal portfolio website for **Neeharika Sompalli** — Applied AI/ML Engineer & Graduate Researcher (MS Data Science, UNF 2026).

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS with custom design tokens
- **Language:** TypeScript
- **Animations:** CSS keyframes + Intersection Observer (no external animation libraries)
- **Fonts:** Inter (body) + Fira Code (monospace/tags)

## Features

- Animated hero with typewriter role cycling
- AI/ML-specific design language (neural-indigo palette, volt-green metrics, code aesthetics)
- Skill bars with scroll-triggered animation
- Full certifications showcase (Google TF, 2x Azure, AWS, DataCamp, AICTE)
- Featured projects with concrete metrics
- Timeline-style experience section
- Fully responsive (mobile-first)
- Dark mode by default

## Local Setup

**Requirements:** Node.js 18+

```bash
# 1. Clone the repo
git clone https://github.com/T-Neeharika-Sompalli/neeharika-portfolio.git
cd neeharika-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open http://localhost:3000.

## Project Structure

This project uses the Next.js **App Router**, with all source code under `src/`:

```
neeharika-portfolio/          <- repo root (package.json lives here)
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
├── README.md
└── src/
    ├── app/
    │   ├── layout.tsx        Root layout, metadata, font imports
    │   ├── page.tsx          Section assembly
    │   └── globals.css       Custom CSS variables, animations, utilities
    └── components/
        ├── Nav.tsx            Sticky nav with scroll detection
        ├── Hero.tsx           Typewriter + stats strip
        ├── About.tsx          Bio + quick-wins cards
        ├── Projects.tsx       Featured 3-up grid + secondary list
        ├── Experience.tsx     Timeline + education
        ├── Skills.tsx         Animated skill bars + tools cloud
        ├── Certifications.tsx 8-cert grid with issuer branding
        ├── Contact.tsx        Contact cards + CTA
        └── Footer.tsx         Minimal footer with links
```

**Important:** when pushing to GitHub, make sure `package.json`, `next.config.js`, and the `src/` folder sit at the **root of the repository** — not nested inside an extra subfolder. If `npm run build` reports it can't find a `pages` or `app` directory, it usually means the project was committed one level too deep.

## Customization

- **Content:** all copy is colocated inside each component file — no separate data files needed
- **Colors:** edit `tailwind.config.ts` → `colors.neural` and `colors.volt` to change the palette
- **Projects:** update the `projects` array in `src/components/Projects.tsx`
- **Certifications:** update the `certs` array in `src/components/Certifications.tsx`

## Build

```bash
npm run build
npm start
```
