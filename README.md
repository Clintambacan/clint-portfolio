# Clint Hazael D. Tambacan — 3D Portfolio

A responsive, blue-monochrome 3D portfolio built with **React**, **Vite**, **Three.js / React Three Fiber**, and **Framer Motion**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The compiled static site is generated in `dist/`.

## Customizing Content

All personal info, projects, skills, and trainings live in `src/data/`:

- `src/data/profile.js` — Name, intro, personal details, education timeline, contact info, achievement gallery, and `SOCIAL_LINKS` (`github`, `linkedin`).
- `src/data/skills.js` — Skill groups and chips.
- `src/data/projects.js` — Project descriptions, tech stack, and optional screenshot paths (`public/images/`).
- `src/data/trainings.js` — Chronological list of conferences, trainings, and seminars with certificate image paths.

Images are stored in `public/images/`.

## Deploying to Vercel

1. Push the repository to GitHub (or import the folder via Vercel CLI).
2. In Vercel, keep the default **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy — `vercel.json` is already included for SPA routing.
