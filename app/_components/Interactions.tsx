"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Page-wide effects, mounted once after every section so the pinned work
 * gallery already exists when these scroll triggers measure the page:
 * custom cursor, magnetic buttons, spotlight cards, text reveals, counters.
 */
export default function Interactions() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const listen = <K extends keyof WindowEventMap>(
      type: K,
      handler: (e: WindowEventMap[K]) => void,
      target: Window | Document = window,
    ) => {
      target.addEventListener(type, handler as EventListener, { passive: true });
      cleanups.push(() => target.removeEventListener(type, handler as EventListener));
    };

    // Spotlight cards: feed the pointer position into CSS variables.
    listen("pointermove", (e) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

    // 3D tilt: lean [data-tilt] elements toward the pointer, flat again on leave.
    if (finePointer && !reduceMotion) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const host = el.parentElement ?? el;
        const onMove = (e: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          el.style.setProperty("--rx", `${(x * 14).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${(-y * 10).toFixed(2)}deg`);
        };
        const onLeave = () => {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        };
        host.addEventListener("pointermove", onMove);
        host.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          host.removeEventListener("pointermove", onMove);
          host.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    // Custom cursor: a dot that tracks exactly and a ring that trails it.
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (finePointer && dot && ring && label) {
      document.documentElement.classList.add("has-cursor");
      cleanups.push(() => document.documentElement.classList.remove("has-cursor"));

      const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

      listen("pointermove", (e) => {
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
        gsap.to([dot, ring], { opacity: 1, duration: 0.3, overwrite: "auto" });
      });
      // Pointer left the window entirely (no element it moved into).
      listen("pointerout", (e) => {
        if (!e.relatedTarget) gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
      });
      listen("pointerover", (e) => {
        const target = e.target as Element | null;
        const labelled = target?.closest?.<HTMLElement>("[data-cursor-label]");
        const interactive = target?.closest?.("a, button, input, textarea, label, [data-cursor]");
        label.textContent = labelled?.dataset.cursorLabel ?? "";
        ring.classList.toggle("has-label", Boolean(labelled));
        ring.classList.toggle("is-hover", Boolean(interactive) && !labelled);
      });
    }

    // Magnetic buttons pull toward the pointer and spring back.
    if (finePointer && !reduceMotion) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    // Scroll reveals and counters.
    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 120,
              duration: 1.1,
              stagger: 0.06,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });

      gsap.set("[data-fade]", { y: 60, autoAlpha: 0 });
      ScrollTrigger.batch("[data-fade]", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            stagger: 0.09,
            ease: "expo.out",
            overwrite: true,
          }),
      });

      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const counter = { value: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(counter, {
          value: end,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      });
    });

    // Re-measure once fonts and images settle, since both change layout.
    const refresh = () => ScrollTrigger.refresh();
    listen("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true">
        <div ref={dotRef} className="cursor-dot" />
        <div ref={ringRef} className="cursor-ring">
          <span ref={labelRef} className="cursor-label" />
        </div>
      </div>
    </>
  );
}
