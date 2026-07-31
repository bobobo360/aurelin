# AURELIN — Sample Watch Brand Site

A fully working front-end sample site for a contemporary watch brand:
khaki-toned contemporary luxury, English copy throughout, local mock data,
no backend required.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> out/
```

## Deploy

The site is a static export (`output: "export"` in `next.config.ts`), so the
production server needs no Node.js — it just serves files.

The built site is committed to the repo under `out/`, so deploying is a pull:

```bash
git pull          # on the server
```

Point the web root at the `out/` directory, **not** the repo root.

- nginx: `root /path/to/aurelin/out;`
- Apache: `DocumentRoot /path/to/aurelin/out`
- cPanel/shared hosting: upload the contents of `out/` into `public_html`

**After any code change, rebuild and commit the output — otherwise the server
keeps serving the old site:**

```bash
npm run build
git add -A && git commit -m "..." && git push
```

Routes are emitted as directories (`/watches/index.html`) via
`trailingSlash: true`, so no rewrite rules are needed. For a custom 404,
point the server's error page at `out/404.html`.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 ·
Framer Motion · Lucide Icons.

## Pages

Home · `/watches` (filter + sort + quick view) · `/watches/[slug]` ·
`/about` · `/craft` · `/consultation` (simulated video call) ·
`/auctions` + `/auctions/live` (simulated live bidding with auto-bid and
final-60-second extension) · `/cart` · `/checkout` · `/account` · `/contact` ·
`/faq` · `/warranty` · `/privacy` · `/terms` · branded 404.

## Where things live

- `data/products.ts`, `data/auctions.ts`, `data/faqs.ts` — all mock content
- `components/WatchIllustration.tsx` — parameterized SVG watch renders
  (dial/strap colors come from product data; views: front, angle, back,
  crown macro, strap)
- `lib/cart-context.tsx` — cart state, persisted to localStorage
- `lib/video/provider.ts` — video-call abstraction; swap the demo provider
  for Twilio Video, LiveKit, or raw WebRTC without touching the UI
- `app/globals.css` — brand palette and typography tokens (Tailwind v4 `@theme`)

All imagery is generated SVG, so the site works offline and every visual
stays inside the brand palette. To move to real photography, replace
`WatchIllustration` / `SceneBlock` usages with `next/image`.
