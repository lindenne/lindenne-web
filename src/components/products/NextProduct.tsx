import {
  Band,
  ButtonLink,
  InkPanel,
  LeadText,
  Reveal,
  SectionTitle,
} from "@/components/foundations";
import { getProductPath, PRODUCTS_COPY } from "@/content/products";
import type { Product } from "@/content/types";

export function NextProduct({ product }: { product: Product }) {
  return (
    <Band>
      <Reveal>
        <InkPanel photo={product.photo}>
          <SectionTitle>{product.name}</SectionTitle>

          <LeadText>{product.description}</LeadText>

          <ButtonLink href={getProductPath(product)} variant="light">
            {PRODUCTS_COPY.see} {product.name}
          </ButtonLink>
        </InkPanel>
      </Reveal>
    </Band>
  );
}
