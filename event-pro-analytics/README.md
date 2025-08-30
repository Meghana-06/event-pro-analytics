
# Event Pro Analytics

Production-ready React (Vite + TypeScript) dashboard with TailwindCSS and Recharts.

## Quickstart

```bash
npm install
npm run dev
# open http://localhost:5173
```

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Go to https://vercel.com/import and **Import Git Repository**.
3. Framework preset: **Vite** (auto-detected).
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.

## Deploy (Netlify)

- New site from Git > select your repo
- Build command: `npm run build`
- Publish directory: `dist`

## Customize

- Update mock data in `src/data/mock.ts`
- Replace charts or add API calls in pages
- Styling via Tailwind in `src/styles.css` and `tailwind.config.js`

## Project Structure

```
event-pro-analytics/
├─ src/
│  ├─ components/       # Reusable UI
│  ├─ data/             # Mock data (swap with API)
│  ├─ pages/            # App pages
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ styles.css
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tailwind.config.js
├─ postcss.config.js
├─ tsconfig.json
└─ README.md
```

---

> Tip: If you already have a Base44 deployment, you can copy your assets into this structure and redeploy. This repo uses only well-supported libraries and should build out-of-the-box on Vercel/Netlify.
