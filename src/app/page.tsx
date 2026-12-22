import {
  ButtonLink,
  Hero,
  HeroTitle,
  LeadText,
  StructuredData,
} from "@/components/foundations";
import { HowWeWork } from "@/components/home/HowWeWork";
import { ProductSections } from "@/components/home/ProductSections";
import { StudioStatement } from "@/components/home/StudioStatement";
import { TeamForHire } from "@/components/home/TeamForHire";
import { PageShell } from "@/components/layout/PageShell";
import { HOME_COPY } from "@/content/home";
import { WOOD_CURL_PHOTO } from "@/content/photos";
import { createPageMetadata } from "@/lib/page-metadata";
import { createStudioData } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: HOME_COPY.metaTitle,
  description: HOME_COPY.metaDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell>
      <StructuredData data={createStudioData(HOME_COPY.metaDescription)} />

      <Hero
        title={<HeroTitle>{HOME_COPY.heroTitle}</HeroTitle>}
        lead={<LeadText>{HOME_COPY.heroDescription}</LeadText>}
        action={<ButtonLink href="/#products">{HOME_COPY.heroLink}</ButtonLink>}
        photo={WOOD_CURL_PHOTO}
      />

      <StudioStatement />

      <ProductSections />

      <HowWeWork />

      <TeamForHire />
    </PageShell>
  );
}
