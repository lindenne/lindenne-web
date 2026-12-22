import { getProductPath, PRODUCTS_COPY } from "@/content/products";
import { SITE } from "@/content/site";
import type { Product } from "@/content/types";

const SCHEMA_CONTEXT = "https://schema.org";

function toFullUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

/** Tells search engines who Lindenne is and which logo to show. */
export function createStudioData(description: string) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      {
        "@type": "Organization",
        "@id": toFullUrl("/#organization"),
        name: SITE.name,
        url: toFullUrl("/"),
        logo: toFullUrl("/icon.png"),
        email: SITE.email,
        description,
      },
      {
        "@type": "WebSite",
        name: SITE.name,
        url: toFullUrl("/"),
        publisher: { "@id": toFullUrl("/#organization") },
      },
    ],
  };
}

/** Shows the page's place on the site in search results. */
export function createProductData(product: Product) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: SITE.name, path: "/" },
      { name: PRODUCTS_COPY.menuTitle, path: "/products" },
      { name: product.name, path: getProductPath(product) },
    ].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: toFullUrl(path),
    })),
  };
}
