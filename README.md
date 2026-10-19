# LiveCV website and workspace MVP

The LiveCV marketing site plus a clickable workspace prototype for investors, built to the
LiveCV Designer Requirements brief. Everything in `dist/` is static HTML, CSS and JavaScript.

Live preview: https://gireeshkumarreddy.github.io/Livecv/ (deployed by GitHub Pages on every push to `main`, see `.github/workflows/pages.yml`).

## Pages

Website (`dist/`):

- `index.html`: home. Logo intro, hero on the sky background (a static PDF next to the live profile on a laptop), the launch film (grows to full width on scroll), problem, how it works (5-step stepper), GID and CVIDs map, benefits, rotating career-tools ring, live workspace preview, pricing preview, FAQ, and a closing card that also grows on scroll.
- `features.html`, `pricing.html`, `about.html`, `contact.html`, `for-institutions.html`.

Workspace prototype (`dist/app/`, sample data only):

- `index.html` sign in, `dashboard.html`, `gid.html` (Global ID and public hub), `resumes.html`, `builder.html` (fresher/experienced, scratch/upload with simulated parsing, editor with live preview and writing assistant), `preview.html` (download PDF or make it live), `analytics.html`, `jobs.html`, `tailoring.html`, `roadmap.html`, `interview.html`, `settings.html`, `subscription.html`, `consent.html`.
- `institution.html`: placement workspace with roster, filters, consent states, student drawer, XLSX export, time-limited shortlists, roster import with validation, and officers.
- Add `?embed=1` to any workspace page to show it inside the home page preview.

## Source

The HTML is generated: edit the templates in `tools/site/` and run `node tools/build-site.mjs`.

- `tools/site/shared.mjs`: icons, head, header and footer. `home.mjs`, `pages.mjs`: website pages. `app.mjs`: workspace pages.
- `dist/css/base.css`: design system (Geist and Geist Mono, LiveCV blue #0663FC, buttons, chips, forms, dialogs).
- `dist/css/site.css`, `dist/js/site.js`: website layouts and interactions. `dist/css/intro.css`, `dist/js/intro.js`: logo intro.
- `dist/css/app.css`, `dist/js/app.js`: workspace screens, sample data and simulated flows.
- `dist/js/core.js`: shared helpers (toasts, dialogs, reveals, QR codes). `dist/js/vendor/qrcode.js`: QR generator.

## Launch film

`dist/assets/livecv-launch.mp4` and its poster are rendered from the Remotion project in `video/` (see `video/README.md`).

## Content rules

- No AI-generated images. Visuals are built in HTML/CSS/SVG; the only images are the LiveCV logo, the favicon and the launch film poster (a frame of the film, which itself uses no generated imagery).
- Prices, allowances and unapproved policies show as blue dashed placeholders such as `[Price]`, or a "To confirm" tag.
- Analytics never identify viewers (country and device only). Sample people and companies are fictional.
- Nothing is uploaded or sent: forms open the visitor's email app, and workspace results are simulated.

## Run locally

Serve `dist/` with any static web server, for example `python -m http.server 8137 --directory dist`.
