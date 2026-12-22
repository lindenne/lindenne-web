import type { ReactNode } from "react";

export type BandTone = "canvas" | "subtle" | "ink" | "blossom";

export type HeadingLevel = "h1" | "h2" | "h3";

export type PhotoTone = "blossom" | "subtle" | "first-bell" | "veripage";

export interface PhotoSource {
  /** File name in photos/ without its ending. */
  name: string;
  width: number;
  height: number;
  alt: string;
  /** Color shown while the photo loads. */
  tone: PhotoTone;
}

export interface FilmSource {
  /** File name in public/films without its ending. */
  name: string;
  /** Says what the film shows, for people who cannot see it. */
  description: string;
  /** Height of the 780px wide phone film, saved as name-phone. */
  phoneHeight: number;
}

export interface MenuItem {
  title: string;
  description?: string;
  href: string;
}

export interface ChildrenProps {
  children: ReactNode;
}
