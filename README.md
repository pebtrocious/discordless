# Discordless

> **This project is closed.** The website stays online as a static archive of its state from 28 December 2026. Ratings and requests are no longer accepted and the data is not updated.

A website for discovering and comparing alternatives to Discord.

Built with **Next.js 16 (App Router)** and **TypeScript**. All pages are prerendered from a **SQLite** file into static HTML and served by **Cloudflare Workers** as static assets.

---

## Highlights & Tech Stack

- **Next.js 16** with the new App Router
- **React 19** and **TypeScript** for typed components
- **Tailwind CSS** (v4) with `@tailwindcss/postcss`, `tw-animate-css` and utility helpers (`clsx`, `tailwind-merge`)
- **SQLite** (built-in `node:sqlite`), read only at build time
- Shadcn UI primitives located in `components/ui`
- Static assets served from `public/`
- ESLint configuration using `eslint-config-next`

---

## Project Structure

```
/ (workspace root)
│  package.json
│  tsconfig.json
│  next.config.ts
│  postcss.config.mjs
│  eslint.config.mjs
│  wrangler.jsonc            # Cloudflare Workers config
│
├─ app/                      # Next.js application router
│   ├─ layout.tsx            # root layout (includes Header/Footer)
│   ├─ page.tsx              # homepage with sections
│   └─ globals.css           # global Tailwind styles
│
├─ components/               # UI sections and shared components
│   ├─ Hero.tsx
│   ├─ LeaderboardSection.tsx
│   ├─ FeaturesSection.tsx
│   ├─ FAQSection.tsx
│   ├─ Header.tsx
│   ├─ Footer.tsx
│   └─ ui/                   # design system primitives (button, card, etc.)
│
├─ lib/                      # utility helpers
│   ├─ db.ts                 # SQLite queries
│   └─ utils.ts              # `cn` className helper
│
├─ data/
│   └─ discordless.sqlite    # final database snapshot
│
├─ models/
│   └─ Alternative.ts        # TS interfaces
│
├─ public/                   # static files (favicon, images, etc.)
├─ components.json           # shadcn configuration
└─ README.md                 # this document
```


---

## Database & Schema

The application stores information about each "alternative" in the `alternatives` table of `data/discordless.sqlite`. The nested `data` object is stored as JSON. Types are defined in `models/Alternative.ts`:

- **name**, **description**, **image**, **website**
- **recommend** value that let's me change recommendations via database
- Nested `data` object containing:
  - `pros`, `cons`, `warnings` (arrays of text + notes entries)
  - `discord` feature statuses (text channels, roles, etc.)
  - `security` details (e2ee, data collection)
  - `openSource` status and repository URL
  - `users` stats (amount of users, rating)
  - `decentralization`, `nsfw`, `apps` availability
  - `ai` for overall information about platform use of AI
  - `country` for now origin, maybe include more in future

---

## Running the App

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # static site in out/
npm run deploy   # build and upload to Cloudflare Workers
```

`npm run deploy` needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (or `npx wrangler login`).

---

## Frontend Components

All UI utilities (e.g. button, card, dropdown) live under `components/ui` and were generated via the shadcn CLI.

For some I either used free components from https://shadcnstudio.com or got inspiration from them

---

Thanks to everyone who rated, requested and contributed to **Discordless**!
