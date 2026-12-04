# Mussab Abdullah — Portfolio

React + Vite + modular CSS, with a lightweight Three.js hero orb. No paid APIs, fonts or assets.

## Run it

Requires Node 18 or newer.

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run check      # list placeholders you still need to fill in
```

## Edit your content

Everything you write lives in **one file: `src/content/siteContent.js`**.
Anything shown as `[PLACEHOLDER: ...]` on the site is something only you can supply.
Run `npm run check` any time to see what is left.

| To change | Edit in `siteContent.js` |
| --- | --- |
| Hero text, buttons | `hero` |
| GitHub, LinkedIn, email | `links` |
| GoalKick project | `featuredProject` |
| ML experiments | `mlExperiments` |
| About text and facts | `about` |
| Skills (only what you really know) | `skills` |
| Services | `services` |

**Screenshots:** put image files in `public/screenshots/`, then list them in
`featuredProject.screenshots` (see `public/screenshots/README.txt`).

**Colours, fonts and spacing:** `src/styles/tokens.css`.

## Project structure

```
src/
  content/siteContent.js   all text, links, placeholders
  components/              Header, Reveal, Button, Placeholder, galleries, cards, footer
  sections/                Hero, FeaturedProject, MLLab, About, Skills, Services, Contact
  three/                   HeroOrb (WebGL), OrbFallback (CSS), OrbBoundary
  hooks/                   useReducedMotion, useWebGLSupport
  styles/                  tokens.css, base.css
public/                    favicon, og.jpg (share image), robots.txt, screenshots/
scripts/check-placeholders.mjs
```

## Deploy for free

First run `npm run build` once locally to confirm it succeeds, and push the project to a GitHub repository.

### Vercel, Netlify or Cloudflare Pages (recommended)

Import the GitHub repository and use these settings:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

No other configuration is needed. `base` in `vite.config.js` stays `"/"`.

### GitHub Pages

1. In `vite.config.js`, change `base: "/"` to `base: "/your-repo-name/"`.
2. In `index.html`, change the favicon link to `href="/your-repo-name/favicon.svg"`.
3. Repository **Settings → Pages → Source: GitHub Actions**, then add
   `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

If you use a custom domain or a `username.github.io` repository, `base` stays `"/"`.

## After deploying

1. In `index.html`, replace `YOUR-DOMAIN` in the `og:image` tag with your real address
   (for example `https://yourname.vercel.app/og.jpg`), then redeploy.
2. Check the link preview with a free tool such as the LinkedIn Post Inspector.
3. Open the live site on a real phone and test the orb, the menu and the contact links.
4. Run `npm run check` and fill in any placeholder you still see.

## Behaviour notes

- **Reduced motion:** the orb renders one still frame, reveals and parallax are off.
- **No WebGL, data-saver, or very low-memory devices:** a lightweight CSS orb is shown instead.
- **3D loading:** Three.js (about 118 kB gzipped) loads only after the page is idle.
