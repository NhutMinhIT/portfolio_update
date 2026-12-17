"use client";

import gsap from "gsap";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Content } from "../data/content";
import { ArrowLeft, ArrowRight, Close, Expand, External } from "./icons";

/**
 * A masonry of whole photographs (each keeps its own aspect ratio) and a viewer: a native <dialog>
 * with the photo large, its event, the counter, the previous and next photos (arrow keys too) and
 * Escape or a click outside the photo to close.
 */
export function Moments({ content }: { content: Content }) {
  const { moments } = content;
  const items = moments.items;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);

  const show = useCallback(
    (next: number) => {
      setIndex((next + items.length) % items.length);
    },
    [items.length],
  );

  const open = (at: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setIndex(at);
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    document.body.classList.add("nav-locked");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(dialog, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.fromTo(stageRef.current, { scale: 0.94, y: 20 }, { scale: 1, y: 0, duration: 0.5, ease: "power3.out" });
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.body.classList.remove("nav-locked");
      openerRef.current?.focus();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") show(index + 1);
      if (event.key === "ArrowLeft") show(index - 1);
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [index, show]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".lightbox__img", { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
  }, [index]);

  const current = items[index];

  return (
    <section className="section section--blush" id="moments" aria-labelledby="moments-h">
      <div className="container">
        <header className="section-head section-head--row">
          <div className="section-head" style={{ margin: 0 }}>
            <p className="eyebrow">{moments.eyebrow}</p>
            <h2 id="moments-h" data-split>
              {moments.title}
            </h2>
            <p className="lead" data-reveal>
              {moments.intro}
            </p>
          </div>
          <p className="moments__count" data-reveal>
            <strong>{items.length}</strong>
            {moments.photosLabel}
          </p>
        </header>

        <ul className="masonry">
          {items.map((item, at) => (
            <li className="masonry__item" key={item.photo.src} data-moment>
              <button
                type="button"
                className="moment"
                aria-label={`${moments.open}: ${item.alt}`}
                onClick={(event) => open(at, event.currentTarget)}
              >
                <Image
                  src={item.photo}
                  alt=""
                  placeholder="blur"
                  sizes="(min-width: 1100px) 387px, (min-width: 700px) 50vw, 100vw"
                />
                <span className="moment__label">{item.title}</span>
                <span className="moment__zoom" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onClick={(event) => {
          if (event.target === event.currentTarget || event.target === stageRef.current) dialogRef.current?.close();
        }}
      >
        <div className="lightbox__top">
          <span className="lightbox__count">
            {index + 1} / {items.length}
          </span>
          <button type="button" className="icon-btn" aria-label={moments.close} onClick={() => dialogRef.current?.close()}>
            <Close />
          </button>
        </div>
        <div className="lightbox__stage" ref={stageRef}>
          <Image
            key={current.photo.src}
            className="lightbox__img"
            src={current.photo}
            alt={current.alt}
            placeholder="blur"
            sizes="90vw"
          />
          <button type="button" className="icon-btn lightbox__nav lightbox__nav--prev" aria-label={moments.previous} onClick={() => show(index - 1)}>
            <ArrowLeft />
          </button>
          <button type="button" className="icon-btn lightbox__nav lightbox__nav--next" aria-label={moments.next} onClick={() => show(index + 1)}>
            <ArrowRight className="" />
          </button>
        </div>
        <div className="lightbox__bottom">
          <p className="lightbox__title" id="lightbox-title">
            {current.title}
          </p>
          {current.link ? (
            <a className="text-link" href={current.link.href} target="_blank" rel="noopener noreferrer">
              {current.link.label}
              <External size={16} />
            </a>
          ) : null}
        </div>
      </dialog>
    </section>
  );
}
