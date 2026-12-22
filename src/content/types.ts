import type { FilmSource, PhotoSource } from "@/components/foundations";

export interface TitledText {
  title: string;
  description: string;
}

export interface Product {
  /** Used in links, such as /#first-bell. */
  id: string;
  name: string;
  summary: string;
  description: string;
  /** Title and description shown in search results. Use the words people search for. */
  search: TitledText;
  photo: PhotoSource;
  film: FilmSource;
  facts: readonly TitledText[];
  /** Smaller features, shown on the product's own page. */
  details: readonly TitledText[];
  /** Leave out until the product has a public page. */
  url?: string;
}

export interface Principle extends TitledText {
  photo: PhotoSource;
}
