import {
  Band,
  ButtonLink,
  InkPanel,
  LeadText,
  Reveal,
  SectionTitle,
} from "@/components/foundations";
import { HOME_COPY } from "@/content/home";
import { CARVED_WOOD_PHOTO } from "@/content/photos";

export function TeamForHire() {
  return (
    <Band>
      <Reveal>
        <InkPanel photo={CARVED_WOOD_PHOTO}>
          <SectionTitle>{HOME_COPY.hireTitle}</SectionTitle>

          <LeadText>{HOME_COPY.hireDescription}</LeadText>

          <ButtonLink href="/team" variant="light">
            {HOME_COPY.hireLink}
          </ButtonLink>
        </InkPanel>
      </Reveal>
    </Band>
  );
}
