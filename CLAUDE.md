# Project rules for AI agents (Claude Code, Antigravity, etc.)

> Read this **before** making any change.

The site is a static Next.js export hosted on Firebase Hosting. There is no
backend: the former AI Assistant chatbot (knowledge graph + Cloud Function)
was removed. Do not reintroduce `lib/knowledge-graph.ts`, `functions/`, or a
`/chat` route unless explicitly asked.

---

## Repository map

```
app/                      Next.js App Router pages
  page.tsx                Home composition (Hero → About → … → Contact)
  blog/                   Blog index + dynamic [slug]
  layout.tsx              Root layout, CustomCursor mount
  globals.css             Apple-light theme tokens + utilities
components/
  home/                   Section components (Hero, About, Career, Projects,
                          Education, Certifications, Conferences, Contact)
  projects/ProjectCard.tsx
  ui/                     Reusable primitives — Carousel, Button,
                          CustomCursor, ImageLightbox, PdfViewerModal
  layout/Navbar.tsx
lib/
  career-data.ts          Career section data
  blog-data.ts            Blog posts
  utils.ts                cn() helper
public/
  resume.pdf              Latest resume (Navbar Download)
  diploma.pdf             UW–Madison diploma (Education modal)
  admission-offer.pdf     GT OMSCS admission letter
  companies/              School + employer logos
  projects/               Project preview images
  certifications/         Cert badges
  conferences/            Conference photos
  blog-html/              Self-contained HTML blog posts
resume.tex, resume.cls    LaTeX resume source; build: `tectonic -X compile resume.tex`
.github/workflows/
  deploy.yml              Auto-deploy hosting on push to main
firebase.json             Firebase Hosting config
deployment_guide.md       Detailed deploy notes (work-network workarounds)
```

---

## When you add a new <thing>

Update the relevant section data file and drop assets under `public/`.
Filenames must be URL-safe and the file must exist before deploy.

- **Work project / job** → `lib/career-data.ts` (projects array, or
  achievements for older roles). New company logo → `public/companies/<slug>.png`.
- **Personal project** → card entry in `components/home/Projects.tsx`;
  image under `public/projects/<slug>.{jpg,png}`.
- **Certification** → `certifications` array in `components/home/Certifications.tsx`;
  badge under `public/certifications/<slug>.png`.
- **Conference** → `conferences` array in `components/home/Conferences.tsx`;
  photo under `public/conferences/<slug>.jpg`.
- **Document (PDF)** → `public/<name>.pdf`, then wire it to the section that
  opens it (e.g. Education uses `PdfViewerModal`).
- **Resume change** → edit `resume.tex` **and** regenerate `public/resume.pdf`.

---

## Hard rules

- **Never commit `key.json`, `.env.local`, or `.firebaserc`.** They're
  already gitignored — don't fight the gitignore.
- **Apple-light theme is the design system.** Stick to the tokens declared
  in `app/globals.css`. Accent only `#0071e3`. No glows, no gradient text.
- **Mobile is a first-class viewport.** Test every change at 390px width.
  Section padding pattern: `py-12 sm:py-16 md:py-24 lg:py-32`. Headings:
  `text-3xl sm:text-4xl md:text-5xl`. Forced `<br/>` in headings should
  always be wrapped in `<br className="hidden md:block" />`.

---

## Deploy

```bash
# Local sanity check
npm run build           # next build (static export to ./out)

# Manual deploy (preferred from a normal network)
firebase deploy --only hosting

# Manual deploy on work-network (TLS interception)
./deploy.sh

# CI deploy (automatic on push to main)
# Configured in .github/workflows/deploy.yml — requires repo secret
# FIREBASE_SERVICE_ACCOUNT_JINWOONG_SHIN_PORTFOLIO to be set in GitHub.
```

If `firebase deploy` fails with `iam.serviceAccounts.ActAs`, the active
firebase login isn't the project owner. `firebase logout && firebase login`
with `jinwoong7116@gmail.com`.

---

## Tone of voice on the site

- The site speaks in **first person, plain English**, no buzzword bingo.
- The hero subtitle, About copy, and section headings are deliberate;
  don't replace specific phrasing ("End-to-end is the only way I know",
  "On the ground.", "Selected work.") without a good reason.
- Metrics belong in the **Career** section (230K+ records, $1.6M, 11K
  monthly calls, etc.). About section talks about *who* not *what*.
