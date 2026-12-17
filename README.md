# Hall of Residence Digital Portal

An animated, responsive, 3D-enhanced web portal for a university Hall of Residence, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## Features

- **Editorial 3D and Motion Experience**
  - Full-bleed **Hall Heritage Hero** with scroll-linked parallax and kinetic typography band.
  - **3D Perspective Coverflow Carousel** for upcoming events and hall moments.
  - **Asymmetric 3D Bento Hub** with an interactive **180-degree Flip Heritage Card**.
  - **Four Pillars 3D Fanned Photo Stack** (`Heritage`, `Illumination`, `Sports & GC`, `Tech & Alumni`).
  - Animated SVG and Aurora section backdrops (`aurora-waves`, `topography`, `orbital-rings`, `dot-lattice`, `sunburst-rays`, `colonnade-arches`) with `prefers-reduced-motion` support.
  - **Scroll-Triggered Header Transformation**: Smoothly transitions from warm Pastel Beige and Ceramic Yellow to **Black and Gold** as you scroll past the hero banner on any page.
- **Complete Multi-Page Architecture**
  - **Home (`/`)**: Heritage overview, 3D showcase, notices marquee, maintenance and emergency contacts, achievements, officials, and auto-rotating Alumni Talk carousel.
  - **Events and Activities (`/events`)**: Category filters (`Upcoming`, `Sports`, `Cultural`, `Workshops`, `Competitions`, `Festivals`), interactive registration modal, and event results.
  - **Magazine Services (`/magazine`)**: *The Crescograph* digital magazine reader, submission form for residents and alumni, and past editions archive.
  - **Hall Officials and Council (`/officials`)**: Current Hall Officials, Elected Hall Council directory, and searchable Former Hall Council archive.
  - **Hall Achievements (`/achievements`)**: Animated counters, category filters (`GC Achievements`, `Open IIT`, `Competition Winners`, `Awards`, `Notable Alumni`, `Hall-Level`), and medal badges.
  - **Gallery (`/gallery`)**: Filterable visual archive (`Illumination`, `GC Events`, `Social & Cultural`, `Memories`, `Randoms`) with full-screen lightbox.
  - **Resident Services (`/services`)**: Common/Interaction room booking, guest/visitor registration, leave/outing register, hall feedback, and 24x7 emergency contacts.
  - **Boarder and Admin Portal (`/portal`)**: Institute email/roll-number login UI with Resident and Council Admin demo views, maintenance ticket tracking, room allocation details, and notice publishing.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Cormorant Garamond, Inter, JetBrains Mono

---

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── page.tsx              # Homepage
│   │   ├── template.tsx          # 3D route transitions and scroll progress bar
│   │   ├── layout.tsx            # Root layout and Google Fonts
│   │   ├── globals.css           # Theme tokens, aurora and elevation styles
│   │   ├── events/page.tsx       # Events and registrations
│   │   ├── magazine/page.tsx     # Digital magazine and submissions
│   │   ├── officials/page.tsx    # Hall officials and council archive
│   │   ├── achievements/page.tsx # Hall achievements and honours
│   │   ├── gallery/page.tsx      # Filterable gallery and lightbox
│   │   ├── services/page.tsx     # Resident services and emergency contacts
│   │   └── portal/page.tsx       # Boarder and Council Admin portal
│   ├── components/
│   │   ├── Navbar.tsx            # Sticky responsive header with Black-Gold scroll shift
│   │   ├── Footer.tsx            # Site footer
│   │   ├── MotionPrimitives.tsx  # TiltCard3D, MagneticButton, FadeIn, StaggerGrid, PageHeader
│   │   ├── SectionBackdrop.tsx   # Animated SVG and aurora section backdrops
│   │   ├── Showcase3DCarousel.tsx# 3D Coverflow carousel
│   │   └── HallCube3D.tsx        # 3D Fanned Photo Stack (Four Pillars)
│   └── data/
│       └── hallData.ts           # Centralized hallConfig and structured data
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

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Customization

Update `hallConfig` and data arrays in `src/data/hallData.ts` to customize the hall name, motto, contact details, notices, events, magazine pieces, gallery photos, and council directory.
