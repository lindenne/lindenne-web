import {
  Band,
  ButtonLink,
  LeadText,
  Reveal,
  SectionTitle,
  Stack,
  TitleRow,
} from "@/components/foundations";
import { FactColumns } from "@/components/layout/FactColumns";
import { ProductShowcase } from "@/components/products/ProductShowcase";
import { getProductPath, PRODUCTS_COPY } from "@/content/products";
import type { Product } from "@/content/types";

interface ProductSectionProps {
  product: Product;
  isFilmFirst: boolean;
}

export function ProductSection({ product, isFilmFirst }: ProductSectionProps) {
  return (
    <Band id={product.id}>
      <Stack gap="large">
        <Reveal>
          <TitleRow
            start={
              <>
                <SectionTitle>{product.name}</SectionTitle>

                <LeadText>{product.description}</LeadText>
              </>
            }
            end={
              <ButtonLink href={getProductPath(product)} variant="outline">
                {PRODUCTS_COPY.see} {product.name}
              </ButtonLink>
            }
          />
        </Reveal>

        <ProductShowcase product={product} isFilmFirst={isFilmFirst} />

        <FactColumns facts={product.facts} />
      </Stack>
    </Band>
  );
}
