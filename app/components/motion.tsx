"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const q = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector);

/**
 * Every animation on the page, driven by data attributes in the markup:
 *   data-intro       the hero's opening sequence (line, orb, blob, portrait, fade, pop, badge, nav)
 *   data-split       a heading whose lines rise out of a mask when it scrolls into view
 *   data-reveal      a block that rises in ("card" and "row" change the distance, "photo" unmasks)
 *   data-count       a number that counts up once
 *   data-magnetic    a button that leans toward the pointer
 *   data-parallax    a decoration that drifts while its section scrolls past
 * Under prefers-reduced-motion nothing moves and everything is shown as it rests.
 */
export function Motion() {
  useGSAP(() => {
    const root = document.documentElement;

    /* The bar: a hairline once the page has scrolled, and the word of the section in view. */
    const nav = document.querySelector("[data-nav]");
    ScrollTrigger.create({
      start: 8,
      end: "max",
      onToggle: (self) => nav?.classList.toggle("is-scrolled", self.isActive),
    });
    const links = q("[data-nav-link]");
    links.forEach((link) => {
      const section = document.getElementById(link.dataset.navLink ?? "");
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          links.forEach((other) => other.removeAttribute("data-active"));
          if (self.isActive) link.setAttribute("data-active", "");
        },
      });
    });

    /* The experience timeline: each company's marker fills when its card reaches the middle. */
    q("[data-job]").forEach((job) => {
      ScrollTrigger.create({
        trigger: job,
        start: "top 62%",
        onEnter: () => job.classList.add("is-reached"),
        onLeaveBack: () => job.classList.remove("is-reached"),
      });
    });

    const mm = gsap.matchMedia();
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", fine: "(hover: hover) and (pointer: fine)" },
      (context) => {
        const { motion, fine } = context.conditions as { motion: boolean; fine: boolean };
        root.classList.remove("motion-pending");
        if (!motion) return;
        const cleanups: (() => void)[] = [];

        /* 1. The hero opens. */
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from('[data-intro="nav"]', { y: -24, opacity: 0, duration: 0.7 }, 0)
          .from('[data-intro="role"]', { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.05)
          .from('[data-intro="line"]', { yPercent: 100, opacity: 0, duration: 1.05, stagger: 0.12, ease: "power4.out" }, 0.1)
          .from('[data-intro="blob"]', { scale: 0.4, rotation: -30, opacity: 0, transformOrigin: "50% 50%", duration: 1.4, stagger: 0.14, ease: "expo.out" }, 0.2)
          .from('[data-intro="portrait"]', { yPercent: 16, opacity: 0, duration: 1.3, ease: "expo.out" }, 0.35)
          .from('[data-intro="orb"]', { scale: 0, duration: 1.3, ease: "elastic.out(1, 0.5)" }, 0.55)
          .from('[data-intro="fade"]', { y: 26, opacity: 0, duration: 0.85, stagger: 0.08 }, 0.55)
          .from('[data-intro="pop"]', { scale: 0, duration: 0.8, stagger: 0.1, ease: "back.out(2.6)" }, 0.9)
          .from('[data-intro="badge"]', { y: 34, scale: 0.88, opacity: 0, duration: 0.9, stagger: 0.16, ease: "back.out(1.7)" }, 1)
          .call(() => {
            /* Then the shapes keep breathing. */
            gsap.to(".hero__blob--teal", { rotation: 9, scale: 1.04, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 50%" });
            gsap.to(".hero__blob--yellow", { rotation: -11, y: -14, duration: 8.5, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 50%" });
            gsap.to(".badge--users", { y: -10, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
            gsap.to(".badge--paper", { y: 10, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
            gsap.to(".badge--cap", { y: -8, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.4 });
            gsap.to(".hero__dot--coral", { y: -18, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
            gsap.to(".hero__ring", { rotation: 360, duration: 24, ease: "none", repeat: -1 });
            gsap.to(".hero__orb", { scale: 1.06, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
          });

        /* The hero's picture drifts slower than the page. */
        gsap.to(".hero__visual", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });

        /* 2. Headings rise line by line. */
        q("[data-split]").forEach((heading) => {
          SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.05,
                stagger: 0.1,
                ease: "power4.out",
                scrollTrigger: { trigger: heading, start: "top 88%", once: true },
              }),
          });
        });

        /* 3. Blocks rise in, in small batches. */
        const batch = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
          if (!document.querySelector(selector)) return;
          gsap.set(selector, from);
          ScrollTrigger.batch(selector, {
            start: "top 90%",
            once: true,
            onEnter: (elements) =>
              gsap.to(elements, { ...to, overwrite: true, clearProps: "transform", ease: "power3.out" }),
          });
        };
        batch('[data-reveal=""], [data-reveal="row"]', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 });
        batch('[data-reveal="card"]', { y: 60, scale: 0.97, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.1, stagger: 0.12 });
        batch(".section--teal [data-chip]", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.025, ease: "back.out(2)" });
        batch("[data-moment]", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 });

        q('[data-reveal="photo"]').forEach((frame) => {
          const image = frame.querySelector("img");
          gsap
            .timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } })
            .from(frame, { clipPath: "inset(18% 18% 18% 18% round 32px)", duration: 1.3, ease: "expo.out" })
            .from(image, { scale: 1.25, duration: 1.6, ease: "expo.out", clearProps: "transform" }, 0);
        });

        /* 4. Numbers count up once. */
        q("[data-count]").forEach((number) => {
          const end = Number(number.dataset.count);
          const format = new Intl.NumberFormat(number.dataset.locale);
          const state = { value: 0 };
          gsap.to(state, {
            value: end,
            duration: 2.2,
            ease: "power2.out",
            scrollTrigger: { trigger: number, start: "top 90%", once: true },
            onUpdate: () => {
              number.textContent = format.format(Math.round(state.value));
            },
          });
        });

        /* 5. The timeline line fills as the companies scroll past. */
        gsap.fromTo(
          "[data-timeline-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-timeline]", start: "top 62%", end: "bottom 62%", scrub: 0.6 },
          },
        );

        /* 6. Decorations drift. */
        q("[data-parallax]").forEach((shape) => {
          gsap.to(shape, {
            y: Number(shape.dataset.parallax) * 5,
            ease: "none",
            scrollTrigger: { trigger: shape.closest("section") ?? shape, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        gsap.to("[data-float]", { y: -22, rotation: 12, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 });

        /* 7. The name runs along the footer, faster while the page scrolls. */
        const track = document.querySelector("[data-name-marquee]");
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
          ScrollTrigger.create({
            trigger: "#contact",
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5);
              gsap.to(loop, {
                timeScale: boost,
                duration: 0.25,
                overwrite: true,
                onComplete: () => {
                  gsap.to(loop, { timeScale: 1, duration: 1.2 });
                },
              });
            },
          });
        }

        /* 8. Buttons lean toward the pointer. */
        if (fine) {
          q("[data-magnetic]").forEach((button) => {
            const xTo = gsap.quickTo(button, "x", { duration: 0.45, ease: "power3" });
            const yTo = gsap.quickTo(button, "y", { duration: 0.45, ease: "power3" });
            const move = (event: PointerEvent) => {
              const box = button.getBoundingClientRect();
              xTo((event.clientX - box.left - box.width / 2) * 0.22);
              yTo((event.clientY - box.top - box.height / 2) * 0.32);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            button.addEventListener("pointermove", move);
            button.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              button.removeEventListener("pointermove", move);
              button.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => cleanups.forEach((cleanup) => cleanup());
      },
    );
  });

  return null;
}
