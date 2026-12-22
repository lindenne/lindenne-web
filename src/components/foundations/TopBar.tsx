"use client";

import { useEffect, useState, type ReactNode } from "react";

interface TopBarProps {
  brand: ReactNode;
  navigation: ReactNode;
  menu: ReactNode;
  action: ReactNode;
}

const COMPACT_AFTER_PX = 12;

/** Clear at the top of the page, then a compact frosted bar after scrolling. */
export function TopBar({ brand, navigation, menu, action }: TopBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > COMPACT_AFTER_PX);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-primary">
      <div
        data-scrolled={isScrolled}
        className={
          "top-bar pointer-events-auto mx-auto flex items-center justify-between gap-6 " +
          "[--top-bar-width:24rem] md:[--top-bar-width:44rem]"
        }
      >
        <div className="flex flex-1">{brand}</div>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navigation}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-5">
          <nav aria-label="Main" className="md:hidden">
            {menu}
          </nav>

          {action}
        </div>
      </div>
    </header>
  );
}
