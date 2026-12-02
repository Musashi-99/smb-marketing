# SMB Ops Suite marketing website

React site (Framer Motion, Three.js, Remotion) in the LiveCV design language. Product facts come from `docs for smb/smb info.md`.

## Source and build

- `web/src/` is the source. `dist/` is generated and is what GitHub Pages publishes.
- `cd web && npm install && npm run dev` for local work.
- `npm run build` writes `dist/`.
- `npm run video` re-renders the three product films and posters into `web/public/media/`; run `npm run build` afterwards.

## Pages

Hash routes: `/`, `/product`, ten feature pages, `/industries` and `/industries/:slug`, `/pricing`, `/security`, `/start`.

## Before launch

- Set `APP_SIGNUP_URL` and `APP_LOGIN_URL` in `web/src/ui/ui.jsx`.
- Product screens are drawn in code with sample data. The films are silent with burned-in captions.

## Superseded

`tools/` (the earlier static SMB Ops generator) and `video/` (the LiveCV film) are not used. Do not run `tools/build-site.mjs`: it writes into `dist/`.
