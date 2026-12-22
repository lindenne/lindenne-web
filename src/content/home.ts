import {
  CURL_DETAIL_PHOTO,
  CUTS_DETAIL_PHOTO,
  PAGE_DETAIL_PHOTO,
} from "./photos";
import type { Principle } from "./types";

export const HOME_COPY = {
  metaTitle: "Lindenne | Independent software studio",
  metaDescription:
    "Lindenne is an independent software studio. We make First Bell for middle schools and VeriPage for Confluence Cloud.",
  heroTitle: "Small software,\ncarefully made",
  heroDescription:
    "Lindenne is an independent studio. We make a few products and cut away everything they don’t need.",
  heroLink: "See our products",
  statement:
    "Linden is the wood sculptors reach for when the detail matters. Soft enough to take a fine cut, strong enough to keep it.",
  introduction:
    "That is where our name comes from, and how we build. Every product starts whole. Then we remove what gets in the way.",
  principlesTitle: "How we work",
  hireTitle: "Borrow our workshop",
  hireDescription:
    "The people who make our products can make yours. Bring an idea, a product that needs care, or a team with a gap.",
  hireLink: "See how we work with teams",
} as const;

export const PRINCIPLES: readonly Principle[] = [
  {
    title: "One job each",
    photo: CURL_DETAIL_PHOTO,
    description: "If a feature doesn’t help with that job, it doesn’t go in.",
  },
  {
    title: "Only the data it needs",
    photo: CUTS_DETAIL_PHOTO,
    description: "We don’t collect what the product can work without.",
  },
  {
    title: "Quick to learn",
    photo: PAGE_DETAIL_PHOTO,
    description: "If a screen needs a manual, we cut it again.",
  },
];
