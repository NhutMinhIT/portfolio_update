"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ArrowDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

/**
 * Fixed at the middle of the right edge (a round button at the bottom right under 1280px): a track
 * that fills as the page scrolls and an arrow that keeps running down. A click goes to the next
 * section; at the end of the page the arrow turns and the click goes back to the top.
 */
export function ScrollRail({ label, backToTop }: { label: string; backToTop: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  const [dark, setDark] = useState(false);

  useGSAP(
    () => {
      gsap.to(".scroll-rail__fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3, onUpdate: (self) => setAtEnd(self.progress > 0.985) },
      });
      const over = new Set<Element>();
      // The dark bands sit outside the rail, so they are looked up on the document, not in the scope.
      document.querySelectorAll<HTMLElement>(".section--teal, .footer").forEach((band) => {
        ScrollTrigger.create({
          trigger: band,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => {
            if (self.isActive) over.add(band);
            else over.delete(band);
            setDark(over.size > 0);
          },
        });
      });
    },
    { scope: rail },
  );

  const go = () => {
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (atEnd) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const nav = document.querySelector("[data-nav]")?.getBoundingClientRect().height ?? 0;
    const next = Array.from(document.querySelectorAll("main > section, body > footer, footer#contact")).find(
      (section) => section.getBoundingClientRect().top > nav + 4,
    );
    next?.scrollIntoView({ behavior, block: "start" });
  };

  const text = atEnd ? backToTop : label;
  return (
    <div ref={rail} className={dark ? "scroll-rail is-dark" : "scroll-rail"} data-end={atEnd ? "" : undefined}>
      <span className="scroll-rail__label" aria-hidden="true">
        {text}
      </span>
      <span className="scroll-rail__track" aria-hidden="true">
        <span className="scroll-rail__fill" />
      </span>
      <button type="button" className="scroll-rail__button" aria-label={text} onClick={go}>
        <span className="scroll-rail__arrow">
          <ArrowDown />
        </span>
      </button>
    </div>
  );
}
