# Bhanu Prasad — Junior Unity Game Developer Portfolio

A minimal, responsive personal portfolio built with **Vite + React + TypeScript + Tailwind CSS**, featuring authentic gameplay showcase videos captured directly from Unity 6.3 LTS builds and an integrated one-page ATS-friendly PDF resume.

## Quick Customization (Personal Contact Placeholders)

Before deploying, update your personal contact details in two places:

1. **Portfolio Website:** Edit `src/data/profile.ts`:
   ```ts
   email: '[your.email@gmail.com]',
   phone: '[+91 Phone Number]',
   location: '[City, State, India]',
   ```
2. **ATS Resume PDF:** Open `../resume-ats/Bhanu_Prasad_ATS_Resume.html` in Chrome or Edge, click the Phone / Gmail / Location placeholders to edit them inline, click **Print / Save PDF (A4)**, and replace `public/resume/Bhanu_Prasad_ATS_Resume.pdf` (and `../Bhanu_Prasad_ATS_Resume.pdf`).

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

## Deployment

- **Vercel:** Connect this `portfolio/` folder as root directory. Framework preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`.
- **Netlify:** Set Base directory to `portfolio`, Build command to `npm run build`, Publish directory to `dist`.
- **GitHub Pages:** `vite.config.ts` already uses `base: './'` so `dist/` deploys cleanly to any repo subpath or custom domain.
