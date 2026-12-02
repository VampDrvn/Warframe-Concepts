# Warframe Concept Worker

`worker.js` serves the public catalog API and the Access-protected Workshop publishing route. The public GitHub Pages directory remains at `https://vampdrvn.github.io/Warframe-Concepts/`.

- `GET /api/catalog` is public and returns published frames and weapons from D1. Browser reads are allowed from the public GitHub Pages origin.
- `GET /admin` serves the directory in Workshop mode. Cloudflare Access protects the `/admin*` path, and the Worker independently checks that the authenticated Access email is exactly `christopher.hudson2006@gmail.com`.
- `POST /admin/publish` upserts one frame or weapon into D1 and is protected by the same Access path and identity check.

- `GET /data/warframes.js` and `GET /data/weapons.js` are public, allow-listed proxies to the corresponding GitHub Pages data modules. They let the Access-protected `/admin` page import its ES modules without protecting public catalog assets.

Apply `schema.sql` to the D1 database bound to the Worker as `DB`. The initial catalog is stored in `data/warframes.js` and `data/weapons.js`; records returned by the Worker replace matching seed IDs and add new concepts.

The Workshop imports both modules from the public directory and keeps draft edits in the browser. Pressing Publish sends a single frame or weapon to D1; the public directory merges those published records into the initial data without requiring code export or copy/paste.
