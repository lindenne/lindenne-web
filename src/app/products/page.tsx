import {
  Band,
  ButtonLink,
  Hero,
  HeroTitle,
  LeadText,
} from "@/components/foundations";
import { PageShell } from "@/components/layout/PageShell";
import { ProductGrid } from "@/components/products/ProductGrid";
import { PRODUCTS, PRODUCTS_COPY } from "@/content/products";
import { LAYOUT_COPY, MAIL_LINK } from "@/content/site";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: PRODUCTS_COPY.metaTitle,
  description: PRODUCTS_COPY.metaDescription,
  path: "/products",
});

export default function ProductsPage() {
  return (
    <PageShell>
      <Hero
        title={<HeroTitle>{PRODUCTS_COPY.title}</HeroTitle>}
        lead={<LeadText>{PRODUCTS_COPY.description}</LeadText>}
        action={<ButtonLink href={MAIL_LINK}>{LAYOUT_COPY.write}</ButtonLink>}
      />

      <Band isTight>
        <ProductGrid products={PRODUCTS} headingLevel="h2" />
      </Band>
    </PageShell>
  );
}
