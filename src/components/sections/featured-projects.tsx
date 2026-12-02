"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/anim/reveal";
import { asset, cn } from "@/lib/utils";
import { SectionIntro } from "./section-intro";
import { FEATURED_PROJECTS } from "@/lib/projects";

/**
 * Preview stills, cut from the screen recordings in /evidence. Projects
 * without a real recording get no preview rather than a made-up one.
 */
const PREVIEWS: Record<string, { src: string; alt: string }> = {
  "gadget-cartel": {
    src: "/images/projects/gadget-cartel.jpg",
    alt: "Gadget Cartel home page",
  },
  "ideas-and-adherents": {
    src: "/images/projects/ideas-and-adherents.jpg",
    alt: "Ideas & Adherents home page",
  },
  "personal-portfolio": {
    src: "/images/projects/personal-portfolio.jpg",
    alt: "Personal portfolio home page",
  },
};

/**
 * pointer-fine: (a mouse) gets the cursor preview; touch gets the inline
 * thumbnail instead.
 *
 * FeaturedProjects, Chapter 04: a hover index. One row per project; on a
 * mouse, a preview still follows the cursor on a critically damped spring
 * and the other rows step back. On touch the still sits inline in the row.
 */
export const FeaturedProjects: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = React.useState<string | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 260, damping: 32, mass: 0.6 };
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const onPointerMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    x.set(event.clientX);
    y.set(event.clientY);
  };

  const onRowEnter = (slug: string) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    // First entry: start at the cursor instead of flying in from the corner.
    if (!active) {
      springX.jump(event.clientX);
      springY.jump(event.clientY);
    }
    setActive(PREVIEWS[slug] ? slug : null);
  };

  return (
    <Section id="projects" variant="default" spacing="cinematic">
      <Container>
        <SectionIntro
          index="04"
          label="The work"
          title={
            <>
              Real work, honestly{" "}
              <span className="text-serif-display-italic">labelled.</span>
            </>
          }
          lede="The craft becomes proof. Four selected chapters from the portfolio, numbered like a table of contents. Each row opens into a full case study: problem, architecture, and lessons."
        />

        <Reveal>
          <ul
            className="group/list flex flex-col divide-y divide-border-subtle border-y border-border-subtle"
            onPointerMove={onPointerMove}
            onPointerLeave={() => setActive(null)}
          >
            {FEATURED_PROJECTS.map((project, index) => {
              const preview = PREVIEWS[project.slug];
              return (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    onPointerEnter={onRowEnter(project.slug)}
                    className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 py-12 transition-opacity duration-200 ease-out group-hover/list:opacity-45 hover:!opacity-100 focus-visible:!opacity-100 md:py-16"
                  >
                    <span className="col-span-2 md:col-span-1">
                      <span className="text-serif-display-italic text-2xl text-text-tertiary md:text-3xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>

                    <span className="col-span-10 md:col-span-7">
                      <span className="block text-h2 text-text-primary">
                        {project.title}
                      </span>
                      <span className="mt-4 block max-w-xl text-body-md text-text-secondary reading-width">
                        {project.summary}
                      </span>
                      <span className="mt-5 block font-mono text-caption uppercase tracking-[0.14em] text-text-tertiary">
                        {project.technologies.slice(0, 4).join(" · ")}
                      </span>
                      {preview && (
                        <span className="relative mt-6 block aspect-[16/10] max-w-md overflow-hidden rounded-md border border-border-subtle pointer-fine:hidden">
                          <Image
                            src={asset(preview.src)}
                            alt={preview.alt}
                            fill
                            sizes="(min-width: 768px) 28rem, 90vw"
                            className="object-cover object-top"
                          />
                        </span>
                      )}
                    </span>

                    <span className="col-span-12 flex items-center justify-between gap-3 md:col-span-4 md:mt-0 md:justify-end md:pl-4">
                      <Badge variant={project.tone}>{project.status}</Badge>
                      <span className="inline-flex items-center gap-1.5 text-body-sm text-text-tertiary transition-colors duration-200 ease-out group-hover:text-text-primary">
                        Case study
                        <ArrowRight
                          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                          aria-hidden
                        />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Cursor-following preview. Decorative: the inline thumbnails and
            row text carry the same information for touch and screen readers. */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden pointer-fine:block"
          style={{
            x: reduceMotion ? x : springX,
            y: reduceMotion ? y : springY,
          }}
        >
          <div
            className={cn(
              "relative aspect-[16/10] w-[24rem] translate-x-8 -translate-y-1/2 overflow-hidden rounded-md border border-border-default bg-surface shadow-xl transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-opacity",
              active ? "scale-100 opacity-100" : "scale-95 opacity-0",
              reduceMotion && "scale-100",
            )}
          >
            {Object.entries(PREVIEWS).map(([slug, preview]) => (
              <Image
                key={slug}
                src={asset(preview.src)}
                alt=""
                fill
                loading="eager"
                sizes="24rem"
                className={cn(
                  "object-cover object-top transition-opacity duration-200 ease-out",
                  active === slug ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
        </motion.div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex justify-center md:justify-start">
            <Button asChild size="md" variant="secondary">
              <Link href="/projects">
                All case studies
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
};

FeaturedProjects.displayName = "FeaturedProjects";
