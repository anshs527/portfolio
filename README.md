# Ansh Shah's Portfolio

My personal portfolio site for selected projects, technical write-ups, and resume information.

Built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

## What's here

- A responsive homepage with an introduction, current work, selected projects, and contact links.
- Individual project pages with technical details, implementation notes, metrics, and figures where available.
- Light and dark themes.
- A resume page.
- Reduced-motion support and keyboard-visible focus styles.

Project content lives in `lib/data/projects.ts`. Profile and contact details live in `lib/data/profile.ts`.

## Run locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run build
```

## Main directories

```
app/
  components/     Shared navigation and page components
  projects/       Project listing and detail pages
  resume/         Resume page
lib/
  data/
    profile.ts    Profile, bio, and contact details
    projects.ts   Project descriptions and supporting data
public/
  images/         Static images used by the site
```

For the profile README, see [anshs527/anshs527](https://github.com/anshs527/anshs527).
