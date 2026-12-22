import type { ChildrenProps } from "./types";

const MAIN_ID = "main";

export function SkipLink({ children }: ChildrenProps) {
  return (
    <a
      href={`#${MAIN_ID}`}
      className={
        "sr-only z-60 rounded-control bg-canvas px-5 py-3 text-caption font-medium " +
        "focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      }
    >
      {children}
    </a>
  );
}

export function PageMain({ children }: ChildrenProps) {
  return <main id={MAIN_ID} className="flex-1">{children}</main>;
}
