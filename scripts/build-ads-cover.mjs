// Builds the 4:3 Paid Ads card cover from the two original Google Ads
// screenshots, so every figure is shown whole. Run: node scripts/build-ads-cover.mjs
import sharp from "sharp";

const DIR = "public/portfolio/growth/paid-ads/";
const W = 1600;
const H = 1200;
const PANEL_W = 1440;
const GAP = 44;

async function panel(file, crop) {
  const height = Math.round((PANEL_W * crop.height) / crop.width);
  const corners = Buffer.from(
    `<svg width="${PANEL_W}" height="${height}"><rect width="${PANEL_W}" height="${height}" rx="26"/></svg>`
  );
  const input = await sharp(DIR + file)
    .extract(crop)
    .resize(PANEL_W, height)
    .composite([{ input: corners, blend: "dest-in" }])
    .png()
    .toBuffer();
  return { input, height };
}

const figures = await panel("google-ads-541k-spend.webp", { left: 147, top: 165, width: 800, height: 122 });
const chart = await panel("google-ads-194k-spend.webp", { left: 50, top: 124, width: 1311, height: 433 });
const top = Math.round((H - figures.height - GAP - chart.height) / 2);
const left = (W - PANEL_W) / 2;

await sharp({ create: { width: W, height: H, channels: 3, background: "#003c33" } })
  .composite([
    { input: figures.input, left, top },
    { input: chart.input, left, top: top + figures.height + GAP },
  ])
  .webp({ quality: 84 })
  .toFile(DIR + "home-cover.webp");
