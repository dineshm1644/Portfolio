# Dinesh M — Portfolio

Personal portfolio of **Dinesh M**, Full Stack Developer (SQL Server · .NET 8 · Next.js · Expo) at Finefix Info Tech, Tiruppur.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion and Lenis smooth scrolling.
Claude Code is used as an AI pair programmer on this site and on the Fine ERP and Garments ERP projects it describes.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build                 |
| `npm run start` | Serve the production build       |
| `npm run lint`  | ESLint                           |

## Configuration

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the public origin of the deployed site
(no trailing slash). It drives the canonical URL, Open Graph image URLs, `sitemap.xml` and `robots.txt`.
On Vercel the project URL is picked up automatically when the variable is not set.

## Contact form (SMTP)

The contact form posts to `src/app/api/contact/route.ts`, which sends the message to your inbox with
nodemailer over SMTP. Set these in `.env.local` (see `.env.example`):

| Variable     | Example                        |
| ------------ | ------------------------------ |
| `SMTP_HOST`  | `smtp.gmail.com`               |
| `SMTP_PORT`  | `465` (TLS) or `587` (STARTTLS) |
| `SMTP_USER`  | your Gmail address             |
| `SMTP_PASS`  | a Gmail App Password           |
| `CONTACT_TO` | optional, defaults to the profile email |

For Gmail, enable 2-Step Verification and create an App Password under Google Account → Security.
The route validates input, uses a hidden honeypot field against bots and rate-limits to five messages per
ten minutes per connection. Without SMTP settings the form shows a clear error with a direct email link.
The route needs a Node.js server at runtime, so the site cannot be exported as fully static.

## Editing content

All copy, links, projects, skills and credentials live in one file: `src/lib/constants.ts`.
Update it and every section re-renders from the new data.

- Resume PDF: `public/Dinesh_M_Resume.pdf` (replace the file to update the download).
- Profile photo: `public/dineshimg.jpeg`.
- AI workflow panel (Skills section): `AI_PAIRING` in `src/lib/constants.ts`.
- Projects built with Claude Code carry `ai: true` and get a "Built with Claude Code" badge.

Internal system sizes (table, procedure, controller, page and screen counts, visit and IRN counts)
are intentionally left out of the content.

## What is on the page

| Section      | What it shows                                                                 |
| ------------ | ----------------------------------------------------------------------------- |
| Hero         | Animated name, rotating specialities, interactive 3D stack (SQL Server → API → web → mobile), stats |
| About        | Photo, story, backend → frontend → full-stack journey, strengths, languages    |
| Highlights   | Production outcomes: ownership, GST, reporting, receivables, mobile, integrations, AI-assisted |
| Experience   | Finefix Info Tech timeline in four chapters (Spin Suit, Woven, Fine ERP, Garments ERP) |
| Projects     | Five ERPs as overview + tech-stack cards, each with a bespoke animated visual  |
| Skills       | Orbiting stack, grouped skills incl. AI-assisted development, Claude pair panel |
| Architecture | Animated request-flow diagram (clients → .NET 8 API → SQL Server → integrations) |
| Credentials  | Education, conference paper, certifications                                   |
| Contact      | Copyable contact methods and a form that emails you directly over SMTP        |

Extras: `Ctrl / ⌘ + K` command palette, custom cursor, preloader, reduced-motion support.

## SEO and sharing

- `src/app/opengraph-image.tsx` renders the social preview image at build time.
- `src/app/sitemap.ts`, `src/app/robots.ts` and `src/app/manifest.ts` generate their files.
- `src/app/layout.tsx` sets `metadataBase`, canonical URL and Person JSON-LD structured data.

## Structure

```
src/
  app/            layout, page, global styles, OG image, sitemap, robots, manifest, api/contact
  components/
    layout/       Navbar, Footer
    sections/     Hero, About, Highlights, Experience, Projects, Skills, Architecture, Credentials, Contact
    ui/           animated primitives (3D stack, counters, marquee, preloader, cursor, visuals, AI pair panel…)
    providers/    Lenis smooth-scroll provider
  hooks/          useMediaQuery
  lib/            constants (content), site URL helper and scroll helpers
```
