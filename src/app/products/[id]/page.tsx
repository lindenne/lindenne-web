import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Band,
  ButtonLink,
  Hero,
  HeroTitle,
  LeadText,
  Reveal,
  SectionTitle,
  Stack,
  StructuredData,
} from "@/components/foundations";
import { FactColumns } from "@/components/layout/FactColumns";
import { PageShell } from "@/components/layout/PageShell";
import { NextProduct } from "@/components/products/NextProduct";
import { ProductShowcase } from "@/components/products/ProductShowcase";
import { getProductPath, PRODUCTS, PRODUCTS_COPY } from "@/content/products";
import { MAIL_LINK, SITE } from "@/content/site";
import { createPageMetadata } from "@/lib/page-metadata";
import { createProductData } from "@/lib/structured-data";

export const dynamicParams = false;

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);

  if (!product) {
    return {};
  }

  return createPageMetadata({
    title: `${product.search.title} | ${SITE.name}`,
    description: product.search.description,
    path: getProductPath(product),
    shareImage: { url: `/share-${product.id}.jpg`, alt: product.photo.alt },
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productIndex = PRODUCTS.findIndex((item) => item.id === id);
  const product = PRODUCTS[productIndex];

  if (!product) {
    notFound();
  }

  const nextProduct = PRODUCTS[(productIndex + 1) % PRODUCTS.length];

  return (
    <PageShell>
      <StructuredData data={createProductData(product)} />

      <Hero
        title={<HeroTitle>{product.name}</HeroTitle>}
        lead={<LeadText>{product.description}</LeadText>}
        action={
          product.url ? (
            <ButtonLink href={product.url}>
              {PRODUCTS_COPY.visit} {product.name}
            </ButtonLink>
          ) : (
            <ButtonLink href={`${MAIL_LINK}?subject=${encodeURIComponent(product.name)}`}>
              {PRODUCTS_COPY.ask} {product.name}
            </ButtonLink>
          )
        }
      />

      <Band isTight>
        <Stack gap="large">
          <ProductShowcase product={product} />

          <FactColumns facts={product.facts} headingLevel="h2" />
        </Stack>
      </Band>

      <Band tone="subtle">
        <Stack gap="large">
          <Reveal>
            <SectionTitle>{PRODUCTS_COPY.detailsTitle}</SectionTitle>
          </Reveal>

          <FactColumns facts={product.details} />
        </Stack>
      </Band>

      <NextProduct product={nextProduct} />
    </PageShell>
  );
}
