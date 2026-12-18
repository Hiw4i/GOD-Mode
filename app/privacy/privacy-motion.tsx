"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function PrivacyMotion({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const mark = scene?.querySelector<HTMLElement>(".privacy-mark");
    const home = scene?.querySelector<HTMLElement>(".privacy-home");
    const cursor = scene?.querySelector<HTMLElement>(".privacy-cursor");
    const dot = scene?.querySelector<HTMLElement>(".privacy-cursor-dot");
    if (!scene || !mark || !home || !cursor || !dot) return;

    const controller = new AbortController();
    const { signal } = controller;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const reveals = Array.from(scene.querySelectorAll<HTMLElement>("[data-reveal]"));
    const redactions = Array.from(scene.querySelectorAll<HTMLElement>(".privacy-redaction"));
    const timers = new Set<number>();
    let revealObserver: IntersectionObserver | undefined;
    let redactionObserver: IntersectionObserver | undefined;

    if (!reduced.matches && "IntersectionObserver" in window) {
      scene.classList.add("has-reveals");
      revealObserver = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }, { threshold: .2, rootMargin: "0px 0px -6% 0px" });
      redactionObserver = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = redactions.indexOf(entry.target as HTMLElement);
          const timer = window.setTimeout(() => {
            entry.target.classList.add("is-visible");
            timers.delete(timer);
          }, 1100 + index * 450);
          timers.add(timer);
          observer.unobserve(entry.target);
        }
      }, { threshold: .6 });
      reveals.forEach((element) => revealObserver?.observe(element));
      redactions.forEach((element) => redactionObserver?.observe(element));
    }

    let progressFrame = 0;
    let pointerFrame = 0;
    let homeBounds: DOMRect | null = null;
    let pointerX = -100;
    let pointerY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let magneticX = 0;
    let magneticY = 0;

    const drawProgress = () => {
      progressFrame = 0;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      const progress = length > 0 ? Math.max(0, Math.min(1, window.scrollY / length)) : 1;
      mark.style.setProperty("--progress", progress.toFixed(4));
    };

    const drawPointer = () => {
      pointerFrame = 0;
      if (!scene.classList.contains("has-pointer") && !magneticX && !magneticY) return;
      cursorX += (pointerX - cursorX) * .22;
      cursorY += (pointerY - cursorY) * .22;
      cursor.style.transform = `translate(${cursorX}px,${cursorY}px)`;
      dot.style.transform = `translate(${pointerX}px,${pointerY}px)`;

      homeBounds ??= home.getBoundingClientRect();
      const dx = pointerX - (homeBounds.left + homeBounds.width / 2);
      const dy = pointerY - (homeBounds.top + homeBounds.height / 2);
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 150) * .35;
      const targetX = dx * pull;
      const targetY = dy * pull;
      magneticX += (targetX - magneticX) * .2;
      magneticY += (targetY - magneticY) * .2;
      if (!pull && Math.hypot(magneticX, magneticY) < .05) {
        magneticX = 0;
        magneticY = 0;
      }
      home.style.setProperty("--mx", `${magneticX.toFixed(1)}px`);
      home.style.setProperty("--my", `${magneticY.toFixed(1)}px`);

      if (Math.hypot(pointerX - cursorX, pointerY - cursorY) > .05
        || Math.hypot(targetX - magneticX, targetY - magneticY) > .05) {
        pointerFrame = window.requestAnimationFrame(drawPointer);
      }
    };

    const updateLayout = () => {
      homeBounds = null;
      if (!progressFrame) progressFrame = window.requestAnimationFrame(drawProgress);
      if (scene.classList.contains("has-pointer") && !pointerFrame) pointerFrame = window.requestAnimationFrame(drawPointer);
    };

    window.addEventListener("scroll", updateLayout, { passive: true, signal });
    window.addEventListener("resize", updateLayout, { signal });
    const resizeObserver = new ResizeObserver(updateLayout);
    resizeObserver.observe(scene);
    drawProgress();

    scene.addEventListener("pointermove", (event) => {
      if (reduced.matches || !fine.matches || event.pointerType === "touch") return;
      scene.classList.add("has-pointer");
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursor.classList.toggle("is-large", event.target instanceof Element && Boolean(event.target.closest("a")));
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(drawPointer);
    }, { passive: true, signal });

    const hidePointer = () => {
      scene.classList.remove("has-pointer");
      cursor.classList.remove("is-large");
      magneticX = 0;
      magneticY = 0;
      home.style.removeProperty("--mx");
      home.style.removeProperty("--my");
      window.cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
    };
    scene.addEventListener("pointerleave", hidePointer, { signal });
    fine.addEventListener("change", hidePointer, { signal });
    reduced.addEventListener("change", hidePointer, { signal });

    return () => {
      controller.abort();
      revealObserver?.disconnect();
      redactionObserver?.disconnect();
      resizeObserver.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      window.cancelAnimationFrame(progressFrame);
      hidePointer();
      scene.classList.remove("has-reveals");
    };
  }, []);

  return <div ref={sceneRef} className="privacy-page">{children}</div>;
}
