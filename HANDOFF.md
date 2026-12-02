# Handoff

## Where we stopped (2 Dec 2026, redesign prep)

Branch `redesign-prep`, committed locally, not pushed. It is stacked on `feat/portfolio-refresh-2026-12` (PR #1 is still open); master is untouched.

Done:
- `docs/redesign/PLAN.md`: direction, two rejected directions, home page section by section, type and colour, motion rules, kept and cut content, 12 numbered asks for the owner, build steps with times.
- `docs/redesign/mock-home.html`: static mock of the new home page using real repo content, with Geist and the images embedded (no network requests). Screenshots beside it: `mock-home-1440.png`, `mock-home-1440-dark.png`, `mock-home-390.png`.
- Checked in a real browser at 1440x900 and 390x844: hero button above the fold at both sizes, no sideways scroll at 390, no console errors, tap targets at least 44px, light and dark both rendered, phone menu opens.

Next:
- Owner answers the asks in PLAN.md (degree wording, Elion URL and start year, which client work may be named, live links, photos) and decides what to do with PR #1 (merge first, or rebuild over it).
- Only then start the build, in the order given in PLAN.md. No `src/` file has changed yet.

Not checked: no build, typecheck or lint (no `src/` changes); no thermos review; no real phones; the mock's scroll fade-in is described in PLAN.md but not built; ideasandadherents.com and the BIC Vercel link could not be confirmed live from this laptop, so the mock does not call either "live".

## Where we stopped (2 Dec 2026, PR #1 refresh)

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
