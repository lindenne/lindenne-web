import { PageMain, SkipLink, type ChildrenProps } from "@/components/foundations";
import { LAYOUT_COPY } from "@/content/site";
import { ContactFooter } from "./ContactFooter";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ children }: ChildrenProps) {
  return (
    <>
      <SkipLink>{LAYOUT_COPY.skipLink}</SkipLink>

      <SiteHeader />

      <PageMain>{children}</PageMain>

      <ContactFooter />
    </>
  );
}
