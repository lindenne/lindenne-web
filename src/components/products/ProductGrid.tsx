import {
  Caption,
  Column,
  Copy,
  NameTitle,
  PhotoLink,
  Reveal,
  TwoColumns,
  type HeadingLevel,
} from "@/components/foundations";
import { getProductPath, PRODUCTS_COPY } from "@/content/products";
import type { Product } from "@/content/types";

interface ProductGridProps {
  products: readonly Product[];
  /** Use h2 when no section title comes before the grid. */
  headingLevel?: HeadingLevel;
}

export function ProductGrid({ products, headingLevel = "h3" }: ProductGridProps) {
  return (
    <TwoColumns>
      {products.map((product, index) => (
        <Column key={product.id}>
          <Reveal order={index % 2}>
            <PhotoLink
              href={getProductPath(product)}
              photo={product.photo}
              title={<NameTitle as={headingLevel}>{product.name}</NameTitle>}
              description={<Copy>{product.summary}</Copy>}
              note={
                <Caption>
                  {product.url ? PRODUCTS_COPY.available : PRODUCTS_COPY.comingSoon}
                </Caption>
              }
            />
          </Reveal>
        </Column>
      ))}
    </TwoColumns>
  );
}
