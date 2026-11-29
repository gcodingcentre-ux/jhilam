# ঝিলম গুপ্ত · Jhilam Gupta — website

Bilingual (Bengali + English) editorial site. **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4**, prepared for **Vercel** with an **Upstash Redis** integration layer ready for future caching, sessions and temporary data.

> All pages run on **mock data** (`src/data/content.ts`). There is no real backend yet — forms validate on the client only, and the matching API endpoints return `501 Not Implemented`. All names, venues, statistics and products are placeholder content.

## Quick start

```bash
npm install
cp .env.example .env.local      # optional locally — the site runs without any variables
npm run dev                     # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |

Requires Node.js ≥ 20.9.

## Deploy to Vercel

1. Push this folder to a Git repository and **Import** it in Vercel. The framework (Next.js) and build command are detected automatically — no overrides needed.
2. Add environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` → your final domain, e.g. `https://jhilamgupta.com` (used for canonical URLs, sitemap, Open Graph). If omitted, Vercel's production URL is used.
   - Redis variables are **optional until you start using Redis** (see below).
3. Deploy. Preview deployments are automatically `noindex` (see `src/app/robots.ts`); only production is indexable.

`vercel.json` pins functions to **`bom1` (Mumbai)**, closest to Kolkata. If you create an Upstash database, pick a nearby region (e.g. AWS `ap-south-1`) to keep latency low. Remove the `regions` line to use Vercel's default.

## Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical origin for SEO (`metadataBase`, sitemap, JSON-LD) |
| `UPSTASH_REDIS_REST_URL` | server | Upstash REST endpoint (alias `KV_REST_API_URL` also accepted) |
| `UPSTASH_REDIS_REST_TOKEN` | server | Upstash REST token (alias `KV_REST_API_TOKEN` also accepted) |
| `REDIS_KEY_PREFIX` | server | Key prefix, default `jg` — lets several apps/environments share one database |
| `CACHE_DEFAULT_TTL_SECONDS` | server | Default cache TTL, default `300` |
| `SESSION_TTL_SECONDS` | server | Session TTL, default `604800` (7 days) |
| `TEMP_DEFAULT_TTL_SECONDS` | server | Temp-data TTL, default `900` |

Server variables are read only in `src/lib/env.ts`, which imports `server-only`, so they can never be bundled into browser code. Only `NEXT_PUBLIC_*` values reach the client.

## Project structure

```
src/
  app/                    Routes (thin): metadata + render a view
    layout.tsx            Root layout: fonts, global SEO metadata, JSON-LD, providers, shell
    page.tsx, about/, adda/, adda/[slug]/, watch/, bolo-jhilam/, community/,
    recommends/, events/, shop/, contact/
    not-found.tsx, error.tsx
    sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
    api/                  Route handlers (see below)
  views/                  Client page components (all interactivity lives here)
  components/
    ui/                   Button, Chip, FilterBar, PageHero, SectionHead, Reveal, …
    cards/                PostCard, VideoCard, ProductCard, RecCard, VideoModal, Cover
    layout/               SiteShell, Header, Footer, CartDrawer, NavLink, Logo
    doodles/              Hand-drawn SVG illustrations
    seo/JsonLd.tsx        schema.org JSON-LD helper
    Providers.tsx         Language + cart context providers
  data/content.ts         ★ All mock content (bn + en) — edit here
  types/                  Types derived from the mock data
  lib/
    lang.tsx, cart.tsx    Language mode (বাং+EN / বাং / EN) and in-memory cart
    seo.ts                siteConfig + buildMetadata()
    env.ts                Typed server env (server-only)
    api/response.ts       Shared JSON envelope for API routes
    data/repository.ts    ★ Data-access seam — swap mock data for a DB/CMS here
    redis/                ★ Upstash Redis layer (not wired in yet)
```

Pages are **server-rendered/pre-rendered** (static HTML with full content for crawlers) and hydrate into interactive client views. Blog posts at `/adda/[slug]` are generated at build time via `generateStaticParams`.

## API routes (`src/app/api`)

| Route | Status |
| --- | --- |
| `GET /api/health` | Liveness + config. `?deep=1` also pings Upstash |
| `GET /api/posts` (`?category=`), `GET /api/posts/[slug]` | Read-only, mock data, CDN-cacheable (`s-maxage=300`) |
| `GET /api/products` (`?category=`), `/api/videos` (`?category=`), `/api/events` (`?type=`) | Read-only, mock data |
| `POST /api/contact`, `/api/newsletter`, `/api/ask` | Reserved — return `501 Not Implemented` |

Responses use one envelope: `{ ok: true, data }` or `{ ok: false, error: { code, message } }`.

## Upstash Redis layer (`src/lib/redis`)

Prepared, typed, and **deliberately not used by any page or route yet**.

| File | Provides |
| --- | --- |
| `client.ts` | Lazy Upstash client (HTTP/REST — fits serverless). Returns `null` when unconfigured |
| `keys.ts` | `redisKey('cache', 'posts', 'list')` → `jg:cache:posts:list` with namespaces `cache` · `session` · `temp` · `ratelimit` |
| `cache.ts` | `cached(parts, loader, { ttl })`, `cacheGet/Set/Delete` |
| `session.ts` | `createSession`, `getSession`, `touchSession`, `destroySession` |
| `temp.ts` | `setTemp`, `getTemp`, `consumeTemp` (one-time values), `incrementTemp` (rate-limit counter) |
| `health.ts` | `redisStatus(deep)` — used by `/api/health` |

Design rules: without credentials every helper is a safe no-op (`cached()` simply calls its loader), and Redis errors never break a request. To enable it: create a database (Vercel → Storage → Upstash, or console.upstash.com), set the two credential variables, then wrap a repository function, e.g.

```ts
// src/lib/data/repository.ts
import { cached } from '@/lib/redis'
export const listPosts = () => cached(['posts', 'list'], loadPostsFromDb, { ttl: 600 })
```

## SEO

- Per-page `<title>`, description, canonical, Open Graph and Twitter tags (`buildMetadata`), with a `%s · ঝিলম গুপ্ত` title template.
- JSON-LD: `WebSite` + `Person` site-wide; `BlogPosting` + `BreadcrumbList` on each article.
- `sitemap.xml` (static routes + every post), `robots.txt` (production-only indexing), web manifest, favicon, and a generated Open Graph image.
- `lang="bn"`, semantic landmarks, skip link, and a `<noscript>` fallback so scroll-reveal never hides content.

## Notes / next steps

- Fonts load from Google Fonts via a `<link>` in `app/layout.tsx`. For fully self-hosted fonts, switch to `next/font/google` (it downloads at build time on Vercel).
- The generated Open Graph image uses Latin text only (the default OG font has no Bengali glyphs). Replace with a designed 1200×630 image or bundle a Bengali font when ready.
- No Content-Security-Policy header is set yet; basic security headers are in `next.config.ts`. Add a nonce-based CSP once third-party embeds (e.g. YouTube) are added.
- The portrait is an illustrated placeholder (`components/Portrait.tsx`); the video player is a stand-in — embed the real YouTube player in `components/cards/VideoModal.tsx`.
