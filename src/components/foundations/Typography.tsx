import type { ChildrenProps, HeadingLevel } from "./types";

interface TitleProps extends ChildrenProps {
  as?: HeadingLevel;
}

/** Line breaks written in content files are kept. */
export function HeroTitle({ children }: ChildrenProps) {
  return (
    <h1 className="-ml-px font-display text-hero text-balance whitespace-pre-line">
      {children}
    </h1>
  );
}

export function SectionTitle({ as: Heading = "h2", children }: TitleProps) {
  return (
    <Heading className="font-display text-title text-balance whitespace-pre-line">
      {children}
    </Heading>
  );
}

export function Statement({ as: Heading = "h2", children }: TitleProps) {
  return (
    <Heading className="max-w-[24em] font-display text-statement text-balance">
      {children}
    </Heading>
  );
}

export function NameTitle({ as: Heading = "h3", children }: TitleProps) {
  return <Heading className="font-display text-name">{children}</Heading>;
}

export function LeadText({ children }: ChildrenProps) {
  return (
    <p className="max-w-[30em] text-lead text-pretty text-secondary">{children}</p>
  );
}

export function Copy({ children }: ChildrenProps) {
  return (
    <p className="max-w-[28em] text-copy text-pretty text-secondary">{children}</p>
  );
}

export function Caption({ children }: ChildrenProps) {
  return <p className="text-caption text-secondary">{children}</p>;
}
