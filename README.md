# MovieKu Web

MovieKu is a provider-first web port built with React, Vite, TypeScript, Tailwind CSS and React Router. TMDB has been removed: MovieKu does not require a TMDB API key or `VITE_TMDB_*` environment variables.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Deploy

- Cloudflare Pages: build command `npm run build`, output directory `dist`.
- Vercel: framework preset Vite, build command `npm run build`, output directory `dist`.
- SPA fallback configuration is included.

## Provider source

- `public/providers/manifest.json` contains the provider manifest supplied with `providers-main.zip`.
- `public/providers/dist/` preserves the bundled provider modules.
- `provider-extensions/` retains the editable provider source tree.
- Provider manifest and module availability are browsable in the UI.

### Important runtime limitation

The original provider modules were authored for the PoeFilm Android runtime. They depend on a sandbox bridge, host-side HTTP RPC, cookie/WAF handling, crypto helpers and WebView hand-off. A browser cannot safely or reliably execute these modules by merely loading their JavaScript files: cross-origin provider requests are subject to CORS, and some providers require challenge/cookie handling. This version removes TMDB and makes the provider bundle the only declared content source, but a compatible web sandbox plus server/edge provider gateway is still required before provider `getPosts`, `getMeta`, `getEpisodes` and `getStream` can be honestly marked as fully operational. The UI explicitly reports module presence rather than pretending module presence equals successful scraping.

## Local data

Watchlist, preferences and continue-watching records use browser LocalStorage. Downloads remain subject to browser download limitations.

## Install as an app (PWA)

The production build includes a web app manifest and a service worker. Deploy the site over HTTPS (or use `localhost` during development), then use the browser's **Install app** / **Add to Home screen** action. The service worker caches the app shell and falls back to the cached entry page when the network is unavailable; live provider content still requires a connection.
