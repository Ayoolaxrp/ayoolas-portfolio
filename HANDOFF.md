# Handoff

## Where we stopped (2 Dec 2026)

Branch `feat/portfolio-refresh-2026-12`, pushed. Pull request: https://github.com/Ayoolaxrp/ayoolas-portfolio/pull/1 (against `master`). Not merged: merging deploys.

Done:
- Featured projects are a hover list. On a mouse, a preview still follows the cursor on a spring; on touch, the still shows inline in the row.
- Photography is a filmstrip: counter, arrow keys, buttons and swipe. It holds only the portrait for now, so the counter and controls stay hidden.
- Fixed live 404s: portrait, certificates, logos and favicon now carry the /ayoolas-portfolio prefix through `asset()` in `src/lib/utils.ts`.
- One accent hue site-wide: gradient text is now solid, and the blue secondary accent is aliased to the green.
- Removed root clutter (elion-website/, install_uv.ps1, .dev-server.log, a mangled favicon copy, loose certificate PNGs).

Next:
- Owner review of PR #1, then merge (merging deploys).
- Green still shows beyond the main button (badges, chapter numbers, the "open to" pill, nav underline). Full one-accent rule needs a site-wide pass.
- Owner to add real photos to `public/images/photography/` and list them in `PHOTOS` in `src/components/sections/photography.tsx`.
- Elion and the lead-generation platform have no preview still yet (no real screenshots exist).
- Decide whether to delete `.site-cache/` and `evidence/` (about 30 MB of recordings and cached sites, not used by the site).

Not checked: real phones (only a 390px browser window), and the thermos review.
