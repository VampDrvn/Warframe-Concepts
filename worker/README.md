# Warframe Concept Worker

`worker.js` serves the public catalog API and the Access-protected Workshop publishing route. The public GitHub Pages directory remains at `https://vampdrvn.github.io/Warframe-Concepts/`.

- `GET /api/catalog` is public and returns published frames and weapons from D1. Browser reads are allowed from the public GitHub Pages origin.
- `GET /admin` serves the directory in Workshop mode. Cloudflare Access protects the `/admin*` path, and the Worker independently checks that the authenticated Access email is exactly `christopher.hudson2006@gmail.com`.
- `POST /admin/publish` upserts one frame or weapon into D1 and then merges the published catalog into the GitHub source modules. It is protected by the same Access path and identity check.

- `GET /data/warframes.js` and `GET /data/weapons.js` are public, allow-listed proxies to the corresponding GitHub Pages data modules. They let the Access-protected `/admin` page import its ES modules without protecting public catalog assets.

Apply `schema.sql` to the D1 database bound to the Worker as `DB`. The initial catalog is stored in `data/warframes.js` and `data/weapons.js`; D1 records replace matching IDs and append new ones. GitHub synchronization only upserts by ID and never removes other catalog entries.

The Workshop imports both modules from the public directory and keeps draft edits in the browser. Pressing Publish saves to D1, then updates `data/warframes.js` and `data/weapons.js` on the `main` branch through the GitHub Contents API. Set the Worker secret `GITHUB_CONTENTS_TOKEN` to a fine-grained GitHub token scoped to `VampDrvn/Warframe-Concepts` with **Contents: Read and write**. Do not expose the token in page code. If GitHub synchronization fails, the response and Workshop status explicitly report that the live D1 save succeeded but the repository sync did not.
