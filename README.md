# General AI Assistant (Next.js + OpenRouter)

A simple, multi-purpose AI assistant with a clean UI and **server-side** call to OpenRouter.
No confusing setup. Works locally and on Vercel.

## ✨ Features
- Quick templates (SEO Blog, Email, MidJourney, YouTube, Product, Study, Code)
- Model picker (free models on OpenRouter)
- Next.js API route that reads `OPENROUTER_API_KEY` from env
- Tailwind styling, dark/light toggle
- Clear error messages (no more cryptic 401)

## 🚀 Quick Start (Local)

```bash
npm install
cp .env.local.example .env.local
# paste your real OpenRouter key into .env.local
npm run dev
# open http://localhost:3000
```

## ☁️ Deploy to Vercel
1. Push this project to GitHub.
2. Import into Vercel.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `OPENROUTER_API_KEY` → your `sk-or-v1-...` key
   - (optional) `NEXT_PUBLIC_SITE_URL` → your site URL
4. **Redeploy.**

## 🛠 Models
The model dropdown includes:
- `mistralai/mistral-small-3.2-24b-instruct:free`
- `openai/gpt-oss-20b:free`
- `deepseek/deepseek-r1-0528:free`

You can change them in `app/(site)/page.tsx`.

## 📁 Structure
- `app/api/chat/route.ts` — server route that calls OpenRouter
- `app/(site)/page.tsx` — main UI
- `components/TemplatePicker.tsx` — preset prompts
- `styles/globals.css` — Tailwind styles
