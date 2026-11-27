# Nicholas Escosar — Immersive Developer Portfolio

A first-person POV portfolio: the visitor sits in a futuristic café looking at an HP Victus laptop,
and the portfolio runs **on the laptop's real screen**.

**Stack:** Next.js 15 · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Lucide icons
(fonts bundled via `@fontsource`, so the build needs no network access to Google Fonts).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy to Vercel
Push to GitHub → "Add New Project" on vercel.com → import the repo. Framework preset **Next.js** is
detected automatically; no environment variables are needed.

## Where to edit things

| What | File |
| --- | --- |
| Your name, roles, email, social links, projects, About text, skills, coffee pop-up text | `src/config/site.ts` |
| Laptop-screen corners, virtual screen size, look-around & focus-zoom settings, coffee hotspot position | `src/config/scene.ts` |
| The café photo (keep the same composition and size, or re-calibrate) | `public/images/cafe.webp` |

Anything still unfilled is shown with an amber **PLACEHOLDER** tag (or a disabled link) so nothing
made-up appears as fact. Set `email` in `site.ts` and the contact form starts opening your mail app.

## How the screen is attached to the photo
1. `SCREEN_CORNERS` holds the four corners of the laptop's display, measured in pixels of the original photo.
2. `src/lib/homography.ts` solves the projective transform from a 960×540 "virtual display" onto those
   four corners and emits a CSS `matrix3d(...)`.
3. The photo and the screen live inside **one** scaled element, so zoom, look-around and resizing can
   never shift the screen relative to the photo. The screen is opaque and clipped to the display, which
   completely hides the website that was already printed in the original photo.

**If you swap the photo or the alignment is off:** open the site with `?calibrate` — the screen turns
semi-transparent and a pink outline with coordinates is drawn. Adjust `SCREEN_CORNERS` until it hugs the display.

## Features
Home / Projects / About / Contact tabs (deep-link with `/#projects`) · mouse look-around camera with slight head-turn tilt and idle sway (look down to see the keyboard) · hover the iced Americano for details ·
**Focus screen** zoom (Esc to exit) · café ambience toggle (generated with Web Audio, no files) ·
reduced-motion support · intentional full-width mobile/portrait layout.

## Laptop spec card & camera pose

- Edit the laptop card in `src/config/site.ts` → `laptop` (name, RAM, CPU, GPU). Values marked `placeholder: true` show dimmed until you replace them.
- Card/marker positions: `LAPTOP_PANEL` (and `LAPTOP_PANEL_WIDE` for ultra-wide screens) in `src/config/scene.ts`.
- Both cards use the shared `src/components/Hotspot.tsx`, so they look and behave identically and work independently.
- Starting camera pose (keyboard visible on load): `LOOK.restDown`, `LOOK.restTiltDeg` in `src/config/scene.ts`. Lower `restDown` to show more of the café, raise it for more keyboard.
