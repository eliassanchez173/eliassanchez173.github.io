# Elias Sanchez — Portfolio

A personal portfolio site built with React, Vite, Tailwind CSS, and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

## Deploy to Netlify

This repo already includes a `netlify.toml` with the build command and publish directory set up.

1. Push this repo to GitHub.
2. In Netlify, click **Add new site → Import an existing project**, and pick this repo.
3. Netlify will detect `netlify.toml` automatically — no extra config needed. Click **Deploy**.

Or, without connecting a Git repo: run `npm run build`, then drag the `dist/` folder into Netlify's "Deploys" page.

## Deploy to GitHub Pages

A ready-to-go GitHub Actions workflow lives at `.github/workflows/deploy.yml`. It builds the site and deploys `dist/` to Pages on every push to `main`.

1. Push this repo to GitHub.
2. In your repo: **Settings → Pages → Source**, select **GitHub Actions**.
3. **Important:** if your repo is *not* named `<your-username>.github.io`, GitHub Pages will serve the site from a subpath (`https://<username>.github.io/<repo-name>/`) instead of the domain root. Open `vite.config.js` and set:

   ```js
   base: '/<repo-name>/',
   ```

   (If your repo IS named `<your-username>.github.io`, leave `base: '/'` as is.)
4. Push to `main` — the workflow builds and deploys automatically. Check the **Actions** tab for progress, and the **Pages** settings page for your live URL.

## Project structure

```
src/
  components/    Page sections (Hero, Projects, Stack, About, Contact, Nav)
  data/          Project content — edit projects.js to add/update projects
  hooks/         useInView, the scroll-reveal observer hook
  index.css      Design tokens (colors, fonts) and global styles
```

## Customizing content

- **Projects**: edit `src/data/projects.js`. Each entry has a `tagline`, `description`, `stack` array, `links`, and an `architecture` list (shown when "view architecture" is expanded).
- **Colors/fonts**: edit the `@theme` block at the top of `src/index.css`.
- **Copy** (hero text, about text, contact links): edit directly in the relevant file under `src/components/`.

## Stack

React 19 · Vite · Tailwind CSS v4 · Framer Motion · self-hosted Inter & JetBrains Mono (via `@fontsource`, no external font requests)
