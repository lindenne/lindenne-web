import { ButtonLink, Hero, HeroTitle, LeadText } from "@/components/foundations";
import { PageShell } from "@/components/layout/PageShell";
import { TeamProof } from "@/components/team/TeamProof";
import { TeamServices } from "@/components/team/TeamServices";
import { TeamSteps } from "@/components/team/TeamSteps";
import { CARVED_WOOD_PHOTO } from "@/content/photos";
import { LAYOUT_COPY, MAIL_LINK } from "@/content/site";
import { TEAM_COPY } from "@/content/team";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: TEAM_COPY.metaTitle,
  description: TEAM_COPY.metaDescription,
  path: "/team",
});

export default function TeamPage() {
  return (
    <PageShell>
      <Hero
        title={<HeroTitle>{TEAM_COPY.heroTitle}</HeroTitle>}
        lead={<LeadText>{TEAM_COPY.heroDescription}</LeadText>}
        action={<ButtonLink href={MAIL_LINK}>{LAYOUT_COPY.write}</ButtonLink>}
        photo={CARVED_WOOD_PHOTO}
      />

      <TeamServices />

      <TeamSteps />

      <TeamProof />
    </PageShell>
  );
}
