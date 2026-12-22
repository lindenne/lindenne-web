import {
  Band,
  ButtonLink,
  LeadText,
  Reveal,
  SectionTitle,
  Stack,
  TitleRow,
} from "@/components/foundations";
import { ProductGrid } from "@/components/products/ProductGrid";
import { FEATURED_PRODUCTS, PRODUCTS_COPY } from "@/content/products";
import { TEAM_COPY } from "@/content/team";

export function TeamProof() {
  return (
    <Band>
      <Stack gap="large">
        <Reveal>
          <TitleRow
            start={
              <>
                <SectionTitle>{TEAM_COPY.proofTitle}</SectionTitle>

                <LeadText>{TEAM_COPY.proofDescription}</LeadText>
              </>
            }
            end={
              <ButtonLink href="/products" variant="outline">
                {PRODUCTS_COPY.allProducts}
              </ButtonLink>
            }
          />
        </Reveal>

        <ProductGrid products={FEATURED_PRODUCTS} />
      </Stack>
    </Band>
  );
}
