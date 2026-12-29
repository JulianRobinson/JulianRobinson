# Julian Robinson — Portfolio

React + Vite portfolio with a page per project and a Projects dropdown in the nav.

## Run it
```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
```

## Bring over your images
Copy your old site's `images/` folder into `public/images/` (keep the same file names).
Until you do, each image falls back to the same path on the live old site, so the pages still look right.

## Edit it
- **Everything on the page**: `src/data.js` — profile, project text, gallery images, captions, links.
  Add a project by adding one object to `projects`; it gets its own page (`#/project/<slug>`) and a dropdown entry automatically.
- **Colors, fonts, spacing**: tokens at the top of `src/styles.css`. Dark mode follows the visitor's system setting.
- **Layout**: `src/components/` (`Nav`, `Home`, `ProjectPage`).
- **Resume**: put `resume.pdf` in `public/` and set `resume: "resume.pdf"` in `src/data.js`; a Resume link appears in the nav.

## Deploy to GitHub Pages
1. Push this project to the `main` branch of your `JulianRobinson` repo.
2. Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` rebuilds and publishes via `.github/workflows/deploy.yml`.

Pages use hash URLs (`/#/project/filezipper`), so refreshing or sharing a link works on GitHub Pages without extra config.
