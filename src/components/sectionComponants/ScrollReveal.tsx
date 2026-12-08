"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  enabled?: boolean;
}

export default function ScrollReveal({ children, enabled = true }: ScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root || typeof window.IntersectionObserver === "undefined") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};

    function start() {
      stop();
      if (motion.matches || !root) return;

      const blocks = Array.from(root.children).flatMap((child) => {
        // Keep each carousel intact; animate content blocks rather than moving slides.
        if (child.matches(".max_width") && !child.querySelector(":scope > .swiper")) {
          return Array.from(child.children);
        }
        return [child];
      }).flatMap((block) => {
        // Long room stacks reveal room by room, including on smaller screens.
        if (block.getBoundingClientRect().height > window.innerHeight * 0.9 &&
            block.children.length > 1 && !block.matches(".swiper, .gallery-carousel") &&
            !block.querySelector(":scope > .swiper")) {
          return Array.from(block.children);
        }
        return [block];
      }).filter((block): block is HTMLElement => block instanceof HTMLElement);

      const enter = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-reveal-visible");
        }
      }, { rootMargin: "0px 0px -10% 0px" });

      // A wider exit boundary prevents the 28px entrance motion retriggering itself.
      const leave = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            entry.target.classList.remove("is-reveal-visible", "reveal-initial");
          }
        }
      }, { rootMargin: "32px 0px 32px 0px" });

      for (const block of blocks) {
        const siblings = Array.from(block.parentElement?.children ?? []);
        block.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(block), 4) * 0.12}s`);
        const bounds = block.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > 0) {
          block.classList.add("is-reveal-visible", "reveal-initial");
        }
        block.classList.add("scroll-reveal-block");
        enter.observe(block);
        leave.observe(block);
      }

      stop = () => {
        enter.disconnect();
        leave.disconnect();
        for (const block of blocks) {
          block.classList.remove("scroll-reveal-block", "is-reveal-visible", "reveal-initial");
          block.style.removeProperty("--reveal-delay");
        }
      };
    }

    start();
    motion.addEventListener("change", start);
    return () => {
      stop();
      motion.removeEventListener("change", start);
    };
  }, [enabled]);

  if (!enabled) return <>{children}</>;

  return <div ref={rootRef} className="scroll-reveal-root">{children}</div>;
}
