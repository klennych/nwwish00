# To Kanmani, From My Heart — 2026 → 2027

An extraordinary, mobile-responsive, multi-page cinematic New Year archive and celebration dedicated to Kanmani — built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **Three.js**, **Web Audio API**, and a **dual-mode backend** (SQLite + local disk media streaming out of the box, or **Firebase Auth + Firestore + Firebase Storage**).

---

## Pages & Experience Flow

1. **`/` → `/welcome`** (`src/app/welcome/page.tsx`)
   - Dark opening sequence fading into a Three.js celestial aurora & starfield (`StarfieldCanvas`), revealing `"Hey Kanmani..."` and `"Before this year ends, I have something special to tell you."` with a cinematic transition into `/2026`.
2. **`/2026`** (`src/app/2026/page.tsx`)
   - `"THE YEAR THAT BECAME A MEMORY"` — dynamically calculated Jan–Dec 2026 calendar (`buildYearCalendar` in `src/lib/dates.ts`), highlighting **Sunday, December 27, 2026** (Last Sunday Morning) and **December 31, 2026** (Final Morning & Final Evening), plus admin-managed 2026 milestones with photos/videos.
3. **`/memories`** (`src/app/memories/page.tsx`)
   - `"EVERY MOMENT HAS A STORY"` — album filtering, **3D Photo Cards**, **Floating Polaroids**, **Chronological 2026 Timeline**, full-screen lightbox viewer with zoom, and HTTP Range-streamed video playback.
4. **`/my-words`** (`src/app/my-words/page.tsx`)
   - `"THINGS I MAY NOT SAY EVERY DAY"` — long, heartfelt Telugu-style English paragraphs with typing animation, Replay/Reveal All controls, and an interactive sealed handwritten letter reveal.
5. **`/countdown`** (`src/app/countdown/page.tsx`)
   - `"ONE LAST MOMENT BEFORE 2027"` — synchronized via `/api/time` to `2027-01-01 00:00:00` (`Asia/Kolkata`), drifting midnight clouds, explicit Play/Pause music controls, and automatic transition to `/celebration` the moment the clock hits zero.
6. **`/celebration`** (`src/app/celebration/page.tsx`) — **Locked Until Midnight**
   - Automatically remains sealed before midnight (`2027 Reveals When the Countdown Ends`) unless previewed by an authenticated admin.
   - At midnight (or in Admin Preview): blackout → golden bloom → **Three.js 3D Instanced Paper Sky Lanterns** (`src/components/Lanterns3DScene.tsx`) → transparent fireworks overlay + **real-time Web Audio API firecracker & explosion sound** (`src/lib/fireworkAudio.ts`) → `"HAPPY NEW YEAR 2027"` → floating keepsake/memory frames → **2027 Wishes** → `"REPLAY OUR NEW YEAR MOMENT"`.

---

## Protected Administrator Studio (`/admin`)

- Sign in at **`/admin/login`** using your server-configured credentials in `.env.local` (default: username `baby`, password `1234`, hashed with `crypto.scryptSync` and protected with HMAC-SHA256 HTTP-only session cookies).
- **Modules inside `/admin`**:
  - **Overview**: Live media/timeline counts + **Page-by-Page Visual Directory** displaying every page's current matter and image thumbnails.
  - **Content & Words**: Edit page titles, subtitles, stories, Telugu-style English paragraphs (add/remove/reorder), handwritten letter, and typography styles.
  - **Media & Albums**: Upload photos/videos, create/delete albums, edit captions/dates, **Change** (replace) files, **Hide / Show** items from `/memories`, reorder, or delete.
  - **2026 Timeline**: Add important 2026 dates, full matter/stories, tags, and attached photos/videos.
  - **Music**: Upload background audio tracks (`.mp3`, `.wav`, `.ogg`, `.m4a`), set default track, toggle music availability, and adjust default volume.
  - **Celebration**: Edit `"HAPPY NEW YEAR 2027"` messages, **2027 Wishes**, fireworks intensity, 3D lantern count/speed, optional custom video backdrop, target ISO timestamp, and timezone.
  - **Website & Security**: Change website title, theme preset, animation level, **Preview Draft Changes** (lets you test `/celebration` before midnight), **Publish Changes Live**, and update your admin password.

---

## PWA Icons, Manifest & Metadata

- `src/app/favicon.ico` & `src/app/icon.svg`: Custom midnight-blue & metallic-gold glowing sky lantern icons.
- `src/app/apple-icon.tsx`: Dynamic `180×180` Apple Touch Icon (`ImageResponse`).
- `public/icons/icon-192.png` & `public/icons/icon-512.png`: PWA launcher icons.
- `src/app/manifest.ts`: Web App Manifest (`/manifest.webmanifest`) for home-screen installability.
- `src/app/opengraph-image.tsx`: Social link preview image (`1200×630`).
- `src/app/robots.ts`: Blocks `/admin` and `/api/` from crawler indexing.

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or `http://localhost:3000/admin`).

## Environment Variables & Firebase Setup

Copy `.env.example` to `.env.local`:
- **Local Mode (Out of the Box)**: Runs on Node's built-in `node:sqlite` (`data/nwwish.db`) + local disk media streaming (`data/uploads/` via `/api/media/[filename]`).
- **Firebase Client SDK**: Configured in `src/lib/firebaseClient.ts` via `NEXT_PUBLIC_FIREBASE_*` environment variables (initializes App, Auth, Firestore, Storage, and browser-safe Analytics).
- **Cloud Firestore & Storage Mode**: Add `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, and `FIREBASE_STORAGE_BUCKET` to `.env.local` (server-only, never exposed to client bundles), and publish `firestore.rules` and `storage.rules` in Firebase Console (or deploy with `firebase deploy --only firestore:rules,storage`).

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript type check
