# Union Properties — Next.js Clone (up.ae)

A faithful recreation of **up.ae** (Union Properties homepage) built with **Next.js 14 (App Router)**.
Same layout, colors, fonts, and section structure. The hero background uses **your supplied video**.

## Run locally

```bash
npm install
npm run dev
```
Open http://localhost:3000

Production build:
```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.js        # fonts + metadata
  page.js          # page composition
  globals.css      # design tokens (colors, buttons, helpers)
  ui.css           # all section styles
components/
  Header.js        # sticky nav (transparent → white on scroll) + mobile menu
  Hero.js          # background VIDEO + rotating serif headline + property search bar
  Welcome.js       # "Welcome To Union Properties" + stats row
  Legacy.js        # 1992–2017 timeline
  LatestProjects.js# Takaya / Mirdad cards
  AvailableUnits.js# property cards (price, specs)
  Communities.js   # Motor City / Green Community / Uptown Mirdif
  DiscoverMotorCity.js # map + stats
  ContactForm.js   # enquiry form (demo)
  Footer.js        # awards + columns + socials
public/
  hero.mp4         # YOUR video (optimized: 4K → 1080p, 124MB → ~4.9MB)
  hero-poster.jpg  # first-frame poster for the video
```

## Design system

- **Brand red:** `#e4002b`  (buttons, prices, accents) — edit in `app/globals.css`
- **Display serif:** Cormorant Garamond (headlines)
- **Body sans:** Figtree (paragraphs / UI)
- Fonts are **self-hosted** via `@fontsource` — no external Google Fonts call, works offline.

## Replacing the hero video

Drop a new file at `public/hero.mp4` (and optionally update `public/hero-poster.jpg`).
Keep it **1080p, H.264, muted, no audio, `-movflags +faststart`** for fast web loading.

Example (ffmpeg):
```bash
ffmpeg -i source.mp4 -vf "scale=1920:1080" -c:v libx264 -crf 24 -an -movflags +faststart public/hero.mp4
```

## Notes

- Section imagery uses styled gradient placeholders (brand-matched). Swap these for real
  images/renders by setting a `background-image` on the relevant `.proj-*`, `.u*`, `.c*`
  classes in `app/ui.css`, or add `<img>` elements inside the cards.
- The contact form is a front-end demo (no backend wired). Connect it to your API / email service.
- Text content mirrors the reference site for layout fidelity — replace with the client's final copy.
