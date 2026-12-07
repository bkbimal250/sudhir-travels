# No.1 Tour & Travels — Domestic India Travel Website

Frontend-only Next.js (App Router) travel portal for **No.1 Tour & Travels** (`Ranchi, Jharkhand, India`, operated by **MSR Management**), focused exclusively on **All-India domestic tourism**.

- **20 curated domestic tour packages** (`19` fixed domestic circuits + `1` customizable All-India package: *Apni Pasand Ka India Tour*).
- **36 Indian State & Union Territory destination guides** (`28` States + `8` Union Territories).
- **Direct WhatsApp & Click-to-Call enquiry workflow** with Zod validation, live WhatsApp preview formatting, and a 4-step Custom Tour Planner — with zero fabricated booking engine, pricing, or payment claims.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) |
| Styling & Themes | Tailwind CSS v4 (`@tailwindcss/postcss`), two persisted themes (*Incredible India* light / *Royal Midnight* dark) |
| UI Primitives | Radix UI Dialog & Slot, `class-variance-authority`, `lucide-react` |
| Forms & Validation | `react-hook-form`, `@hookform/resolvers`, `zod` |
| Maps & Media | `next/image` (static local imports), Leaflet (dynamically loaded client-side), `embla-carousel-react`, `yet-another-react-lightbox` (lazy loaded) |
| Motion | `motion` wrapped in `<MotionConfig reducedMotion="user">` |

---

## Prerequisites & Installation

- **Node.js**: v20+ recommended (works with `npm` or `bun`)
- **Port**: Dev and production servers bind to `0.0.0.0:3000`.

```bash
# 1. Install dependencies
npm install

# 2. Create local environment file from example
cp .env.example .env.local
```

---

## Local Development

```bash
# Run Next.js development server on port 3000
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Build, Type-Checking & Deployment

```bash
# Run strict TypeScript type-checking
npm run lint

# Build production bundle
npm run build

# Start production server on port 3000
npm run start
```

### Deployment Checklist

1. Set `APP_URL` (and optionally `NEXT_PUBLIC_SITE_URL`) to your canonical HTTPS domain (e.g. `https://no1tourandtravels.in`) so `src/app/sitemap.ts`, `src/app/robots.ts`, Open Graph tags, and JSON-LD schemas resolve canonical URLs correctly.
2. Keep `NEXT_PUBLIC_DATA_SOURCE_MODE="local-catalog"` and `NEXT_PUBLIC_API_BASE_URL=""` until a live backend server is ready (see [`BACKEND_INTEGRATION.md`](./BACKEND_INTEGRATION.md)).
3. Host on Vercel, Node.js container (Cloud Run / VPS), or any platform supporting Next.js App Router SSR/SSG (`npm run build && npm run start`). Note: `next.config.ts` currently uses `images: { unoptimized: true }` for portable static/container builds.

---

## Folder Structure

```text
├── .env.example                 # Environment variable template (SheetDB URL, desk phone/WhatsApp, SEO, API URL)
├── BACKEND_INTEGRATION.md       # Proposed Express/Fastify REST API & DB architecture (all 13 modules)
├── README.md                    # Project setup, data editing, image replacement & launch checklist
├── SHEETDB_SETUP.md             # Temporary Google Sheets + SheetDB enquiry submission guide & security notes
├── next.config.ts               # Next.js configuration
├── package.json                 # Cleaned Next.js dependency manifest
└── src/
    ├── app/                     # Next.js App Router pages, dynamic routes, sitemap, robots, fallbacks
    │   ├── page.tsx             # Home landing page
    │   ├── tours/               # /tours directory & /tours/[slug] detail pages (SSG)
    │   ├── destinations/        # /destinations directory & /destinations/[slug] State/UT guides
    │   ├── explore-india/       # Interactive India route & zone discovery page
    │   ├── custom-tour/         # 4-step Apni Pasand Ka India Tour planner
    │   ├── *-tours/             # Category landing pages (pilgrimage, heritage, family, etc.)
    │   ├── not-found.tsx        # Branded 404 fallback route
    │   └── error.tsx            # Client route error boundary with retry & desk contact
    ├── assets/images/           # Local bundled photography assets imported statically
    ├── components/
    │   ├── layout/              # SiteHeader (with destination mega-menu) & SiteFooter
    │   ├── providers/           # MotionProvider & ThemeProvider
    │   ├── shared/              # BrandLogo, FloatingContactBar, JsonLd, LazyLightbox, SafeImage, ThemeSwitcher
    │   └── ui/                  # Button, Card, Dialog, Drawer, Heading, Input, Section
    ├── data/
    │   ├── brand.ts             # Business identity, Ranchi HQ, contact phone/WhatsApp, theme metadata
    │   ├── categories.ts        # Category landing page definitions & FAQs
    │   ├── destinations/        # 36 Indian State & UT editorial guides grouped by macro-zone
    │   ├── destinations-atlas.ts# State atlas & landmark directory
    │   ├── homepage.ts          # Hero slides, travel interests, Ranchi departure highlights, FAQs
    │   ├── navigation.ts        # Header links, destination mega-menu & footer columns
    │   └── tours/               # 20 tour package records split by region + media registry
    ├── features/                # Domain UI modules (home, tours, destinations, enquiry, map, gallery, faqs)
    ├── hooks/                   # use-theme hook
    ├── lib/                     # api-config.ts, cn.ts, format.ts, seo.ts, tour-details-adapters.ts, validators.ts
    ├── services/                # Frontend catalog adapters, SheetDB enquiry service (enquiry.service.ts), contracts
    └── types/                   # travel.ts, theme.ts, backend-contracts.ts
```

---

## Modifying Tour Package Data

All **20 tour packages** are stored cleanly in TypeScript modules under `src/data/tours/`:

| File | Contents |
| --- | --- |
| `src/data/tours/north-spiritual.ts` | North India, Himalayas & Spiritual Heartland tours |
| `src/data/tours/west-central-south.ts` | Rajasthan, West, Central & South/Island tours |
| `src/data/tours/east-custom.ts` | Jharkhand, East, Northeast & Custom All-India tour |
| `src/data/tours/index.ts` | Merges and sorts orders `1..20` and enforces `TOUR_PACKAGES.length === 20` |

### Rules when editing tours

1. Preserve unique `id`, `slug`, and sequential `order` (`1` through `20`).
2. Keep `TOUR_PACKAGES.length === 20` if keeping the 20-package catalog contract (or update the invariant in `src/data/tours/index.ts` and copy references if the catalog size changes).
3. Ensure every `tour.slug` referenced in `src/data/navigation.ts`, `src/data/homepage.ts`, `src/data/categories.ts`, `src/data/destinations-atlas.ts`, and `src/data/destinations/*` remains valid.
4. Keep coordinates strictly within India and mark unconfirmed hotel names/timings with `isIllustrative: true` and `pricingStatus: 'On Request'`.

---

## Replacing or Adding Images

All site photography is stored locally in `src/assets/images/` and registered in `src/data/tours/media.ts` using static ES imports so `next/image` automatically infers intrinsic `width` and `height` (preventing Cumulative Layout Shift):

1. Place optimized `.jpg` or `.webp` images (recommended `>= 1400px` wide for heroes, `>= 1000px` wide for cards/galleries, India domestic subjects only) inside `src/assets/images/`.
2. Import the asset in `src/data/tours/media.ts` and bind it inside `TOUR_ASSETS` or directly on a tour's `featuredImage`, `thumbnailImage`, `coverImage`, `gallery` (keep at least 6 gallery items per tour), or a state guide's `heroImage`.
3. Provide accurate, descriptive `alt` text and Indian `location` captions for accessibility and SEO.
4. Every rendered photo uses `SafeImage` (`src/components/shared/SafeImage.tsx`) for fallback safety on broken runtime images.

---

## Future Backend Integration

This codebase includes a complete frontend service abstraction (`src/services/contracts.ts`, `src/lib/api-config.ts`, `src/types/backend-contracts.ts`) ready to connect to a separate **Express.js** or **Fastify** REST API backed by **MongoDB** or **PostgreSQL**.

See **[`BACKEND_INTEGRATION.md`](./BACKEND_INTEGRATION.md)** for full API endpoints, request/response schemas across all 13 operational domains, database mapping guidance, and migration steps.

---

## Demo / Illustrative Data Requiring Business Confirmation

Before launching to live customers, **MSR Management (No.1 Tour & Travels, Ranchi)** must verify and replace the following illustrative/provisional items:

1. **Phone & WhatsApp Number**: Verify `+91 91555 06500` in `src/data/brand.ts` and desk hours (`8:00 AM to 9:00 PM IST`).
2. **Physical Office Address & GST / Registration**: Add verified Ranchi street address, landmark, pin code, GSTIN (if applicable), and official support email in `src/data/brand.ts`, `src/lib/seo.ts`, and footer/contact pages.
3. **Provisional Legal Policies**: Have legal counsel / MSR Management approve and replace the provisional notices on `/booking-terms`, `/privacy-policy`, and `/cancellation-policy`.
4. **Illustrative Hotel Names & Room Tiers**: Hotels listed inside `tour.hotelOptions` are marked *Illustrative* (`isIllustrative: true`); replace with contracted property tie-ups once finalized.
5. **Pricing & Departures**: All packages display `Pricing: On Request` and `Availability: Subject to Confirmation`; live tariffs, GST rules, and dated departure seat counts require backend confirmation.
6. **Photography**: Replace any shared stock/AI-generated destination imagery in `src/assets/images/` with licensed or actual Ranchi/India tour photos as desired.
