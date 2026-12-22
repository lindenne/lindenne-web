import { Anchor } from "@/components/foundations";
import { FEATURED_PRODUCTS } from "@/content/products";
import { ProductSection } from "./ProductSection";

export function ProductSections() {
  return (
    <Anchor id="products">
      {FEATURED_PRODUCTS.map((product, index) => (
        <ProductSection
          key={product.id}
          product={product}
          isFilmFirst={index % 2 === 0}
        />
      ))}
    </Anchor>
  );
}
