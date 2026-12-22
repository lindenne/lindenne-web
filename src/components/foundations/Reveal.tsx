"use client";

import { useEffect, useRef, useState } from "react";
import type { ChildrenProps } from "./types";

interface RevealProps extends ChildrenProps {
  /** Place in a row. Each next item arrives a little later. */
  order?: number;
}

const DELAY_STEP_MS = 120;

/** Brings content in from a soft blur the first time it enters the screen. */
export function Reveal({ order = 0, children }: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-visible={isVisible}
      style={{ transitionDelay: `${order * DELAY_STEP_MS}ms` }}
      className="reveal h-full w-full"
    >
      {children}
    </div>
  );
}
