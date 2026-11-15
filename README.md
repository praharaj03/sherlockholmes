# The Sherlock Holmes Archive

A royal, vintage-inspired digital library for exploring the Sherlock Holmes stories, their publication history, and the source material used to prepare the catalogue. The archive is built with the Next.js App Router and is designed for desktop and mobile reading.

## Explore the archive

- **Home (`/`)** — introduction to the archive, featured cases, and links into the collection.
- **About (`/about`)** — an overview of Sherlock Holmes and objects associated with his rooms and working life.
- **Works (`/works`)** — the novels, short stories, plays, and additional writing, grouped into collection sections. Search and filters help locate a case; each entry includes a concise summary and opens its own detail page.
- **Timeline (`/timeline`)** — works arranged by publication date. It distinguishes Doyle’s 1887–1927 canon from later Holmes-related writing and describes publication chronology, not the fictional order of events.
- **Downloads (`/downloads`)** — access to the user-provided Sherlock Holmes source PDF.
- **Case pages (`/story/[slug]`)** — a focused page for each catalogue entry, including its summary and publication details.

## Reading experience

The shared navigation stays at the top of the page. Page sections and case entries use GSAP with ScrollTrigger for restrained reveal animations. Internal page links show a brief Sherlock Holmes monogram loader during navigation. The archive uses Cormorant Garamond and Manrope with warm paper, ink, and brass tones.

A short synthesized chime can accompany selected navigation and filter actions. Use the sound control in the navigation to mute or enable it. Sound is generated in the browser with the Web Audio API; no audio file or external audio service is required. Animations respect the device&apos;s reduced-motion preference.

## Source material and catalogue data

The supplied PDF is stored at `public/materials/sherlock-holmes-source.pdf` and linked from the Downloads page. It is served as a downloadable public asset. Catalogue titles, publication details, collection assignments, and short summaries are maintained in `lib/stories.ts`.

The website is a study and reading aid; the catalogue summaries are not substitutes for the full stories. The downloadable PDF is the source material provided for this project.

## Search and indexing

The app supplies page-specific titles and descriptions, canonical URLs, Open Graph and Twitter card metadata, and a Sherlock Holmes archive SVG icon. `app/sitemap.ts` creates a sitemap for the main pages and case entries. `app/robots.ts` permits indexing in production and disallows indexing in non-production environments.

The public preview uses the project&apos;s Vercel production URL as the metadata base when available. Local development falls back to `http://localhost:3000`.

## Accessibility and browser controls

Navigation controls have accessible names, content uses semantic page structure, and the sound can be muted. The app does not attempt to disable browser Developer Tools, Inspect, keyboard shortcuts, or the context menu: those are browser controls, cannot be reliably disabled by a website, and blocking them would interfere with normal use and accessibility.

## Development

The project uses pnpm. From the project directory:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Run a TypeScript check with:

```bash
pnpm typecheck
```

The production build script is `pnpm build`. Builds fail on TypeScript errors.

## Deployment safeguards

The GitHub Actions workflow `.github/workflows/verify.yml` runs a clean,
frozen-lockfile installation, TypeScript checking, and a production Next.js
build on pull requests and pushes to `main`. Use Node.js 24 and the exact
`pnpm` version declared in `package.json` when verifying locally.

Vercel should be connected to this repository with `main` as the production
branch. Merge only after the workflow and the Vercel preview succeed, then
check `/`, `/works`, `/timeline`, one `/story/[slug]` page, `/robots.txt`, and
`/sitemap.xml` on the production domain. Configure a required GitHub branch
check or Vercel Deployment Checks if production traffic must be gated until
CI passes; the workflow alone cannot delay Vercel's automatic deployments.

Vercel should expose `VERCEL_PROJECT_PRODUCTION_URL` so the site's canonical
URLs and sitemap identify the production domain, not an individual preview.

## Project structure

- `app/` — home page, About, Works, Timeline, Downloads, case detail routes, metadata routes, and global styles.
- `components/` — shared navigation, scroll reveals, sound control, page-transition loader, catalogue, and timeline UI.
- `lib/stories.ts` — catalogue and story-summary data.
- `lib/seo.ts` — shared site URL and page metadata helpers.
- `public/materials/` — downloadable PDF source material.
- `public/sherlock-mark.svg` — archive favicon and social identity mark.
