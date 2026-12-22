import type { MetadataRoute } from "next";
import { getProductPath, PRODUCTS } from "@/content/products";
import { SITE } from "@/content/site";

export const dynamic = "force-static";

const PAGE_PATHS = ["/", "/products", ...PRODUCTS.map(getProductPath), "/team"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_PATHS.map((pagePath) => ({
    url: new URL(pagePath, SITE.url).toString(),
  }));
}
