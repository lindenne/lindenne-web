import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "./Photo";
import type { BandTone, ChildrenProps, PhotoSource } from "./types";

export const PAGE_WIDTH = "mx-auto w-full max-w-[87.5rem] px-5 md:px-8";

const BAND_CLASSES: Record<BandTone, string> = {
  canvas: "bg-canvas",
  subtle: "bg-subtle",
  ink: "bg-ink-band",
  blossom: "bg-blossom",
};

interface BandProps extends ChildrenProps {
  id?: string;
  tone?: BandTone;
  /** Sits close under a hero that has no photo. */
  isTight?: boolean;
}

export function Band({
  id,
  tone = "canvas",
  isTight = false,
  children,
}: BandProps) {
  return (
    <section
      id={id}
      data-band={tone}
      className={`${BAND_CLASSES[tone]} pb-16 text-primary lg:pb-24 ${
        isTight ? "pt-9 lg:pt-10" : "pt-16 lg:pt-24"
      }`}
    >
      <div className={PAGE_WIDTH}>{children}</div>
    </section>
  );
}

type StackGap = "small" | "medium" | "large";

const STACK_GAPS: Record<StackGap, string> = {
  small: "gap-2",
  medium: "gap-6",
  large: "gap-8 lg:gap-10",
};

interface StackProps extends ChildrenProps {
  gap?: StackGap;
}

export function Stack({ gap = "medium", children }: StackProps) {
  return (
    <div className={`flex w-full flex-col items-start ${STACK_GAPS[gap]}`}>
      {children}
    </div>
  );
}

interface PairProps {
  start: ReactNode;
  end: ReactNode;
}

/** Words on the left and one action or note on the right, sharing a baseline. */
export function TitleRow({ start, end }: PairProps) {
  return (
    <div className="flex w-full flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
      <div className="flex flex-col gap-4">{start}</div>

      <div className="shrink-0">{end}</div>
    </div>
  );
}

/** Two thirds and one third, divided by a hairline on desktop. */
export function DividedPair({ start, end }: PairProps) {
  return (
    <div className="grid w-full gap-8 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-7">{start}</div>

      <div className="lg:col-span-4 lg:col-start-9 lg:border-l lg:border-hairline lg:pl-10">
        {end}
      </div>
    </div>
  );
}

export function ThreeColumns({ children }: ChildrenProps) {
  return (
    <ul className="grid w-full gap-x-6 gap-y-10 md:grid-cols-3">{children}</ul>
  );
}

export function Column({ children }: ChildrenProps) {
  return <li className="flex flex-col gap-1.5">{children}</li>;
}

export function RuledColumn({ children }: ChildrenProps) {
  return (
    <li className="flex flex-col gap-1.5 border-t border-hairline pt-4">{children}</li>
  );
}

interface FrameProps {
  photo: PhotoSource;
  sizes: string;
  shape: "square" | "fill";
}

const FRAME_SHAPES = {
  square: "aspect-square",
  fill: "aspect-[4/3] md:aspect-auto md:h-full",
};

export function Frame({ photo, sizes, shape }: FrameProps) {
  return (
    <div className={`frame relative w-full overflow-hidden rounded-frame ${FRAME_SHAPES[shape]}`}>
      <Photo photo={photo} sizes={sizes} className="photo-settle absolute inset-0" />
    </div>
  );
}

interface FramePairProps {
  /** The wide side, shown first or last on desktop. */
  wide: ReactNode;
  narrow: ReactNode;
  isWideFirst: boolean;
}

export function FramePair({ wide, narrow, isWideFirst }: FramePairProps) {
  return (
    <div className="grid w-full gap-4 md:grid-cols-12 md:gap-6">
      <div className={`md:col-span-8 ${isWideFirst ? "" : "md:order-last"}`}>{wide}</div>

      <div className="md:col-span-4">{narrow}</div>
    </div>
  );
}

interface PanelProps extends ChildrenProps {
  photo: PhotoSource;
}

/** A dark panel with words on the left and a photo on the right. */
export function InkPanel({ photo, children }: PanelProps) {
  return (
    <div
      data-band="ink"
      className="frame grid w-full overflow-hidden rounded-frame bg-ink-band text-primary md:grid-cols-2"
    >
      <div className="flex flex-col items-start justify-end gap-6 p-6 pt-16 md:p-12 md:pt-48">
        {children}
      </div>

      <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
        <Photo
          photo={photo}
          sizes="(min-width: 87.5rem) 42rem, (min-width: 48rem) 50vw, 100vw"
          className="photo-settle absolute inset-0"
        />
      </div>
    </div>
  );
}

/** Groups several bands under one link target. */
export function Anchor({ id, children }: ChildrenProps & { id: string }) {
  return <div id={id}>{children}</div>;
}

export function TwoColumns({ children }: ChildrenProps) {
  return <ul className="grid w-full gap-x-6 gap-y-12 md:grid-cols-2">{children}</ul>;
}

/** Numbered steps that happen in order. */
export function StepColumns({ children }: ChildrenProps) {
  return (
    <ol className="grid w-full gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {children}
    </ol>
  );
}

interface PhotoLinkProps {
  href: string;
  photo: PhotoSource;
  title: ReactNode;
  description: ReactNode;
  note: ReactNode;
}

/** A photo with its name below. The whole block is one link. */
export function PhotoLink({ href, photo, title, description, note }: PhotoLinkProps) {
  return (
    <Link href={href} className="frame block">
      <div className="relative aspect-[5/4] overflow-hidden rounded-frame">
        <Photo
          photo={photo}
          sizes="(min-width: 87.5rem) 42rem, (min-width: 48rem) 50vw, 100vw"
          className="photo-settle absolute inset-0"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          {title}

          {description}
        </div>

        <div className="shrink-0 pt-1">{note}</div>
      </div>
    </Link>
  );
}
