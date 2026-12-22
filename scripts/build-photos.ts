import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { getPhotoWidths } from "../src/lib/photo-widths.ts";

const SOURCE_DIRECTORY = "photos";
const OUTPUT_DIRECTORY = "public/photos";

await mkdir(OUTPUT_DIRECTORY, { recursive: true });

const sourceFiles = (await readdir(SOURCE_DIRECTORY)).filter((fileName) =>
  /\.(png|jpe?g)$/.test(fileName),
);

for (const fileName of sourceFiles) {
  const sourcePath = path.join(SOURCE_DIRECTORY, fileName);
  const { width: sourceWidth } = await sharp(sourcePath).metadata();

  for (const width of getPhotoWidths(sourceWidth)) {
    const outputName = `${path.parse(fileName).name}-${width}.webp`;

    await sharp(sourcePath)
      .resize({ width })
      .webp({ quality: 82 })
      .toFile(path.join(OUTPUT_DIRECTORY, outputName));

    console.log(outputName);
  }
}
