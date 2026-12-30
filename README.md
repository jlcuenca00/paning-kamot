# Paningkamot

A standalone black-and-white photo album by **Agus Manaban**.

The cover leads into a scroll-driven depth journey. The final photograph settles into a contact sheet of the complete series. The site includes a real image-loading screen, layered title, mouse parallax, a desktop loupe cursor, fullscreen viewing and a reduced-motion still sequence.

## Preview locally

No build or package installation is required. From the repository root:

```sh
python3 -m http.server 8080 --directory dist
```

Open `http://localhost:8080`. Serve the files over HTTP; the animation uses JavaScript modules.

## Checks

With Node.js installed:

```sh
node tests/depth.test.mjs
node tests/startup.test.mjs
```

Deploy `dist/` as the static site root. When editing application modules, update their `?v=` release consistently through the import graph; the startup check verifies this.

Photography is credited to Agus Manaban. This repository does not grant a license to reuse the photographs.
