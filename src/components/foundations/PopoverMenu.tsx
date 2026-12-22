"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { MenuItem } from "./types";

interface PopoverMenuProps {
  label: string;
  items: readonly MenuItem[];
  align?: "center" | "end";
}

const ALIGN_CLASSES = {
  center: "left-1/2 -translate-x-1/2",
  end: "-right-32",
};

/** Opens on hover for a mouse, and on click for touch and keyboard. */
export function PopoverMenu({ label, items, align = "center" }: PopoverMenuProps) {
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isHoveredRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  function handleHover(event: ReactPointerEvent, isHovered: boolean) {
    if (event.pointerType !== "mouse") {
      return;
    }

    isHoveredRef.current = isHovered;
    setIsOpen(isHovered);
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onPointerEnter={(event) => handleHover(event, true)}
      onPointerLeave={(event) => handleHover(event, false)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        // Hover already opened the menu for a mouse, so a click must not close it again.
        onClick={() => setIsOpen((wasOpen) => isHoveredRef.current || !wasOpen)}
        className={
          "inline-flex min-h-11 cursor-pointer items-center gap-2 text-caption " +
          "font-medium whitespace-nowrap"
        }
      >
        {label}

        <svg
          aria-hidden="true"
          viewBox="0 0 14 14"
          className={`size-3 stroke-current transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          <path d="M7 1v12M1 7h12" strokeWidth="1.4" />
        </svg>
      </button>

      <div
        id={panelId}
        inert={!isOpen}
        data-open={isOpen}
        className={`menu-panel absolute top-full z-30 w-76 pt-3 ${ALIGN_CLASSES[align]}`}
      >
        <ul className="rounded-frame border border-hairline bg-canvas p-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={
                  "block rounded-control px-3 py-2.5 text-caption transition-colors " +
                  "hover:bg-subtle"
                }
              >
                <span className="block font-medium">{item.title}</span>

                {item.description && (
                  <span className="block text-secondary">{item.description}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
