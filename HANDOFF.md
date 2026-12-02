# Handoff

## Where we stopped (2 Dec 2026)

Branch `feat/portfolio-refresh-2026-12`, pull request open against `master`. Not merged: merging deploys.

Done:
- Featured projects are a hover list. On a mouse, a preview still follows the cursor on a spring; on touch, the still shows inline in the row.
- Photography is a filmstrip: counter, arrow keys, buttons and swipe. It holds only the portrait for now, so the counter and controls stay hidden.
- Removed root clutter (elion-website/, install_uv.ps1, .dev-server.log, a mangled favicon copy, loose certificate PNGs).

Next:
- Owner to add real photos to `public/images/photography/` and list them in `PHOTOS` in `src/components/sections/photography.tsx`.
- Elion and the lead-generation platform have no preview still yet (no real screenshots exist).
- Decide whether to delete `.site-cache/` and `evidence/` (about 30 MB of recordings and cached sites, not used by the site).

Not checked: real phones (only a 390px browser window), and the thermos review.
