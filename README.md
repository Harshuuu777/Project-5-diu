# Cartwell: E-commerce product catalog

A modular front-end capstone: client-side routing, cart state, search/filter/sort, and an optimized static build.

## Architecture
```
index.html            App shell (header, #app outlet, toast)
css/style.css         All styles, light and dark themes
js/main.js            Entry: registers routes, wires cart badge
js/router.js          Hash-based client-side router (no server config needed)
js/store.js           Cart state (localStorage + subscribe)
js/data.js            Product data
js/ui.js              DOM helper h(), price formatting, SVG product art, toast
js/views/*.js         One module per page: home, catalog, product, cart
```

## Run locally
ES modules need HTTP (they don't load from file://):
```
npx serve .        # or: python -m http.server 8000
```

## Performance choices
- No images to download: product art is inline SVG data URIs.
- `loading="lazy"`, explicit width/height on images (no layout shift).
- No framework or runtime dependencies.
- `npm run build` bundles and minifies JS and CSS into `dist/` with esbuild.
- Long-lived cache headers for /js and /css (netlify.toml).

## Deploy
**Netlify (drag and drop):** run `npm run build`, then drag the `dist` folder to app.netlify.com/drop.
**Netlify / Vercel / Render from GitHub:** push this folder to a repo, import it, set build command `npm run build` and output directory `dist`.
Hash routing means no redirect rules are required.
