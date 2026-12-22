import {
  ButtonLink,
  Caption,
  FooterBand,
  LeadText,
  NavLink,
  Reveal,
  SectionTitle,
  TitleRow,
} from "@/components/foundations";
import { LAYOUT_COPY, MAIL_LINK, NAVIGATION, SITE } from "@/content/site";

export function ContactFooter() {
  return (
    <FooterBand
      id="contact"
      wordmark={SITE.name}
      navigation={NAVIGATION.map((item) => (
        <NavLink key={item.href} href={item.href}>
          {item.title}
        </NavLink>
      ))}
      note={<Caption>{LAYOUT_COPY.copyright}</Caption>}
    >
      <Reveal>
        <TitleRow
          start={
            <>
              <SectionTitle>{LAYOUT_COPY.contactTitle}</SectionTitle>

              <LeadText>{LAYOUT_COPY.contactDescription}</LeadText>
            </>
          }
          end={<ButtonLink href={MAIL_LINK}>{SITE.email}</ButtonLink>}
        />
      </Reveal>
    </FooterBand>
  );
}
