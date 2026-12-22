import {
  Band,
  Caption,
  Copy,
  NameTitle,
  Reveal,
  RuledColumn,
  SectionTitle,
  Stack,
  StepColumns,
} from "@/components/foundations";
import { STEPS, TEAM_COPY } from "@/content/team";

export function TeamSteps() {
  return (
    <Band tone="subtle">
      <Stack gap="large">
        <Reveal>
          <SectionTitle>{TEAM_COPY.stepsTitle}</SectionTitle>
        </Reveal>

        <StepColumns>
          {STEPS.map((step, index) => (
            <RuledColumn key={step.title}>
              <Reveal order={index}>
                <Stack gap="small">
                  <Caption>{index + 1}</Caption>

                  <NameTitle>{step.title}</NameTitle>

                  <Copy>{step.description}</Copy>
                </Stack>
              </Reveal>
            </RuledColumn>
          ))}
        </StepColumns>
      </Stack>
    </Band>
  );
}
