import { Band, Reveal, SectionTitle, Stack } from "@/components/foundations";
import { FactColumns } from "@/components/layout/FactColumns";
import { SERVICES, TEAM_COPY } from "@/content/team";

export function TeamServices() {
  return (
    <Band>
      <Stack gap="large">
        <Reveal>
          <SectionTitle>{TEAM_COPY.servicesTitle}</SectionTitle>
        </Reveal>

        <FactColumns facts={SERVICES} />
      </Stack>
    </Band>
  );
}
