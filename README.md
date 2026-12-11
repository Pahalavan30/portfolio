# Lavan Kandeepan — Portfolio

Personal portfolio site. Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide icons. Dark, editorial design with a teal accent.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and click **Deploy** — no configuration needed.
3. After deploying, update `metadataBase` in `app/layout.tsx` to your live URL.

## Things to fill in (placeholders)

All personal links live in one file: **`lib/data.ts`**

- `LINKS.linkedin` — your LinkedIn profile URL
- `LINKS.github` — your GitHub profile URL
- `PROJECTS[*].github` / `PROJECTS[*].demo` — repo and live demo links per project
- `FEATURED_PROJECT.demoUrl` / `caseStudyUrl` — capstone links when ready

Also:

- **`public/resume.pdf`** — currently a placeholder; replace with your real resume (keep the same filename).

## Where things live

```
app/
  layout.tsx      fonts, SEO/Open Graph metadata
  page.tsx        assembles all sections
  globals.css     design tokens, grain overlay, smooth scroll
  template.tsx    page-load fade
components/
  Nav.tsx         sticky nav, scroll blur, active section, mobile menu
  Hero.tsx        staggered entrance, typewriter, cursor spotlight
  About.tsx       bio + stat grid + rotating badge
  Skills.tsx      categorised skill pills (staggered reveal)
  FeaturedProject.tsx  capstone card with animated chart
  Projects.tsx    project grid
  Certifications.tsx
  Contact.tsx     copy-email button, socials, footer
  Reveal.tsx      scroll-triggered fade/rise wrapper
  Magnetic.tsx    cursor-magnetic hover wrapper
  TypeCycle.tsx   typewriter role cycler
lib/data.ts       ALL content: links, roles, skills, projects, certs
```

To change any content (bio text aside), edit `lib/data.ts` — components read from it.
