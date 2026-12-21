# Hall of Residence Digital Portal

An animated, responsive web portal and resident operations backend for a university Hall of Residence, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Supabase / Local JSON Persistence**.

---

## Features

- **Editorial Motion and Backdrop System**
  - Full-bleed **Hall Heritage Hero** with scroll-linked parallax and kinetic typography band.
  - **Auto-Rotating Showcase Carousel** for featured hall moments with edge navigation arrows.
  - **Four Pillars Fanned Photo Stack** (`Heritage`, `Illumination`, `Sports & GC`, `Tech & Alumni`) with automatic fade transitions.
  - Animated SVG and Aurora section backdrops (`aurora-waves`, `topography`, `orbital-rings`, `dot-lattice`, `sunburst-rays`, `colonnade-arches`) with `prefers-reduced-motion` support.
  - **Scroll-Triggered Header Transformation**: Smoothly transitions from warm Pastel Beige and Ceramic Yellow to **Black and Gold** after scrolling past the hero banner on each page.
- **Complete Multi-Page Architecture**
  - **Home (`/`)**: Heritage overview, showcase carousel, Four Pillars stack, hall achievements, leadership preview, and auto-rotating Alumni Talk carousel.
  - **Events and Activities (`/events`)**: Category filters (`Upcoming`, `Sports`, `Cultural`, `Workshops`, `Competitions`, `Festivals`), full event details modal, and login-gated registration flow backed by `/api/events/register`.
  - **Digital Magazine (`/magazine` and `/magazine/[volume]`)**: Featured story carousel, per-volume archive pages, interactive reader modal with page-turn transitions, PDF export, and editorial submission popup backed by `/api/magazine/submit`.
  - **Hall Officials and Council (`/officials`)**: 4-column directories for Hall Wardens and the Elected Hall Council alongside a searchable Former Hall Council archive.
  - **Hall Achievements (`/achievements`)**: Animated counters, category filters (`GC Achievements`, `Open IIT`, `Competition Winners`, `Awards`, `Notable Alumni`, `Hall-Level`), and visual cards.
  - **Gallery (`/gallery` and `/gallery/[id]`)**: Album showcase linking to photo-only album subpages with an image lightbox viewer and keyboard/arrow slide transitions.
  - **Resident Services (`/services`)**: Common/Interaction room booking, guest/visitor registration, leave/outing register, hall feedback persisted via `/api/services`, and 24x7 emergency contacts.
  - **Boarder and Admin Portal (`/portal`)**: Full-bleed hall backdrop login with HMAC-signed session cookies, dark-walnut Boarder Profile card with editable contact & emergency details, **Mess Menu** modal, **Register for Event** shortcut, clickable **Hall Announcements** with `NEW` tags and attachment previews, fixed scrollable **Maintenance Tickets**, and Council Admin notice/ticket management.
  - **My Activity Hub (`/portal/activity` and Subpages)**: Personalized resident records pulled from `/api/activity`, with dedicated **Show All** pages for registered events (`/portal/activity/events`), published & submitted magazine works (`/portal/activity/magazine`), and service/leave logs (`/portal/activity/services`).

---

## Backend & Persistence

The backend runs via Next.js App Router Route Handlers (`src/app/api/*`) and supports two storage modes out of the box:

1. **Local JSON Storage (Default Zero-Config Mode):** Automatically creates and persists data to `.data/hall-db.json` for local development and quick deployments.
2. **Supabase Postgres (Free-Tier Cloud Mode):** Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` and run `supabase/schema.sql`.

### API Endpoints

- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`: Session cookie authentication and role checks (`resident` vs `admin`).
- `GET /api/notices`, `POST /api/notices`: Hall announcements feed and admin notice publishing.
- `GET /api/tickets`, `POST /api/tickets`, `PATCH /api/tickets/[id]`: Maintenance ticket creation and status updates.
- `POST /api/events/register`: Authenticated event registration.
- `POST /api/magazine/submit`: Editorial piece and media metadata submissions.
- `POST /api/services`: Facility bookings, guest passes, leave entries, and hall feedback.
- `POST /api/room-change`: Room reallocation request logging.
- `GET /api/activity`: Aggregated event registrations, magazine works, maintenance complaints, and service records for the active resident.
- `GET /api/health`: Service health check.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Cormorant Garamond, Inter, JetBrains Mono
- **Database & Auth:** Supabase REST / Local JSON Store, HMAC-SHA256 HTTP-only Session Cookies

---

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── page.tsx                        # Homepage
│   │   ├── template.tsx                    # Route transitions and scroll progress bar
│   │   ├── layout.tsx                      # Root layout and Google Fonts
│   │   ├── not-found.tsx                   # Custom 404 page
│   │   ├── globals.css                     # Theme tokens, aurora and elevation styles
│   │   ├── events/page.tsx                 # Events and registrations
│   │   ├── magazine/
│   │   │   ├── page.tsx                    # Featured stories, volumes, and submission popup
│   │   │   └── [volume]/page.tsx           # Per-volume reader and PDF export
│   │   ├── officials/page.tsx              # Hall officials and council archive
│   │   ├── achievements/page.tsx           # Hall achievements and honours
│   │   ├── gallery/
│   │   │   ├── page.tsx                    # Album index
│   │   │   └── [id]/page.tsx               # Album photo grid and lightbox viewer
│   │   ├── services/page.tsx               # Resident services and emergency contacts
│   │   ├── portal/
│   │   │   ├── page.tsx                    # Boarder login, profile, mess menu, notices, tickets
│   │   │   └── activity/
│   │   │       ├── page.tsx                # My Activity summary hub
│   │   │       ├── events/page.tsx         # Registered events full view
│   │   │       ├── magazine/page.tsx       # Published & submitted works full view
│   │   │       └── services/page.tsx       # Service & leave logs full view
│   │   └── api/                            # REST Route Handlers
│   ├── components/
│   │   ├── Navbar.tsx                      # Sticky responsive header with overlay mobile drawer
│   │   ├── Footer.tsx                      # Site footer
│   │   ├── MotionPrimitives.tsx            # FadeIn, StaggerGrid, PageHeader, counters
│   │   ├── SectionBackdrop.tsx             # Animated SVG and aurora section backdrops
│   │   ├── Showcase3DCarousel.tsx          # Auto-rotating showcase carousel
│   │   └── HallCube3D.tsx                  # Four Pillars auto-fading card stack
│   ├── lib/
│   │   ├── auth.ts                         # Session signing and cookie verification
│   │   └── store.ts                        # Supabase / local JSON persistence adapter
│   └── data/
│       └── hallData.ts                     # Centralized hallConfig and structured data
├── supabase/
│   └── schema.sql                          # Postgres schema for Supabase deployment
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure environment variables
cp .env.example .env.local

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type Check & Production Build

```bash
npx tsc --noEmit
npm run build
npm start
```

### Run with Docker

```bash
# Build and start the containerized app on port 3000
docker compose up --build -d

# Stop the container
docker compose down
```

---

## Customization

Update `hallConfig` and data arrays in `src/data/hallData.ts` to customize the hall name, motto, contact details, notices, events, magazine pieces, gallery photos, and council directory.
