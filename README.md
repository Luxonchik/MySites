<div align="center">

# Nikita - Developer Portfolio

### Frontend / Backend developer based in South Korea

A fast, multilingual, animated portfolio built from scratch with the Next.js App Router. No UI kit, no page builder - every section, animation, and layout is hand-built.

<br />

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![next-intl](https://img.shields.io/badge/next--intl-EF4444?style=for-the-badge&logo=i18next&logoColor=white)

![Languages](https://img.shields.io/badge/i18n-EN_/_RU_/_KO-EF4444?style=flat-square)
![Rendering](https://img.shields.io/badge/rendering-static_(SSG)-000000?style=flat-square)
![Dependencies](https://img.shields.io/badge/runtime_deps-3-22c55e?style=flat-square)

</div>

---

## ✨ Highlights

- 🌍 **Trilingual** - English, Russian, and Korean via [next-intl](https://next-intl.dev), with English served at the root (no URL prefix) and a live in-header language switcher.
- ⚡ **Fully static** - every locale is prerendered at build time (SSG). Instant loads, no server on the request path.
- 🎬 **Hand-built motion** - typing hero title, glitch effect, cursor glow, 3D tilt cards, scroll-spy nav, scroll-reveal sections, a tech marquee, animated counters, and a scroll-progress bar. Zero animation libraries.
- 🖼️ **Project gallery** - screenshot carousel with arrows, dots, and touch swipe for projects with multiple images.
- ♿ **Accessibility-aware** - honors `prefers-reduced-motion`, keeps a no-JS fallback for revealed sections, and uses semantic markup with ARIA where it counts.
- 🧱 **Content-driven** - all copy lives in dictionaries, all structure in `lib/content.ts`. Adding a project or translating a string never touches component code.

## 🛠️ Tech stack

| Layer | Choice |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **UI** | React 19, TypeScript |
| **Styling** | Tailwind CSS v4 (CSS-first config, design tokens) |
| **i18n** | next-intl (routing, dictionaries, locale switch) |
| **Icons** | lucide-react + hand-drawn inline SVGs |
| **Tooling** | ESLint 9 |

Only **three** runtime dependencies: `next`, `react`, `next-intl`. Everything visual is written by hand.

## 🌍 Internationalization

Routing is handled in `proxy.ts` (this Next.js version renames the former `middleware.ts`). Locales resolve like this:

| URL | Locale |
| --- | --- |
| `/` | English (default, no prefix) |
| `/ru` | Russian |
| `/ko` | Korean |

Every user-facing string is a key in `messages/{en,ru,ko}.json`. Components never hardcode text.

## 📁 Project structure

```
app/[locale]/          Routes (App Router) - composition only
components/home/        Landing page sections (hero, about, timeline, ...)
components/layout/      Site frame (header, footer, nav)
components/ui/          Reusable pieces (gallery, count-up, marquee, ...)
i18n/                   next-intl config (routing, request, navigation)
messages/               Translation dictionaries (en / ru / ko)
lib/                    Data and content (content.ts)
proxy.ts                Locale routing (formerly middleware.ts)
public/                 Static assets (images, favicon)
```

## 🚀 Getting started

**Prerequisites:** Node 20+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the site
# http://localhost:3000
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## 📦 Deployment

Optimized for [Vercel](https://vercel.com): connect the repository and every push to `main` ships automatically. Any static-friendly host works too, since the site prerenders to static output.

## 📫 Contact

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-Luxonchik-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Luxonchik)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Nikita_Khvan-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nikita-khvan/)
[![Email](https://img.shields.io/badge/Email-khvan.nik@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:khvan.nik@gmail.com)

<sub>Built with Next.js and lots of coffee. Open to first developer roles - Seoul or remote.</sub>

</div>
