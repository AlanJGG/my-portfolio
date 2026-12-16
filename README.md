# Alan Guzman · Portfolio

My portfolio, built as a running system: each project is a service on a map, with its status,
an architecture walkthrough and its latest commit from GitHub.

**Stack:** Astro, React (for the interactive map), Tailwind CSS, deployed to GitHub Pages with GitHub Actions.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

- `src/data/projects.ts`: every project, its status, case study and architecture flows. Update statuses here.
- `src/components/SystemMap.tsx`: the interactive map and the selected-service panel.
- `src/components/ArchFlow.tsx`: the "How it works" diagram with the trace button.
- `src/data/github.ts`: latest commit per repo, fetched at build time and refreshed in the browser.
- `.github/workflows/deploy.yml`: builds and deploys on every push to `main`, and daily to refresh commit data.

`./build-preview.sh` builds a draft with notes for missing content (set by `PUBLIC_PREVIEW=1`).
