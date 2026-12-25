# quantlean landing

The landing page of quantlean as a Next.js (App Router) project, pre-rendered to static HTML with `output: "export"` and published to GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run start      # serve out/ with `serve`
```

## Deploy to GitHub Pages

1. Push the repository to GitHub with this folder at its root.
2. In the repository settings, Pages → Build and deployment → Source: **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds `out/` and publishes it.

The workflow sets `NEXT_PUBLIC_BASE_PATH` on its own: empty for an `<owner>.github.io` repository, `/<repo>` for any other repository.
For a local build of a project site run `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build`.

## Layout

- `app/layout.tsx`: metadata and fonts; `app/page.tsx`: the page, one component per section; `app/globals.css`: all styles; `app/icon.png`: favicon.
- `components/`: `Header`, `Hero`, `Ritual`, `Paywall`, `Changes`, `Agents`, `Proof`, `Money`, `Faq`, `Docs`, `Final`, `Footer`; `Terminal` and `CopyButton` are client components, everything else renders on the server.
- `data/`: the examples list, the terminal transcript and the external links.
- `public/`: logos. `public/.nojekyll` keeps GitHub Pages from ignoring the `_next/` folder.
