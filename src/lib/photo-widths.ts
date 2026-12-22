const PHOTO_WIDTHS = [480, 768, 1024, 1536];

/** The sizes a photo is saved in. Never larger than the original. */
export function getPhotoWidths(sourceWidth: number): number[] {
  return PHOTO_WIDTHS.filter((width) => width <= sourceWidth);
}
