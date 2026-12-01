# borja.dev — portfolio

Personal portfolio of Borja Rodríguez Castillo, Junior Java Developer based in Alaquàs (Valencia).

Live site: https://portfolio-borja-ten.vercel.app/

## Stack

- Next.js (App Router) with React and TypeScript
- Plain CSS in `src/app/globals.css` (Tailwind preflight only)
- Deployed on Vercel, with Vercel Analytics

## Structure

```
src/
├── app/
│   ├── components/        # One component per page section
│   ├── globals.css        # Design tokens and all styles
│   ├── layout.tsx         # Metadata (title, description, Open Graph)
│   ├── opengraph-image.tsx# Generated 1200×630 share image
│   ├── robots.ts
│   ├── sitemap.ts
│   └── page.tsx           # Section order
└── lib/
    ├── projects.ts        # Project cards content
    └── site.ts            # Site URL, CV paths and contact links
public/
├── Borja_Rodriguez_CV.pdf     # Spanish CV
└── Borja_Rodriguez_CV_EN.pdf  # English CV
```

The old CV URL `/Borja_Rodriguez_CV_2026.pdf` redirects to the current one (see `next.config.ts`).

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```
