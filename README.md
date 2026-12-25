<p align="center">
  <img src="./assets/images/logo.png" height="115px" alt="quantlean" />
</p>

<p align="center">
  <strong>QuantConnect's LEAN engine as an npm package</strong><br>
  Strategies in TypeScript, a backtest in a minute, live trading from the same file.<br>
  20 MB, no Docker, no .NET SDK, no Python, no account.
</p>

# What is this

The landing page of [quantlean](https://github.com/quantlean/quantlean), QuantConnect's LEAN engine as a 20 MB npm package. Live at **https://quantlean.github.io/**.

One page, pre-rendered to static HTML. Nothing runs on a server, nothing is fetched at runtime: the whole site is the `out/` folder of a Next.js static export, published to GitHub Pages.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with `output: "export"`, React 19, TypeScript.
- Every section is a server component. Only two files run in the browser: `components/Terminal.tsx` (the animated quick-start transcript) and `components/CopyButton.tsx` (copies the install command).
- Styles live in one file, `app/globals.css`. Fonts (Sora, IBM Plex Sans, IBM Plex Mono) come from Google Fonts via `app/layout.tsx`.
- No UI library, no CSS framework, no analytics.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in out/
npm run start        # serve out/ with `serve`
npm run typecheck    # tsc --noEmit
```

Node 22 is what the deploy workflow uses; Node 20 works too.

## Deploy

The site is published to GitHub Pages by `workflows/deploy.yml`: on every push to `main` (or by hand through *Run workflow*) it installs dependencies, runs `npm run build` and uploads `out/` with `actions/deploy-pages`. In the repository settings, *Pages → Build and deployment → Source* must be **GitHub Actions**.

### Base path

GitHub Pages serves an `<owner>.github.io` repository from the root and any other repository from `/<repo>/`. `next.config.ts` reads the prefix from `NEXT_PUBLIC_BASE_PATH` and applies it to `basePath` and `assetPrefix`; the workflow sets the variable on its own from the repository name, so nothing has to be configured.

For a local build of a project site:

```bash
NEXT_PUBLIC_BASE_PATH=/<repo> npm run build
```

Plain `<img>` tags do not get the prefix from Next, so image paths go through `withBase()` from `lib.ts`.

`public/.nojekyll` keeps GitHub Pages from skipping the `_next/` folder.

## Layout

```
app/
  layout.tsx        <title>, description, Open Graph, fonts
  page.tsx          the page: one component per section, in order
  globals.css       all styles
  icon.png          favicon
components/
  Header.tsx        logo, section nav, GitHub link
  Hero.tsx          headline, Install, the terminal transcript
  Ritual.tsx        what a local LEAN setup used to require
  Paywall.tsx       why `lean init` does not work without an account
  Changes.tsx       what changes with quantlean
  Agents.tsx        the typed API and coding agents
  Proof.tsx         regression parity: not a port, the engine
  Money.tsx         TheOneTrade and backtest-kit: TypeScript in production
  Faq.tsx           questions and answers
  Docs.tsx          the 27 example projects, grouped
  Final.tsx         closing call to action, Install again
  Footer.tsx        non-affiliation line, links
  Install.tsx       the install command with its CopyButton (used by Hero and Final)
  Terminal.tsx      client: plays data/terminal.ts line by line
  CopyButton.tsx    client: copy-to-clipboard for the install command
data/
  links.ts          every external URL and the install command
  examples.ts       the example projects shown in Docs
  terminal.ts       the quick-start transcript shown in Hero
public/
  logo.png, logo-white.png, theonetrade.png, backtest-kit.png
  .nojekyll
workflows/
  deploy.yml        GitHub Pages build and deploy
lib.ts              withBase(): prefixes public asset paths with the base path
next.config.ts      static export, base path, trailing slashes, unoptimized images
```

## Editing content

- **Copy** of a section is in its component under `components/`.
- **Links** are all in `data/links.ts`: the main repository, npm, docs, examples, LEAN, TheOneTrade, backtest-kit. `INSTALL_COMMAND` is the command `Install.tsx` shows and copies.
- **Example projects** in the Docs section come from `data/examples.ts`. The list mirrors `examples/` of the main repository: when an example is added or renamed there, update it here.
- **Terminal transcript** in the Hero comes from `data/terminal.ts`. The statistics are LEAN's reference values for the sample week shipped with `quantlean init`; keep them in step with the engine.
- **Title, description and Open Graph** tags are in `app/layout.tsx`.
- **Images** go to `public/` and are referenced with `withBase("/file.png")`.

## Related

- [quantlean/quantlean](https://github.com/quantlean/quantlean): the package, the engine build, the CLI, the typings and the examples
- [quantlean on npm](https://www.npmjs.com/package/quantlean)
- [QuantConnect/Lean](https://github.com/QuantConnect/Lean): the engine, Apache 2.0, © QuantConnect Corporation

quantlean is an independent project and is not affiliated with QuantConnect.
