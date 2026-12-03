"use client";

import Image from "next/image";
import { Grid2X2, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ModalId = "crypto" | "download";

const addresses = [
  ["USDT (SOL)", "73d8tty76NzLtXSndvL7wxcQBi2Jppx67RFpixKa8ZHr"],
  ["BTC", "bc1q88vepyde7q20hu336wax7s9fl8hp3ra0m0fxmn"],
  ["ETH", "0x6601094f0A8f7287Bb9236f210c06d0DF5AF7e50"],
  ["SOL", "73d8tty76NzLtXSndvL7wxcQBi2Jppx67RFpixKa8ZHr"],
] as const;

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" stroke="none" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export function ModalSystem() {
  const [open, setOpen] = useState<ModalId | null>(null);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [copied, setCopied] = useState<number | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const showModal = (id: ModalId) => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
    setOpen(id);
    setVisible(false);
    animationFrameRef.current = window.requestAnimationFrame(() => {
      animationFrameRef.current = window.requestAnimationFrame(() => setVisible(true));
    });
  };

  const closeModal = () => {
    if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => setOpen(null), 400);
  };

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-open-modal]") : null;
      const id = target?.dataset.openModal as ModalId | undefined;
      if (id !== "crypto" && id !== "download") return;
      event.preventDefault();
      returnFocusRef.current = target;
      showModal(id);
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    document.documentElement.classList.toggle("modal-open", Boolean(open));
    window.dispatchEvent(new CustomEvent("godmode:modal", { detail: { open: Boolean(open) } }));
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("button, a, input")?.focus());
    } else {
      returnFocusRef.current?.focus();
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => () => {
    if (animationFrameRef.current !== null) window.cancelAnimationFrame(animationFrameRef.current);
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, []);

  const flashSelected = (value: string) => {
    setSelected(value);
    window.setTimeout(() => setSelected((current) => current === value ? null : current), 2000);
  };

  const copy = async (value: string, index: number) => {
    let copiedOk = false;
    try {
      await navigator.clipboard.writeText(value);
      copiedOk = true;
    } catch {
      // Clipboard access can be denied; fall back to the legacy copy path.
      try {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        copiedOk = document.execCommand("copy");
        input.remove();
      } catch {
        copiedOk = false;
      }
    }
    if (!copiedOk) return;
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    setCopied(index);
    copyTimerRef.current = window.setTimeout(
      () => setCopied((current) => current === index ? null : current),
      2000,
    );
  };

  if (!open) return null;

  return (
    <div className={`modal-overlay${visible ? " open" : ""}`} onMouseDown={(event) => event.target === event.currentTarget && closeModal()}>
      <div ref={dialogRef} className="modal glass-card" role="dialog" aria-modal="true" aria-labelledby={`${open}-modal-title`}>
        <button className="modal-close" type="button" aria-label="Close modal" onClick={closeModal}>×</button>

        {open === "crypto" && (
          <>
            <h3 className="modal-title" id="crypto-modal-title">Crypto Addresses</h3>
            {addresses.map(([label, address], index) => (
              <div className="modal-item" key={label}>
                <span className="modal-label">{label}</span>
                <code
                  className={`modal-address${copied === index ? " copied" : ""}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => void copy(address, index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      void copy(address, index);
                    }
                  }}
                >{address}</code>
              </div>
            ))}
          </>
        )}

        {open === "download" && (
          <>
            <h3 className="modal-title" id="download-modal-title">Choose Your Platform</h3>
            <div className="download-os-grid">
              {[
                { id: "android", icon: <Smartphone />, label: "Android", available: true },
                { id: "ios", icon: <Smartphone />, label: "iOS", available: false },
                { id: "windows", icon: <Grid2X2 />, label: "Windows", available: true },
                { id: "linux", icon: <Image src="/sources/linux.png" alt="" width={28} height={28} />, label: "Linux", available: false },
                { id: "macos", icon: <AppleIcon />, label: "macOS", available: false },
              ].map(({ id, icon, label, available }) => (
                <button
                  key={id}
                  className={`selectable-btn download-os-btn${selected === id ? " selected" : ""}`}
                  type="button"
                  disabled={!available}
                  aria-label={available ? label : `${label}, soon`}
                  onClick={() => flashSelected(id)}
                >
                  {icon}
                  <span>{label}</span>
                  {!available && <small className="download-os-status">Soon</small>}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
