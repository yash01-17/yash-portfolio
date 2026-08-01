# Yash Gajare — Video Editor Portfolio (Next.js)

Converted from the original static HTML/CSS/JS portfolio to **Next.js 14 (App Router)** + TypeScript + React.

## Features preserved

- Dark cinematic theme with gold accents
- Loading screen
- Scroll progress bar
- Sticky nav with hide-on-scroll + mobile hamburger
- Custom cursor (desktop)
- Particle canvas background
- Typing hero animation
- Animated counters
- Scroll reveal animations
- Skill / project filters
- Contact form with validation + toast
- Copy-email
- Back-to-top button
- Gallery modal (Instagram reels)

## Getting started

```bash
cd yash-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
yash-portfolio/
├── app/
│   ├── globals.css      # Combined style.css + responsive.css
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Entry → Portfolio client component
├── components/          # All UI sections (client components)
├── lib/
│   └── useScrollReveal.ts
├── public/
│   └── Image-124.jpg    # Profile photo
├── package.json
├── next.config.js
└── tsconfig.json
```

## Notes

- Tool logos use emoji placeholders (original base64 images were very large). Replace with real icons if desired.
- Contact form simulates send (no backend). Wire to an API route or service as needed.
- Gallery opens via `window.dispatchEvent(new CustomEvent('open-gallery', { detail: 'reels' }))` if you add tab buttons later.
