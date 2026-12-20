# DevSafe — Build. Secure. Protect.

The official landing page for **DevSafe**, a two-lane engineering agency in Yaoundé, Cameroon focused on **Cybersecurity** and **Software Development** (built with Rust). Built with **SvelteKit** and **Tailwind CSS v3**.

---

## 🚀 Technology Stack

- **Framework:** SvelteKit (latest stable with Runes)
- **Styling:** Tailwind CSS v3 (official Rust Foundation Brand Guide palette: Rust Dark Blue, Rust Orange, Rust Blue, Rust Silver)
- **Icons:** @lucide/svelte (plus custom brand SVGs for GitHub, LinkedIn, WhatsApp, and Rust/Ferris assets)
- **Fonts:** 
  - `IBM Plex Serif` (h1 and section headings)
  - `Inter` (Body text, buttons, card titles)
  - `JetBrains Mono` (Badges, technical tags)
  - All three are self-hosted with Fontsource (`@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `@fontsource/ibm-plex-serif`), imported in `src/routes/+layout.svelte`. There is no Google Fonts request.

---

## ✨ Features

- **Direct Consultation Form:** Custom Web3Forms contact form with preselected lane on service/project detail pages.
- **SEO:** Prerendered static HTML with `Seo.svelte`, JSON-LD (`schema.ts`), `sitemap.xml`, and `robots.txt`.
- **Sticky Navigation:** Minimal header with `Services`, `Work`, `Team`, `Contact`, FR/EN switch, and theme toggle.
- **Two-Lane Showcase & Case Studies:** Unified work section for client systems (**SENDEUR**, **Eventra**, plus NDA projects) and DevSafe's own product (**BookBridge**), with bilingual `/services/[slug]` and `/work/[slug]` pages.
- **Bilingual (English / French):** English lives at `/` and French at `/fr`.
- **Centralized Data Layer:** All copy lives in `src/lib/data/content/`.

---

## 📁 Project Structure

```bash
src/
├── lib/
│   ├── assets/
│   │   ├── devsafe-logo-dark.webp  # DS Gear logo for dark backgrounds
│   │   ├── devsafe-logo-light.webp # DS Gear logo for light backgrounds
│   │   ├── ferris.svg        # Ferris mascot vector
│   │   ├── rust-gear-*.png   # Dark/light Rust gear icon marks
│   │   ├── Founder.jpg       # Portrait for Founder & CEO
│   │   ├── Backend.jpg       # Portrait for Co-Founder & CTO
│   │   ├── Cybersecurity.jpg # Portrait for Cybersecurity Lead
│   │   ├── badges/           # Official Google Play badges (EN/FR)
│   │   └── screens/          # Product screenshots (WebP)
│   ├── components/
│   │   ├── BrandIcon.svelte  # GitHub / LinkedIn / WhatsApp / Medium SVG marks
│   │   ├── CTABanner.svelte  # Featured WhatsApp card + consultation form
│   │   ├── detail/           # Building blocks for service and case-study pages
│   │   ├── Footer.svelte     # Footer links and contact info
│   │   ├── GearWatermark.svelte # Decorative geometric gear SVG watermark
│   │   ├── Hero.svelte       # Two-lane hero with Ferris & Rust gear + proof strip
│   │   ├── HomeFaq.svelte    # Homepage accessible FAQ accordion
│   │   ├── Navbar.svelte     # Responsive sticky header & mobile drawer
│   │   ├── PhoneFrame.svelte      # Device & browser frames for product screenshots
│   │   ├── ProcessAndModels.svelte # 4-step process strip & 3 engagement models
│   │   ├── ProjectCard.svelte     # Single project card with product screenshot
│   │   ├── ProjectShowcase.svelte # Unified selected work section (+ NDA line)
│   │   ├── Seo.svelte        # <svelte:head> meta, canonical, OG, JSON-LD
│   │   ├── Services.svelte   # Two-lane agency grid (Cybersecurity & Software Development)
│   │   ├── StoreBadgeLink.svelte  # Official store badge link wrapper
│   │   ├── Team.svelte       # 3-person team grid with LinkedIn/GitHub/Medium links
│   │   └── WhatsAppFloat.svelte   # Floating WhatsApp quick-reachout pill
│   ├── config/
│   │   └── site.ts           # Site URL, languages, locale helpers
│   ├── data/content/
│   │   ├── en.ts             # English copy (source of truth)
│   │   ├── fr.ts             # French copy, typed as SiteContent
│   │   ├── store.ts          # Google Play badge assets and URLs
│   │   ├── details/          # Service and case-study page copy (en.ts, fr.ts)
│   │   ├── types.ts          # Shared content types
│   │   └── index.ts          # t() / getContent(lang) helpers
│   ├── seo/
│   │   ├── schema.ts         # JSON-LD structured data
│   │   ├── sitemap.ts        # Sitemap XML renderer
│   │   └── sitemap-routes.ts # Static routes + dynamic collections published in the sitemap
│   └── security/
│       ├── header-check.ts      # Pure URL validation, SSRF IP guard & header grading
│       └── header-check.test.ts # Unit tests (node --test)
├── routes/
│   ├── +error.svelte         # Error page (404 / 500)
│   ├── +layout.svelte        # Imports global CSS, preloads fonts & favicon link
│   ├── +layout.ts            # prerender = true for static pages
│   ├── api/security-check/   # Dynamic SSRF-hardened HEAD header checker (prerender = false)
│   ├── [[lang=lang]]/        # Pages for / (en) and /fr (fr)
│   │   ├── +page.svelte      # Home page with SEO headers
│   │   ├── +page.ts          # Prerender entries for /fr
│   │   ├── tools/            # Passive Security Headers & HTTPS Quick Checker
│   │   ├── services/[slug]/  # Service pages (cybersecurity, software-development)
│   │   └── work/[slug]/      # Case studies (bookbridge, sendeur, eventra)
│   ├── robots.txt/+server.ts # Prerendered robots.txt
│   └── sitemap.xml/+server.ts# Prerendered sitemap (from sitemap-routes.ts)
├── params/lang.ts            # Route matcher: only "fr" is a valid prefix
├── hooks.server.ts           # Sets <html lang> per page
├── app.css                   # Global styles, variables & utility classes
├── app.html                  # HTML shell template
static/
├── apple-touch-icon.png      # iOS home-screen icon
├── favicon.png               # 64px PNG favicon
├── logo-512.png              # Logo referenced by JSON-LD
└── og-image.png              # 1200x630 social share image
```

---

## 🎨 Theme Tokens

Colours live as RGB-channel CSS variables in `src/app.css` (`--ds-*`, with overrides under `:root.light`) and are exposed to Tailwind as `ds-*` colours, so opacity modifiers like `bg-ds-accent/10` work. Use the semantic classes instead of raw Tailwind colours:

| Class | Use for |
| --- | --- |
| `text-ds-fg` / `text-ds-fg-muted` / `text-ds-fg-subtle` | headings / body copy / captions |
| `bg-ds-bg`, `bg-ds-surface`, `bg-ds-elevated`, `border-ds-border` | page, cards, raised elements, borders |
| `text-ds-accent`, `text-ds-accent-2` | accent labels and links |
| `bg-ds-primary text-ds-on-primary hover:bg-ds-primary-hover` | primary buttons |
| `bg-ds-whatsapp hover:bg-ds-whatsapp-hover`, `text-ds-whatsapp-icon` | WhatsApp reachout CTAs and status icons |
| `ds-success`, `ds-warning`, `ds-danger` | status colours |

Every text/background pairing meets WCAG AA (4.5:1) in both dark and light mode.

The look uses the official **Rust Foundation Brand Guide** palette: Rust Dark Blue (`#0F1429` / `#161D3B` / `#1E2650`), Rust Orange (`#D34516` / `#F36C38`), Rust Blue (`#28607F` / `#5BA8D1`), and Rust Silver (`#67737A`), with `IBM Plex Serif` headings and a clean light theme (`#F7F8FA` / `#FFFFFF`).

| Class | What it draws |
| --- | --- |
| `card` | Crisp solid surface card with `1px` border |
| `ds-grain` | Fine inline SVG noise overlay for dark/elevated bands |
| `cm-flag` | Tiny Cameroon flag used in the hero origin line and footer |

The site defaults to dark mode; light mode only applies after a visitor picks it with the theme toggle (saved in `localStorage` and applied in `app.html` before first paint).

## 🌍 Translations

English (`src/lib/data/content/en.ts`) defines the content shape. The French file is typed as `SiteContent`, so `npm run check` fails if a key is missing from `fr.ts`.

- **Edit copy:** change the string in both `en.ts` and `fr.ts`.
- **Add a string:** add it to `en.ts`, add the translation to `fr.ts`, then read it in a component with `const c = $derived(t())`.
- **French typography:** use `’` for apostrophes and a non-breaking space (U+00A0) before `: ? !` and inside `« »`.

- **Add a service or project page:** give the item a `slug` in `en.ts` and `fr.ts`, add the slug to `ServiceSlug` or `ProjectSlug` in `types.ts`, then add its page copy under `services` or `projects` in `details/en.ts` and `details/fr.ts`. The route, prerender entries, sitemap URLs and JSON-LD pick it up from the slug.
- **Links to home sections:** use `sectionHref('#services', lang, pathname)` so `#anchor` links from a sub-page point back to `/#services` or `/fr#services`. `#contact` stays local because every page ends with the consultation form.

Visitors are never redirected based on browser language; they choose with the toggle, and search engines pick the right version from the `hreflang` tags.

## 🗺️ Sitemap

Routes are registered in `src/lib/seo/sitemap-routes.ts`:

- **Static pages:** add `{ path: '/services', changefreq: 'weekly', priority: 0.8 }` to `staticRoutes`.
- **Collections** (case studies, docs, …): add a `dynamicSources` entry with the route pattern (e.g. `/work/[slug]`) and a `load()` that returns one entry per item. `load` may be async (CMS/API).

A registered route is only published once its `+page.svelte` exists, so the sitemap never lists a 404. The build log prints `[sitemap] not yet published (no page): …` for routes still waiting on a page. `/services`, `/about` and `/contact` are pre-registered; `/services/[slug]` and `/work/[slug]` are published.

`<lastmod>` is the date a page's main content last changed, set by hand at the top of `sitemap-routes.ts` (`homeUpdated`, `serviceUpdated`, `projectUpdated`). Bump it when you edit a page's copy or visuals; navbar or footer changes don't count. Never use the build date: Google stops trusting `lastmod` for the whole site when every page claims to change on every deploy. A new service or project slug won't type-check until it has a date.

Pages under `src/routes/[[lang=lang]]/` are published in English and French with hreflang alternates. Pages outside it are English-only. Give each page a `<Seo path="/your-path" lang={c.meta.lang} />`; because `prerender.origin` is set in `svelte.config.js`, its hreflang links make the prerenderer build the French version too.

## 💻 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Run Static Checks & Lints
```bash
npm run check
```

### 4. Create Production Build
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

---

## ☁️ Vercel Deployment

This project uses `@sveltejs/adapter-auto`, meaning it is configured out-of-the-box for serverless hosting on Vercel:

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Go to [Vercel](https://vercel.com) and select **Add New Project**.
3. Import the repository.
4. Click **Deploy**. Vercel will automatically configure the build output settings and host the site.
