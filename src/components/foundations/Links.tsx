import Link from "next/link";
import type { ChildrenProps } from "./types";

interface LinkProps extends ChildrenProps {
  href: string;
}

type ButtonVariant = "solid" | "light" | "outline";

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
}

const BUTTON_CLASSES: Record<ButtonVariant, string> = {
  solid: "bg-ink-band text-inverse hover:bg-ink-band/85",
  light: "bg-canvas text-ink-band hover:bg-canvas/85",
  outline: "border border-hairline hover:border-current",
};

export function ButtonLink({ href, variant = "solid", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center justify-center rounded-control px-4 " +
        `text-caption font-medium whitespace-nowrap transition-colors ${BUTTON_CLASSES[variant]}`
      }
    >
      {children}
    </Link>
  );
}

export function NavLink({ href, children }: LinkProps) {
  return (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center text-caption font-medium whitespace-nowrap " +
        "transition-opacity hover:opacity-60"
      }
    >
      {children}
    </Link>
  );
}

export function WordmarkLink({ href, children }: LinkProps) {
  return (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center font-display text-[1.625rem]/none " +
        "tracking-[-0.01em]"
      }
    >
      {children}
    </Link>
  );
}
