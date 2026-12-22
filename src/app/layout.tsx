import type { Metadata } from "next";
import { SiteDocument, type ChildrenProps } from "@/components/foundations";
import { SITE } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  // Public pages need no tag. Leaving it out also keeps the 404 page out of search.
  robots: SITE.isPublic ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: ChildrenProps) {
  return <SiteDocument>{children}</SiteDocument>;
}
