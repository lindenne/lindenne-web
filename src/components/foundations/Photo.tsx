import { getPhotoWidths } from "@/lib/photo-widths";
import type { PhotoSource, PhotoTone } from "./types";

interface PhotoProps {
  photo: PhotoSource;
  /** How wide the photo appears, in the format of the HTML sizes attribute. */
  sizes: string;
  /** Set only for the photo at the top of a page. */
  isFirst?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<PhotoTone, string> = {
  blossom: "bg-blossom",
  subtle: "bg-subtle",
  "first-bell": "bg-first-bell",
  veripage: "bg-veripage",
};

export function Photo({ photo, sizes, isFirst = false, className = "" }: PhotoProps) {
  const widths = getPhotoWidths(photo.width);
  const getAddress = (width: number) => `/photos/${photo.name}-${width}.webp`;

  return (
    // A static export has no image server, so the sizes are prepared by `pnpm photos`.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getAddress(widths[widths.length - 1])}
      srcSet={widths.map((width) => `${getAddress(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={isFirst ? "eager" : "lazy"}
      fetchPriority={isFirst ? "high" : undefined}
      className={`h-full w-full object-cover ${TONE_CLASSES[photo.tone]} ${className}`}
    />
  );
}
