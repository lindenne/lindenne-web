import type { Metadata } from "next";
import {
  Band,
  ButtonLink,
  HeroTitle,
  LeadText,
  Stack,
} from "@/components/foundations";
import { PageShell } from "@/components/layout/PageShell";
import { NOT_FOUND_COPY } from "@/content/site";

export const metadata: Metadata = { title: "Page not found | Lindenne" };

export default function NotFoundPage() {
  return (
    <PageShell>
      <Band>
        <Stack>
          <HeroTitle>{NOT_FOUND_COPY.title}</HeroTitle>

          <LeadText>{NOT_FOUND_COPY.description}</LeadText>

          <ButtonLink href="/">{NOT_FOUND_COPY.link}</ButtonLink>
        </Stack>
      </Band>
    </PageShell>
  );
}
