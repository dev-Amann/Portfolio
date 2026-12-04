# Aman Singh — Portfolio

Personal multipage developer portfolio built with [Astro](https://astro.build/) and vanilla CSS. Designed with a Light editorial theme by default, an instant Dark mode toggle, and zero third-party UI frameworks.

Live URL: [amann-singh.vercel.app](https://amann-singh.vercel.app)

## Features

- **Multipage Architecture**: Separate static routes for `/`, `/work`, `/work/[slug]`, `/about`, `/contact`, and `/404`.
- **Light & Dark Theme Toggle**: Defaults to Light mode (`#F7F5F0`) and switches to Dark mode (`#121211`) with `localStorage` persistence and no flash between page navigations.
- **Responsive Layout**: Single-row mobile header with an accessible hamburger menu drawer, fluid typography, and adaptive grids for mobile, tablet, and desktop.
- **Markdown Project Collection**: Case studies under `src/content/projects/` validated with Astro Content Collections and `zod`.
- **Direct Contact Form**: Supports Web3Forms submission (`web3formsKey` in `src/data/site.ts`) with a `mailto:` fallback, clipboard email copy, and a `botcheck` honeypot.
- **SEO & Discovery**: Canonical URLs, Open Graph / Twitter metadata, JSON-LD `Person` schema, `robots.txt`, generated `/sitemap.xml`, `/llms.txt`, and `/.well-known/ai-catalog.json`.

## Tech Stack

- **Framework**: Astro 7
- **Styling**: Vanilla CSS with CSS custom properties (`src/styles/tokens.css`, `src/styles/global.css`)
- **Content**: Astro Content Layer (`glob` loader + Markdown)
- **Hosting**: Vercel (`vercel.json` security & cache headers)

## Project Structure

```text
├── public/
│   ├── .well-known/
│   │   └── ai-catalog.json
│   ├── favicon.svg
│   ├── llms.txt
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   └── Header.astro
│   ├── content/
│   │   └── projects/
│   │       └── skill-career-recommendation-portal.md
│   ├── data/
│   │   └── site.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── work/
│   │   │   ├── [slug].astro
│   │   │   └── index.astro
│   │   ├── 404.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── index.astro
│   │   └── sitemap.xml.ts
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   └── content.config.ts
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── vercel.json
```

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production output locally:

```bash
npm run build
npm run preview
```

## Updating Content

- **Profile, education, skills, certifications, email & links**: Edit `src/data/site.ts`.
- **Resume PDF**: Place `aman-singh-resume.pdf` inside `public/` and set `resumePath: '/aman-singh-resume.pdf'` in `src/data/site.ts`.
- **Projects**: Edit or add `.md` files in `src/content/projects/`.
