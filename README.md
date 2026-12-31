# Paningkamot

A landscape photographic book by **Agus Manaban**. Drag from high or low on a sheet to peel it; vertical movement changes the fold. Desktop and mobile use the same 3:2 page format. Portrait photographs remain uncropped. Gallery thumbnails return to the selected page.

## Run locally

No build or package installation is needed:

```sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. Deploy `dist/` as the static root.

## Checks

```sh
node tests/interactions.test.mjs
node tests/fold.test.mjs
node tests/startup.test.mjs
```

Grabfold 0.2.0 is vendored locally under its included MIT license. No external CDN, music, or WebGL requirement. The [former desktop depth gallery](https://github.com/jlcuenca00/paning-kamot/tree/368d5c3d064898ec603bd2403a4e25a95ff25c0b) remains preserved in Git history for reuse separately. `DECISIONLOG.md` records the design changes.

Photography remains credited to Agus Manaban; this repository grants no image reuse license.
