"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { startNotFoundMotion } from "./not-found-motion";

export function NotFoundScene({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sceneRef.current) return startNotFoundMotion(sceneRef.current);
  }, []);

  return <div ref={sceneRef} className="not-found-page">{children}</div>;
}
