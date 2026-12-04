# Portfolio redesign plan

Plan only: nothing in `src/` has changed. Branch `redesign-prep` is stacked on PR #1's branch. Open `docs/redesign/mock-home.html` in a browser; screenshots sit beside it.

## Direction

A calm, light page that leads with Ayoola's face and his real work: one plain sentence, real screenshots where they exist, and nothing decorative where they do not.

For recruiters, possible Elion clients and collaborators. Design sources: design-taste-frontend, apple-design, emil-design-eng.

## Two directions rejected

1. Terminal dark mode (mono type, grid lines). It is the default developer look, and Elion's buyers are business owners, not engineers.
2. Cinematic scroll story (pinned chapters, kinetic type). With 3 real screenshots and 1 photo, the motion would carry empty content, and it needs GSAP and Lenis.

## Home page

1. Header: wordmark, About, Projects, one "Get in touch" button. A Menu disclosure on phones. It scrolls away, as today.
2. Hero: "I build AI systems that remove repetitive work." (two lines), one line about him, two buttons, portrait on the right. The button shows without scrolling at 1440x900 and 390x844.
3. Selected projects: Ideas & Adherents and Gadget Cartel as large tiles with real stills. "Also built" lists Cold Email Automation, the RBAC demo and the BIC site as text rows. No real screenshot, no picture.
4. Elion: a tinted band with what it is, three plain lines on how it works, a link to the case study.
5. About: two short paragraphs, two grouped lists (Now, Recognition and writing), a three-row tools list.
6. Contact: one sentence, the email as the largest link, the button, WhatsApp, LinkedIn, GitHub.
7. Footer: copyright, links, light/dark switch.

Routes stay. The nav drops "Home" (the wordmark links home) and "Contact" (it becomes the button). See ask 11.

## Type and colour

Geist for everything, Geist Mono for small meta lines. Emphasis is weight: no serif, no italics, no gradient text. Headline 54px with tight tracking, body 17px.

Light first, dark by system setting plus a footer switch. Off-white #f4f5f2, off-black #101412, one accent (a deeper Elion emerald): #0a7350 on light, #3fd496 on dark. Text contrast is 4.9 to 1 or better. One 12px radius, no shadows. The pink in the Ideas & Adherents still is the client's.

## Motion rules

1. Motion shows hierarchy or confirms a press. Nothing loops or follows the cursor.
2. Hero rises 10px and fades in, 420ms, 70ms stagger. Project tiles fade in once on scroll (IntersectionObserver, no library).
3. Press: scale 0.97, 120ms. Hover (mouse only): image scales 1.02, underline turns green, 160 to 240ms. One curve: cubic-bezier(0.23, 1, 0.32, 1).
4. Only transform and opacity. Reduced motion: nothing moves.
5. Cut (veto any): custom cursor, preloader, background atmosphere and grain, scroll bar and cue, command palette, animated favicon, cursor-following preview, magnetic buttons (all decoration or friction), Lenis and GSAP (scroll hijack, weight), lucide-react (stock icons; text links replace them).

## Content

Kept: portrait, name, positioning idea, Elion thesis, the five projects above, degree, awards, the book, Office certificates (on /about), contact links.

Cut: the four "What I build" cards (they repeat the projects; "Trading" has no project), 10-category skills rail, values, interest icons, philosophy cards, photo filmstrip (one photo), numbered chapter and small-caps labels, coloured status badges, filler metrics ("01 company", "AI first product line", "0 invented metrics", "11 static routes"), every em dash in the source text.

## What I need from you

1. Degree: the repo says B.Sc. Software Engineering with a Data Science minor. Right, or Computer Science? software is right 
2. Elion: start year (about page says "Now", timeline says 2026). Is "AI automation agency in Nigeria" right? yeh started this year in July and it is an agency 
3. Links, one answer per project (the mock calls nothing "live" yet). Elion: elion-sooty.vercel.app answers but its repo is a private dashboard; is it the public site? Ideas & Adherents: ideasandadherents.com gave 404 (www would not connect) on 2 Dec. Babcock Investors Club: the Vercel link gives 404. Gadget Cartel: no deployed URL. Cold Email and RBAC: private repos; the LinkedIn audit says each needs a cleaned public copy. Which links go on the site?elion-sooty.vercel.app is the elion website the vercel url of it and just do what you need to update all those details and find the proper working links for each 
4. Real numbers you can stand behind: Elion clients or projects shipped, people using Ideas & Adherents, leads the pipeline has run, emails sent through the cold email flow. Say "none yet" if there are none. Nothing gets made up.none 
5. Lead Generation platform: the LinkedIn audit says its copy was written without checking source and it names a client. Rewrite from the real repo and feature it, or leave it off? rewrite the repo 
6. Ingenuity HR: the site says Paused, but the repo deploys to ingenuityhrm.com and was pushed 28 Nov. Real status, and can it be shown? real status can be shown 
7. Real builds missing from the site (US & Co Client Desk, ODIN, Wellspring Foundation, statement converter): which can be named, and in what words?only wellsprings 
8. Trading and Pine Script: is there a project behind it, or do I cut it? my crypto trading bot that i never got to finishing 
9. Photos: 3 to 5 more originals; stills for Cold Email, RBAC and Elion; a clean production-build still for Gadget Cartel (the current one shows the Next.js dev badge).you can make the featured images better 
10. List "Personal Portfolio" as a project? The LinkedIn audit said no.no then 
11. Light first? Nav without Home and Contact? yes 
12. PR #1: merge first (merging deploys), or rebuild over it? The redesign replaces its hover list and filmstrip.replace 

## Build steps

1. You answer the asks and settle PR #1. 20 min.
2. Tokens, Geist through next/font, light and dark. 1.5 h.
3. Clean `projects.ts`, `about.ts`, `site.config.ts`: dashes, filler metrics, unproven claims, plain statuses. 2 h.
4. Remove the cut items from the layout, then gsap, lenis, lucide-react. 1 h.
5. Header, footer, skip link, phone menu. 1.5 h.
6. Home sections in order: hero 1.5 h, projects 2 h, Elion 1 h, about 1.5 h, contact 1 h.
7. Motion pass and reduced-motion check. 1.5 h.
8. Inner pages on the same tokens (projects, case study, about, contact, 404, share image). 6 h.
9. Checks: typecheck, lint, `BASE_PATH=/ayoolas-portfolio pnpm build`, real browser at 1440 and 390, both themes. 2 h.
10. Ship gate on the diff (ponytail review, blast radius, thermos), then a PR. 1.5 h.

About 25 hours: roughly three working days once the asks are answered.
