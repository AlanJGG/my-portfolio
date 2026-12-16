# Alan Guzman · Portfolio

**Live at [alanguzman.dev](https://alanguzman.dev)**

My portfolio, built as a running system. Each project is a service on a map, with its status, an
architecture walkthrough you can trace step by step, and its latest commit pulled from GitHub.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Deploy](https://github.com/AlanJGG/my-portfolio/actions/workflows/deploy.yml/badge.svg)

## Highlights

- **System map:** projects as services, with live status and keyboard navigation.
- **Architecture flows:** press "Trace" to follow a request or a deploy hop by hop.
- **Live commit activity:** fetched at build time and refreshed in the visitor's browser.
- **Static and fast:** Astro ships plain HTML; only the map is hydrated with React.
- **Accessible:** semantic HTML, focus styles, skip link and reduced-motion support.

## Run it

Requires Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Project structure

```
src/
├── config/site.ts          # name, email, links, navigation
├── types.ts                # shared types
├── data/                   # site content, edit these to update the site
│   ├── projects.ts         # projects on the map, statuses and flows
│   ├── experience.ts
│   ├── certifications.ts
│   └── skills.ts
├── lib/
│   ├── github.ts           # latest commit per repo
│   └── status.ts           # status colors
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # Hero, Work, Certifications, Experience, About, Contact
│   └── map/                # SystemMap, ArchFlow, StatusPill (React)
├── layouts/Base.astro      # <head> and page shell
└── pages/index.astro       # puts the sections together
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`,
and once a day to refresh commit activity. The custom domain is set in `public/CNAME`.
