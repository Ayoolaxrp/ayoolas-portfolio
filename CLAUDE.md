# ayoolas-portfolio

Personal portfolio. Next.js 16 static export, React 19, Tailwind v4, GSAP, Lenis, framer-motion. pnpm 9.

- Live at https://ayoolaxrp.github.io/ayoolas-portfolio/. Every push to `master` deploys through GitHub Actions, so work on a branch and open a pull request.
- The site is served from a subpath. Build the way CI does: `BASE_PATH=/ayoolas-portfolio pnpm build`. Plain `<img src="/images/...">` misses the subpath; use `next/image`.
- Before calling a change done: `pnpm typecheck`, `pnpm lint`, the build above, then load `out/` under `/ayoolas-portfolio/` in a real browser at desktop and 390px and check that images return 200.
- Don't invent facts about the owner: no made-up projects, stats or testimonials.
- Respect `prefers-reduced-motion` in every animation.

## Skills for this project

- apple-design: springs, swipe and momentum, and reduced-motion for the interactive sections.
- emil-design-eng: easing, timing and press feedback, so small details feel right.
- design-motion-principles: checks that each animation has a purpose and isn't decorative noise.
- impeccable: layout, type and colour reviews of the pages.
- web-design-guidelines: accessibility and interface checks before a pull request.
- break-ui: tries to break the UI (odd widths, long text, keyboard only) before shipping.
