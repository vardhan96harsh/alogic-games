# A Logic Data Games

A React and Vite website converted from the A Logic Data Games dark HTML preview. It includes the games portal and a dedicated Jelly Twins page with an interactive screenshot gallery. Artwork is served locally with the site.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The portal is at `/` and the game page is at `/jelly-twins/`.

## Build and preview

```sh
npm run build
npm run preview
```

Publish the contents of `dist/` to a static host that serves directory index files. Both routes have their own HTML entry, so no SPA rewrite is needed. Company and Google Play links are configured in `src/links.js`.
