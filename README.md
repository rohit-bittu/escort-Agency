<<<<<<< HEAD
# Modelo — Modeling Agency (Next.js, Multi-Page)

A multi-page modeling agency website inspired by the Colorlib "Modelo" template,
built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**.
All copy, layout code, and imagery sourcing are original.

## Pages

| Route        | Description                                                        |
|--------------|---------------------------------------------------------------------|
| `/`          | Landing page: hero slider, marquee, about teaser, services, a small talent preview, stats, testimonials, CTA |
| `/about`     | Full agency story, milestones/timeline, stats, testimonials         |
| `/gallery`   | Full talent gallery — filter by Editorial / Runway / Commercial / Beauty, click any photo to open a full-screen lightbox with next/prev navigation |
| `/services`  | Full services list + CTA                                            |
| `/journal`   | Blog / news grid                                                    |
| `/contact`   | Booking / contact form + agency details                             |

Navbar and Footer are shared across all pages via `app/layout.tsx`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: images are served live from `images.unsplash.com`, and Google Fonts
> (Playfair Display, Inter) are fetched at build/dev time — both require an
> internet connection. Swap the URLs in `lib/data.ts` for your own photography
> before shipping to production. The gallery currently ships with 28 sample
> entries across 4 categories — add as many as you like, same shape.

## Stack

- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Framer Motion (page transitions, filter/layout animations, lightbox)
- lucide-react icons

## Project Structure

```
app/
  layout.tsx         – fonts, metadata, global Navbar + Footer
  page.tsx            – home / landing page
  about/page.tsx        – about page
  gallery/page.tsx       – full gallery page
  services/page.tsx      – services page
  journal/page.tsx       – journal/blog page
  contact/page.tsx       – contact page
  globals.css            – Tailwind layers + custom utilities
components/           – one component per section (shared across pages)
lib/data.ts              – all editable site content (nav, gallery items, services, etc.)
```

To edit copy, images, stats, services, testimonials, or add more gallery
entries, edit `lib/data.ts` — nothing else needs to change.
=======
# escort-Agency
>>>>>>> 35036247b4990c82ba3fcebbe976086a5f61f2cd
