<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# SpiderMan Style Webpage

A Vite + React landing page with animated card transitions and Spider-Man themed visuals.

## Run Locally

Prerequisites: Node.js 18+

1. Install dependencies:
   `npm install`
2. Create a local env file:
   `cp .env.example .env.local`
3. Set `GEMINI_API_KEY` in `.env.local` (if your app path needs it).
4. Start the dev server:
   `npm run dev`

## Build

1. Create a production build:
   `npm run build`
2. Preview build output locally:
   `npm run preview`

## Deploy To Vercel

This repository is configured for Vercel with [vercel.json](vercel.json):

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback routing to `index.html`

### Option 1: Vercel Dashboard

1. Push this repository to GitHub.
2. In Vercel, click New Project and import the repository.
3. Confirm settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add environment variable (if needed):
   - `GEMINI_API_KEY` = your value
5. Click Deploy.

### Option 2: Vercel CLI

1. Install CLI:
   `npm i -g vercel`
2. Deploy:
   `vercel`
3. For production deploy:
   `vercel --prod`

## Notes

- The project includes a client-side fallback route for refreshes/direct URL hits.
- If you do not use Gemini features in production, you can omit `GEMINI_API_KEY`.
