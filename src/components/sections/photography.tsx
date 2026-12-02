"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/anim/reveal";
import { cn } from "@/lib/utils";
import { Portrait } from "./portrait";
import { SectionIntro } from "./section-intro";

/**
 * The stills in the filmstrip. Add real photos to public/images/photography/
 * and list them here; the counter, arrows and swipe switch on by themselves
 * once there is more than one.
 */
const PHOTOS: ReadonlyArray<{ src: string; alt: string }> = [
  {
    src: "/images/portrait.jpg",
    alt: "Professional portrait of Awodeyi Ayoolamikun",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Apple's scroll-deceleration projection: where a flick would come to rest. */
const project = (velocity: number, rate = 0.998) =>
  ((velocity / 1000) * rate) / (1 - rate);

/** Soft edge: the further past the end, the less the strip follows. */
const rubberband = (overshoot: number, size: number) =>
  (overshoot * size * 0.55) / (size + 0.55 * Math.abs(overshoot));

/**
 * Photography, Chapter 02: a filmstrip. One frame at a time, with a counter,
 * arrow keys when focused, buttons, and swipe that tracks the finger 1:1 and
 * hands its speed to a critically damped spring on release.
 */
export const Photography: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const frameRef = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ startX: number; startOffset: number } | null>(
    null,
  );
  const [index, setIndex] = React.useState(0);
  const x = useMotionValue(0);
  const count = PHOTOS.length;
  const multiple = count > 1;

  const width = () => frameRef.current?.clientWidth ?? 1;

  const goTo = React.useCallback(
    (next: number, velocity = 0) => {
      const clamped = Math.max(0, Math.min(count - 1, next));
      setIndex(clamped);
      const target = -clamped * (frameRef.current?.clientWidth ?? 1);
      if (reduceMotion) x.set(target);
      else
        animate(x, target, {
          type: "spring",
          bounce: 0,
          duration: 0.45,
          velocity,
        });
    },
    [count, reduceMotion, x],
  );

  // Keep the current frame aligned when the layout width changes.
  React.useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => x.set(-index * el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, x]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!multiple || drag.current) return; // ignore a second finger
    x.stop();
    drag.current = { startX: event.clientX, startOffset: x.get() };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!drag.current) return;
    const w = width();
    const min = -(count - 1) * w;
    let next = drag.current.startOffset + (event.clientX - drag.current.startX);
    if (next > 0) next = rubberband(next, w);
    else if (next < min) next = min - rubberband(min - next, w);
    x.set(next);
  };

  const onPointerUp = () => {
    if (!drag.current) return;
    drag.current = null;
    const velocity = x.getVelocity();
    const landing = Math.round(-(x.get() + project(velocity)) / width());
    // One frame per flick, however hard the throw.
    goTo(Math.max(index - 1, Math.min(index + 1, landing)), velocity);
  };

  return (
    <Section id="portrait" variant="subtle" spacing="cinematic">
      <Container>
        <SectionIntro
          index="02"
          label="The portrait"
          title={
            <>
              A face behind{" "}
              <span className="text-serif-display-italic">the systems.</span>
            </>
          }
          lede="The work has a name. Before the craft and the case studies, a pause to meet the person: one frame, framed like a still from the film."
        />

        <Reveal>
          <div className="mb-12 grid gap-6 md:grid-cols-12">
            <p className="text-body-lg text-text-secondary reading-width md:col-span-7">
              This is the person behind the craft: the engineer, the founder,
              and the one who ships the work you see on this site.
            </p>
            <p className="text-serif-display-italic text-2xl text-text-secondary md:col-span-5">
              &ldquo;Craft is a person, not a process.&rdquo;
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure
            aria-roledescription={multiple ? "carousel" : undefined}
            aria-label="Photography"
            // One photo: a portrait-sized frame, not a wide strip with empty sides.
            className={multiple ? undefined : "mx-auto max-w-xl"}
          >
            <div
              ref={frameRef}
              tabIndex={multiple ? 0 : undefined}
              onKeyDown={multiple ? onKeyDown : undefined}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className={cn(
                "relative aspect-[3/4] touch-pan-y select-none overflow-hidden rounded-lg border border-border-default bg-surface outline-none focus-visible:ring-2 focus-visible:ring-border-strong",
                multiple &&
                  "md:aspect-auto md:h-[80svh] md:max-h-[56rem] md:min-h-[26rem]",
              )}
            >
              <motion.div className="flex h-full" style={{ x }}>
                {PHOTOS.map((photo, i) => (
                  <div
                    key={photo.src}
                    className="relative h-full w-full shrink-0"
                    aria-hidden={i !== index}
                    aria-roledescription={multiple ? "slide" : undefined}
                  >
                    <Portrait
                      src={photo.src}
                      alt={photo.alt}
                      className="[&_img]:!object-contain"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-border-subtle pt-4">
              <p
                className="font-mono text-caption uppercase tabular-nums tracking-[0.18em] text-text-tertiary"
                aria-live="polite"
              >
                Fig. {pad(index + 1)}
                {multiple && ` / ${pad(count)}`}
              </p>
              <div className="flex items-center gap-4">
                <p className="font-mono text-caption uppercase tracking-[0.18em] text-text-tertiary">
                  Awodeyi Ayoolamikun · 2026
                </p>
                {multiple && (
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => goTo(index - 1)}
                      disabled={index === 0}
                      aria-label="Previous photo"
                      className="grid size-11 place-items-center rounded-md text-text-secondary transition-[color,scale] duration-150 ease-out hover:text-text-primary active:scale-[0.97] disabled:opacity-30"
                    >
                      <ChevronLeft className="size-5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(index + 1)}
                      disabled={index === count - 1}
                      aria-label="Next photo"
                      className="grid size-11 place-items-center rounded-md text-text-secondary transition-[color,scale] duration-150 ease-out hover:text-text-primary active:scale-[0.97] disabled:opacity-30"
                    >
                      <ChevronRight className="size-5" aria-hidden />
                    </button>
                  </div>
                )}
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </Section>
  );
};

Photography.displayName = "Photography";
