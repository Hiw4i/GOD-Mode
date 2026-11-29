"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Download, Gem, LayoutDashboard, ListOrdered } from "lucide-react";

const sections = [
  { id: "focus-intro", label: "How it works", icon: ListOrdered },
  { id: "features", label: "Features", icon: LayoutDashboard },
  { id: "download", label: "Download", icon: Download },
  { id: "support", label: "Support", icon: Gem },
] as const;

const CLOSE_DELAY = 340;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const focusTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  const openMenu = () => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    setOpen(true);
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = window.requestAnimationFrame(() => setVisible(true));
    });
    focusTimerRef.current = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    }, 120);
  };

  const closeMenu = useCallback(() => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    setVisible(false);
    timerRef.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", open);
    document.querySelector("main")?.toggleAttribute("inert", open);
    document.querySelector(".nav-right")?.toggleAttribute("inert", open);
    window.dispatchEvent(new CustomEvent("godmode:modal", {
      detail: { open: open || root.classList.contains("modal-open") },
    }));

    if (!open) {
      if (wasOpenRef.current) toggleRef.current?.focus({ preventScroll: true });
      wasOpenRef.current = false;
      return;
    }
    wasOpenRef.current = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = [
        ...(menuRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
        toggleRef.current,
      ].filter((element): element is HTMLElement => Boolean(element));
      const first = focusables[0];
      const last = focusables.at(-1);
      if (!first || !last) return;
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === toggleRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const logo = document.querySelector<HTMLElement>(".nav-logo");
    const onLogoClick = () => closeMenu();
    logo?.addEventListener("click", onLogoClick);

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      logo?.removeEventListener("click", onLogoClick);
    };
  }, [open, closeMenu]);

  useEffect(() => () => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    document.documentElement.classList.remove("menu-open");
    document.querySelector("main")?.removeAttribute("inert");
    document.querySelector(".nav-right")?.removeAttribute("inert");
  }, []);

  return (
    <div className="mobile-nav">
      <button
        ref={toggleRef}
        className={`mobile-nav-toggle${open ? " is-open" : ""}`}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => (open ? closeMenu() : openMenu())}
      >
        <span className="mobile-nav-bars" aria-hidden="true"><span /><span /><span /></span>
      </button>
      <nav
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${visible ? " is-visible" : ""}`}
        aria-label="Sections"
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="mobile-menu-list">
          {sections.map(({ id, label, icon: Icon }, index) => (
            <li key={id} style={{ "--i": index } as CSSProperties}>
              <a href={`#${id}`} data-section-nav onClick={closeMenu}>
                <span className="mobile-menu-icon"><Icon aria-hidden="true" /></span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
