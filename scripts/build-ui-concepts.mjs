// Turns the original 2880x1800 screens into web images for /portfolio/ui-ux.
// Run: node scripts/build-ui-concepts.mjs ["path to the originals"]
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE = process.argv[2] ?? "All 30 screens and prompts";
const OUT = "public/portfolio/ui-ux";
const CONCEPTS = {
  lanefield: { folder: "1 Lanefield - outdoor swim club", stage: "#19b5c9" },
  burrowe: { folder: "2 Burrowe - camper trailers", stage: "#17332b" },
  sunhold: { folder: "3 Sunhold - home solar", stage: "#ffb000" },
  "odile-verran": { folder: "4 Odile Verran - florist", stage: "#f6c3cc" },
  muckabout: { folder: "5 Muckabout - dog daycare", stage: "#e3f04f" },
};
const STRIP = { width: 960, height: 600 };

for (const [slug, { folder, stage }] of Object.entries(CONCEPTS)) {
  const dir = path.join(SOURCE, folder, "Screens");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort();
  const out = path.join(OUT, slug);
  fs.mkdirSync(out, { recursive: true });

  const strips = [];
  for (const [i, file] of files.entries()) {
    const source = sharp(path.join(dir, file));
    // Only first screens are shown small, in the homepage hero and on cards.
    for (const width of i === 0 ? [640, 1200, 2400] : [1200, 2400]) {
      await source.clone().resize(width).webp({ quality: width > 2000 ? 76 : 82, effort: 5 })
        .toFile(path.join(out, `${i + 1}-${width}.webp`));
    }
    strips.push({
      input: await source.clone().resize(STRIP.width, STRIP.height).png().toBuffer(),
      left: 0,
      top: i * STRIP.height,
    });
  }

  // The whole page in one image, for the scroll preview on the portfolio cards.
  await sharp({ create: { width: STRIP.width, height: STRIP.height * files.length, channels: 3, background: stage } })
    .composite(strips).webp({ quality: 74, effort: 5 }).toFile(path.join(out, "full.webp"));

  // Link preview: the first screen, whole, on the concept's own color.
  const hero = await sharp(path.join(dir, files[0])).resize({ height: 550 }).png().toBuffer({ resolveWithObject: true });
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: stage } })
    .composite([{ input: hero.data, left: Math.round((1200 - hero.info.width) / 2), top: 40 }])
    .jpeg({ quality: 84 }).toFile(path.join(out, "share.jpg"));
  console.log(slug, files.length, "screens");
}
