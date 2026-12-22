import type { MenuItem } from "@/components/foundations";
import { getProductPath, PRODUCTS, PRODUCTS_COPY } from "./products";

const publicAddress = process.env.SITE_URL?.trim();

export const SITE = {
  name: "Lindenne",
  url: publicAddress || "http://localhost:3000",
  isPublic: Boolean(publicAddress),
  email: "hello@lindenne.com",
} as const;

export const MAIL_LINK = `mailto:${SITE.email}`;

export const NAVIGATION: readonly MenuItem[] = [
  { title: "Products", href: "/products" },
  { title: "Studio", href: "/#studio" },
  { title: "Team", href: "/team" },
  { title: "Contact", href: "#contact" },
];

export const PRODUCT_MENU: readonly MenuItem[] = [
  ...PRODUCTS.map((product) => ({
    title: product.name,
    description: product.summary,
    href: getProductPath(product),
  })),
  {
    title: PRODUCTS_COPY.allProducts,
    description: PRODUCTS_COPY.allProductsSummary,
    href: "/products",
  },
];

export const STUDIO_MENU: readonly MenuItem[] = [
  {
    title: "About the studio",
    description: "Why we are named after a tree",
    href: "/#studio",
  },
  {
    title: "How we work",
    description: "Three rules for every product",
    href: "/#how-we-work",
  },
];

export const LAYOUT_COPY = {
  skipLink: "Skip to content",
  menu: "Menu",
  products: "Products",
  studio: "Studio",
  team: "Team",
  write: "Write to us",
  contactTitle: "Have something worth making?",
  contactDescription: "Tell us what it should do, and who it is for.",
  copyright: "© 2026 Lindenne",
} as const;

export const NOT_FOUND_COPY = {
  title: "We cut this page.",
  description: "Or it was never here. The homepage has everything we make.",
  link: "Go to the homepage",
} as const;
