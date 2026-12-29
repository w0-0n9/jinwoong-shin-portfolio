# Jinwoong Shin — Portfolio

[![Live Site](https://img.shields.io/badge/live-jinwoong--shin--portfolio.web.app-0071e3)](https://jinwoong-shin-portfolio.web.app)
[![Stack](https://img.shields.io/badge/Next.js-16-000000)](https://nextjs.org)
[![Stack](https://img.shields.io/badge/TypeScript-5-3178c6)](https://www.typescriptlang.org)
[![Stack](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com)
[![Hosting](https://img.shields.io/badge/Firebase-Hosting-ffca28)](https://firebase.google.com)

A personal portfolio site for **Jinwoong Shin** — AI Engineer at LG CNS America, Georgia Tech OMSCS student (started Fall 2026, AI & Robotics specialization).

> **Live**: <https://jinwoong-shin-portfolio.web.app>

A static Next.js site covering experience, projects, education, certifications, conferences, and a bilingual (EN / KO) blog.

---

## ✨ Highlights

| Area | What |
|---|---|
| **Design** | Apple-inspired light theme — `#1d1d1f` text on `#ffffff` / `#f5f5f7` alternating sections, restrained `#0071e3` accent, no glows or gradients. Custom translucent cursor (Mike Matas style) on desktop. |
| **Layout** | Full-width carousels with snap-scroll for Projects, Education, Certifications, Conferences. Active card synced with tab underline + `01/04` counter via scroll-position detection. |
| **PDF Viewer** | Reusable in-page modal (`components/ui/PdfViewerModal.tsx`): ESC / X / backdrop close, body scroll lock, download button. Used for resume, UW–Madison diploma, GT admission letter, and conference photos (image-lightbox variant). |

---

## 🧱 Stack

**Frontend**
- [Next.js 16](https://nextjs.org) — App Router, React Server Components, static export
- [TypeScript 5](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com) — `@theme inline` design tokens
- [Framer Motion](https://www.framer.com/motion/) — micro-animations, `layoutId` shared transitions
- [react-markdown](https://github.com/remarkjs/react-markdown) + `remark-gfm` — blog rendering
- [lucide-react](https://lucide.dev) — icons

**Hosting**
- [Firebase Hosting](https://firebase.google.com/docs/hosting) — static export from `out/`
- Custom helper script in repo root for SSL-intercepting work networks (`deploy.sh`)

---

## 📂 Repository structure

```
.
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout, CustomCursor
│   ├── page.tsx                  # Home composition (Hero → About → Career → ... → Contact)
│   ├── globals.css               # Design tokens + Apple-light theme + utilities
│   └── blog/                     # Blog index + dynamic [slug] route
├── components/
│   ├── home/                     # Section components (Hero, About, Career, Projects, Education,
│   │                             #   Certifications, Conferences, Contact)
│   ├── projects/ProjectCard.tsx  # Project card with image-or-fallback
│   ├── ui/                       # Reusable primitives
│   │   ├── Carousel.tsx          # Snap-scroll carousel with tab nav, active highlight, arrows
│   │   ├── PdfViewerModal.tsx    # Shared PDF iframe modal (Education)
│   │   ├── Button.tsx            # Apple-style pill buttons (primary / secondary / ghost / outline)
│   │   ├── CustomCursor.tsx      # Translucent circle cursor (desktop only)
│   │   └── ImageLightbox.tsx     # Fullscreen image viewer (used by Conferences)
│   ├── layout/Navbar.tsx         # Top nav + Resume CTA
│   └── blog/                     # Blog-specific components (CertificationBadge, AutoResizingIframe)
├── lib/
│   ├── career-data.ts            # Career entries (LG CNS, Samsung SDS, NICE Payments)
│   ├── blog-data.ts              # Blog posts metadata + content
│   └── utils.ts                  # `cn` Tailwind merge helper
├── public/
│   ├── resume.pdf                # Latest resume — exposed via Navbar Download button
│   ├── diploma.pdf               # UW–Madison diploma (Education modal)
│   ├── admission-offer.pdf       # GT OMSCS admission letter (Education modal)
│   ├── companies/                # School + employer logos
│   ├── projects/                 # Project preview images
│   ├── certifications/           # Cert badges
│   ├── conferences/              # Conference photos (re:Invent, Cloud Next)
│   ├── blog-html/                # Self-contained HTML blog posts (rendered via iframe)
│   ├── robots.txt + sitemap.xml  # SEO
│   └── profile.jpg               # Hero photo + OG image
├── deployment_guide.md           # Detailed deploy notes
├── deploy.sh                     # Site deploy with TLS workarounds (work-network)
├── firebase.json                 # Firebase project config
├── .firebaserc                   # Firebase project alias (gitignored)
└── key.json                      # Service account key (gitignored — scripted deploy)
```

---

## 🚀 Run locally

```bash
git clone https://github.com/w0-0n9/jinwoong-shin-portfolio.git
cd jinwoong-shin-portfolio
npm install
npm run dev                        # http://localhost:3000
```


```bash
npm run build      # production build (static export to ./out)
npm run lint       # ESLint
```

---

## 🛠 Deploy

### Site (static export → Firebase Hosting)
```bash
./deploy.sh                      # work-network safe (TLS workarounds)
# OR
firebase deploy --only hosting   # any normal network
```

If `firebase deploy` fails with `Missing permissions ... iam.serviceAccounts.ActAs`, the active gcloud / firebase login isn't the project owner. Either `firebase logout && firebase login` with the owning Google account, or grant the active account the **Service Account User** role in GCP IAM.

See `deployment_guide.md` for the full version-controlled deployment notes.

---

## 📐 Design system at a glance

| Token | Value | Usage |
|---|---|---|
| `--background` | `#ffffff` | Primary section bg |
| `--color-bg-secondary` | `#f5f5f7` | Alternating sections (Apple-style rhythm) |
| `--color-text-primary` | `#1d1d1f` | Headings, body |
| `--color-text-secondary` | `#424245` | Body alt, longer paragraphs |
| `--color-text-tertiary` | `#6e6e73` / `#86868b` | Captions, muted |
| `--color-border` | `#d2d2d7` / `#e8e8ed` | Cards, dividers |
| `--color-accent` | `#0071e3` | Links, primary buttons, active states |

Typography: Inter (sans) + JetBrains Mono (mono). Headings use `font-semibold tracking-[-0.03em]` (or `-0.04em` on the hero) for the tight Apple feel.

---

## 📜 License

Code in this repo is the author's personal work. Photos, PDFs (resume, diploma, admission letter), and personal narrative content are all rights reserved.

If you want to use the patterns here as a template for your own portfolio, feel free — just don't ship the photos or copy as-is.

---

## 👋 Contact

- LinkedIn: <https://linkedin.com/in/w0-0n9>
- GitHub: <https://github.com/w0-0n9>
- Email: jinwoong7116@gmail.com
