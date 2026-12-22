import type { Metadata } from "next";
import { SITE } from "@/content/site";

interface ShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

const SHARE_IMAGE: ShareImage = {
  url: "/share.jpg",
  width: 1200,
  height: 630,
  alt: "A curl of pale wood on soft green, with the words Small software, carefully made",
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  /** A 1200 by 630 picture. Leave out to use the studio's own. */
  shareImage?: Pick<ShareImage, "url" | "alt">;
}

export function createPageMetadata({
  title,
  description,
  path,
  shareImage,
}: PageMetadataInput): Metadata {
  const images = [{ ...SHARE_IMAGE, ...shareImage }];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
