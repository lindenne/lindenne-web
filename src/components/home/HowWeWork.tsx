import {
  Band,
  Column,
  Copy,
  Frame,
  NameTitle,
  Reveal,
  SectionTitle,
  Stack,
  ThreeColumns,
} from "@/components/foundations";
import { HOME_COPY, PRINCIPLES } from "@/content/home";

export function HowWeWork() {
  return (
    <Band id="how-we-work" tone="subtle">
      <Stack gap="large">
        <Reveal>
          <SectionTitle>{HOME_COPY.principlesTitle}</SectionTitle>
        </Reveal>

        <ThreeColumns>
          {PRINCIPLES.map((principle, index) => (
            <Column key={principle.title}>
              <Reveal order={index}>
                <Stack gap="small">
                  <Frame
                    photo={principle.photo}
                    sizes="(min-width: 87.5rem) 28rem, (min-width: 48rem) 33vw, 100vw"
                    shape="square"
                  />

                  <NameTitle>{principle.title}</NameTitle>

                  <Copy>{principle.description}</Copy>
                </Stack>
              </Reveal>
            </Column>
          ))}
        </ThreeColumns>
      </Stack>
    </Band>
  );
}
