# DZ DISCOVER
**Algeria. Beyond the expected.**

An independent travel discovery and trip-planning platform built with Next.js, TypeScript, Tailwind CSS, Three.js, GSAP ScrollTrigger, Leaflet and optional Supabase Auth/PostgreSQL. English, French and Arabic navigation, with RTL support.

![DZ Discover V3 homepage](docs/home-v3.png)

![Journey composer](docs/journey-v3.png)

[Explore](docs/explore-v3.png) · [Interactive atlas](docs/atlas-v3.png) · [Mobile](docs/mobile-v3.png) · [Trip pocket](docs/trip-pocket-v3.png) · [Test results](docs/TEST-RESULTS.md)

## What works

- A product-first homepage with interactive landscape selection, still photography, original editorial typography, kinetic pointer-responsive actions and no search, video or autoplay.
- A 15-destination guide, including Djurdjura's UNESCO biosphere reserve; 14 authentic licensed photographs, with named attributions; real destination pages, landscape categories, regional/wilaya filtering and accent-insensitive search.
- A travel discovery grid with photographic hover depth, favorite actions, direct links and buttons to add or remove places from your trip; a persistent trip pocket for inspecting and editing selected places.
- A responsive, lazy-loaded Three.js atlas using Natural Earth's generalized boundary data, real coordinate markers, selectable northern/Saharan views, rotation and a synchronized photographic inspector. Scene falls back to Leaflet on mobile, WebGL failure or reduced motion. No measured terrain depth or live road navigation.
- A journey composer with three genuine itinerary presets, duration and group-size controls, generated route previews, calculated illustrative DZD costs and a link into the complete planner.
- Full planner: 1–21 days, 1–12 travelers, interests, starting destination, manual selections, pace, accessible drag/reorder, straight-line distances, editable cost assumptions, save, share configuration and print.
- Persistence for favorites, picked places and itineraries using browser-local storage in the default demo.
- Culture and heritage articles linked to factual sources; a directory of 69 wilayas (no claim that generalized atlas boundaries show the wilaya boundaries).
- Optional Supabase accounts and user-owned itinerary/favorite synchronization with RLS migrations.

## Design direction

The Mount Bromo travel-design reference on Dribbble, Switzerland Tourism, and New Zealand's official tourism guide informed the emphasis on real photography and discovery workflows. The layout and implementation are original. The homepage prioritizes actions and immediately usable product features instead of an autoplaying or cinematic landing page. Motion responds to selection, exploration, pointer interaction and itinerary composition. No external photo runtime requests are needed, and controls remain available without WebGL.

## Run locally

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The demo works without an account or API keys.

```bash
npm run typecheck
npm test
npm run build
npm start
```

Run commands in the extracted folder that directly contains `package.json` and `package-lock.json`.

To run the optional browser smoke tests after building:

```bash
npx playwright install chromium
npm run test:browser
```

The build exports a static site into `out/`. The included tiny local server serves it without additional dependencies.

## Suggested Vercel deployment

1. Push this directory to a new GitHub repository named `dz-discover`.
2. Import that repository in Vercel. Select Next.js, Node.js 24, and `npm run build`. The project is configured for static export.
3. Initially deploy without environment variables for the local guest demo. Enable optional cloud accounts by adding the public Supabase URL and anon/publishable key.
4. Redeploy and verify search, favorites, planner, maps and direct destination URLs.
5. Set `NEXT_PUBLIC_SITE_URL` to the actual production origin for canonical social metadata / sitemap and rebuild.

Do not commit a service-role key, database password, or other private secrets.

## Database (optional)

Create a new Supabase project. Run `supabase/migrations/001_initial.sql` using SQL Editor or Supabase CLI. Copy `.env.example` to `.env.local` and set the project's public URL and anon/publishable key. In Supabase Auth configure the site URL and permitted redirect URL `/account/`. Configure email authentication and test confirmation/redirect behavior before enabling accounts in production.

The migration defines ownership-protected profiles, favorites and itineraries. The curated destination catalogue is version-controlled rather than a live CMS. Never add service-role keys to the client. Supabase authentication and RLS have not been tested against a live project.

## Architecture

- `app/`: static-exported pages and dynamic destination templates.
- `components/`: navigation, motion, interactive Three.js atlas, Leaflet map, photo tiles, trip pocket, journey composer and state provider.
- `lib/catalog.ts`: curated factual records and wilaya directory.
- `lib/planner.ts`: deterministic route heuristic, budget calculator, reorder logic.
- `lib/journeys.ts`: localized journey presets using the same planner engine.
- `lib/i18n.ts`: core navigation, headline and filter translations.
- `data/photos.json`: detailed credits and licenses.
- `public/`: WebP photographs, local fonts and generalized map geometry.
- `supabase/migrations/`: optional user-owned persistence schema.
- `tests/`, `.github/workflows/ci.yml`: automated checks and CI.

## Limitations / next iteration

This is the third design release, not a fully populated national tourism service. 15 destinations are curated, so many wilayas have no guides yet. Six destinations have no dedicated licensed photograph yet and display explicitly labeled placeholders. Maps show country-level boundaries and points, not wilaya polygons, clustering or live road routes. Three-dimensional depth and coloring are cartographic styling, not measured terrain elevation. The 3D map uses Three.js directly rather than adding React Three Fiber or Drei; this keeps the rendering lifecycle explicit and avoids extra runtime dependencies. Straight-line distances and budget estimates are illustrative. No real-time travel conditions, provider pricing or bookings. French and Arabic localization is incomplete for detailed controls, culture articles and activity names. Cloud authentication, recovery and cross-account RLS verification require a provisioned Supabase project. A fully database-driven catalogue, admin CMS, accommodation catalogue, complete cuisine coverage and reviews are future work. No live Vercel or GitHub deployment is claimed in this package.

## Attribution

Photographs are individually attributed in `data/photos.json` and the site's image credits page. Original photographs are CC BY-SA 2.0/3.0/4.0 or public domain; derivative WebP resizings retain the original applicable license. Natural Earth map data is public domain. Local Cormorant Garamond and DM Sans fonts are distributed with OFL licenses. Destination records link to supporting sources, including UNESCO World Heritage.
