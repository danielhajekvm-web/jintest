# Vite + React Starter (GitHub → Vercel)

Minimal, production-ready React starter powered by Vite.

**Features**
- Vite + React 18
- Clean folder layout
- `vercel.json` preset for instant deploys
- `.env.example` for safe secrets handling
- Dark UI card to verify it's running

## Quickstart

```bash
npm i
npm run dev
```

Build:
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this repo to GitHub (or upload the ZIP).
2. In Vercel, **Add New → Project** → Import from GitHub.
3. Framework preset: **Vite** (auto-detected).
4. Build Command: `npm run build` | Output Directory: `dist`
5. Add Environment Variables from `.env.example` (Project → Settings → Environment Variables).
6. Deploy.

## Environment Variables
- `VITE_PUBLIC_API_URL` – public base URL for your API.

---
_Generated 2025-08-20_
