# Deepika Shree — Portfolio

A responsive React + TypeScript portfolio built with Vite.

## Requirements

- Node.js 20.19+ or 22.12+ (recommended for current Vite 6 tooling)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Portfolio content

Edit `src/data.ts` to update profile details, project information, ByteNest, experience, education, publications, certifications, and skills. The current CV is included at `public/resume.pdf` and linked from the header, hero, and contact section. Replace that file whenever you update your CV, keeping the same filename.

The project list puts LegalMeet first and excludes AgriSolarSync. ByteNest Technologies has its own founder/venture section. CashMap’s reported savings figure is identified as a CV-reported result rather than an independently verified benchmark.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import it at https://vercel.com/new.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy, then verify the live site and configure a custom domain if desired.

No environment variables are required for the current static site.
