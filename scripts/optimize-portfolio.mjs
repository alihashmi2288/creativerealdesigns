import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PORTFOLIO_ROOT = "C:\\AALI portfolio\\Creative Realm Design Portfolio";
const MAKEUP_CAPTURE_DIR =
  "C:\\Users\\umerh\\.gemini\\antigravity\\brain\\1fb4127d-6de7-464e-ac1e-1858c0c3fdce\\scratch\\makeup-capture";
const LROOM_MOBILE_SRC =
  "C:\\Users\\umerh\\.gemini\\antigravity\\brain\\1fb4127d-6de7-464e-ac1e-1858c0c3fdce\\scratch\\lroom-capture\\mobile.png";
const SEO_PDF_EXTRACT_DIR =
  "C:\\Users\\umerh\\.gemini\\antigravity\\brain\\1fb4127d-6de7-464e-ac1e-1858c0c3fdce\\scratch\\seo-pdf-extract";
const OUT_ROOT = path.resolve("public/portfolio");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

let rawTotal = 0;
let optTotal = 0;
let fileCount = 0;

async function convertToWebp(src, dest, { maxWidth = 1280, quality = 80, cropTop = 0 } = {}) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source file: ${src}`);
  }
  ensureDir(path.dirname(dest));
  const rawBytes = fs.statSync(src).size;
  let pipeline = sharp(src);

  if (cropTop > 0) {
    const meta = await pipeline.metadata();
    if (meta.width && meta.height && meta.height > cropTop + 100) {
      pipeline = pipeline.extract({
        left: 0,
        top: cropTop,
        width: meta.width,
        height: meta.height - cropTop,
      });
    }
  }

  await pipeline
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(dest);

  const optBytes = fs.statSync(dest).size;
  rawTotal += rawBytes;
  optTotal += optBytes;
  fileCount += 1;
}

const WEBSITES = [
  { slug: "makeup-by-andee", srcDir: MAKEUP_CAPTURE_DIR, makeCover: true },
  { slug: "block-a1", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Corporate_SaaS/Block_A1"), makeCover: true },
  { slug: "salwa-real-estate", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Property_Construction/Salwa_Real_Estate"), makeCover: true },
  { slug: "the-ladies-room", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Ecommerce/The_Ladies_Room_ThomKat"), mobileOverride: LROOM_MOBILE_SRC, cropRight: 16, makeCover: true },
  { slug: "fluid-fill-matic", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Corporate_SaaS/Fluid_Fill_Matic"), makeCover: true },
  { slug: "justcabbie", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Misc_Services/JustCabbie") },
  { slug: "alm-test-tag", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Misc_Services/ALM_Test_Tag") },
  { slug: "dazzling-beauty-salon", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Misc_Services/Dazzling_Beauty_Salon") },
  { slug: "smartkoshk", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Ecommerce/SmartKoshk") },
  { slug: "paras-art-fever", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Ecommerce/Paras_Art_Fever") },
  { slug: "instrumentation-engineers", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Corporate_SaaS/Instrumentation_Engineers_Ltd") },
  { slug: "technicolor-painting", srcDir: path.join(PORTFOLIO_ROOT, "Websites/Property_Construction/Technicolor_Painting") },
];

const UI_MOCKUPS = [
  { src: "Web_Design/epl_saas_dashboard_mockup.jpg", dest: "web-design/epl-saas-dashboard.webp" },
  { src: "Web_Design/pure_lite_branding_showcase.jpg", dest: "web-design/pure-lite-branding.webp" },
  { src: "Web_Design/pure_lite_web_mockup.jpg", dest: "web-design/pure-lite-web.webp" },
];

const APP_SCREENS = {
  "ludo-safari": [
    "App_Development/Ludo_Safari/IMG_025_ludo_safari.jpg",
    "App_Development/Ludo_Safari/IMG_026_ludo_safari.jpg",
    "App_Development/Ludo_Safari/IMG_027_ludo_safari.jpg",
    "App_Development/Ludo_Safari/IMG_028_ludo_safari.jpg",
    "App_Development/Ludo_Safari/IMG_030_ludo_safari.jpg",
    "App_Development/Ludo_Safari/IMG_032_ludo_safari.jpg",
  ],
  "test-master": [
    // IMG_042 intentionally excluded due to "Introuction" typo
    "App_Development/Test_Master/IMG_017_test_master.jpg",
    "App_Development/Test_Master/IMG_018_test_master.jpg",
    "App_Development/Test_Master/IMG_019_test_master.jpg",
    "App_Development/Test_Master/IMG_020_test_master.jpg",
    "App_Development/Test_Master/IMG_021_test_master.jpg",
    "App_Development/Test_Master/IMG_022_test_master.jpg",
  ],
};

const SEO_CASES = [
  {
    slug: "veteran-garage-door",
    before: "SEO/Case_Studies/Veteran_Garage_Door/before.png",
    after: "SEO/Case_Studies/Veteran_Garage_Door/after.png",
  },
  {
    slug: "dg-limo-new-jersey",
    before: "SEO/Case_Studies/DG_Limo_New_Jersey/before.jpg",
    after: "SEO/Case_Studies/DG_Limo_New_Jersey/after.jpg",
  },
];

const SEO_PDF_CHARTS = [
  { src: "page1_img1.png", dest: "seo/case-studies/babaeven/gsc-performance.webp" },
  { src: "page2_img1.png", dest: "seo/case-studies/exode20/bing-performance.webp" },
  { src: "page2_img2.png", dest: "seo/case-studies/exode20/ai-citations.webp" },
  { src: "page3_img1.png", dest: "seo/case-studies/tesvotech/gsc-indexing.webp" },
];

const SEO_ANALYTICS = [
  { src: "SEO/Analytics_Screenshots/SEO_24_top_pick.png", dest: "seo/analytics/gsc-212k-clicks.webp" },
  { src: "SEO/Analytics_Screenshots/SEO_20_top_pick.png", dest: "seo/analytics/gsc-5k-clicks.webp" },
  { src: "SEO/Analytics_Screenshots/SEO_19_top_pick.png", dest: "seo/analytics/ahrefs-growth-curve.webp" },
  { src: "SEO/Analytics_Screenshots/SEO_18_top_pick.png", dest: "seo/analytics/organic-keywords-growth.webp" },
  { src: "SEO/Analytics_Screenshots/SEO_04_top_pick.png", dest: "seo/analytics/gbp-23k-interactions.webp" },
  { src: "SEO/Analytics_Screenshots/SEO_21_top_pick.png", dest: "seo/analytics/ga4-active-users.webp" },
];

async function main() {
  // Clean previous output so no stale/removed projects linger
  if (fs.existsSync(OUT_ROOT)) {
    fs.rmSync(OUT_ROOT, { recursive: true, force: true });
  }
  ensureDir(OUT_ROOT);

  for (const site of WEBSITES) {
    await convertToWebp(
      path.join(site.srcDir, "hero.png"),
      path.join(OUT_ROOT, "websites", site.slug, "hero.webp"),
      { maxWidth: 1280, quality: 80 }
    );
    const footerPath = path.join(site.srcDir, "footer.png");
    if (fs.existsSync(footerPath)) {
      await convertToWebp(
        footerPath,
        path.join(OUT_ROOT, "websites", site.slug, "footer.webp"),
        { maxWidth: 1280, quality: 78 }
      );
    }
    const mobilePath = site.mobileOverride || path.join(site.srcDir, "mobile.png");
    if (fs.existsSync(mobilePath)) {
      let mobilePipeline = sharp(mobilePath);
      if (site.cropRight) {
        const meta = await mobilePipeline.metadata();
        if (meta.width && meta.height && meta.width > site.cropRight + 100) {
          mobilePipeline = mobilePipeline.extract({
            left: 0,
            top: 0,
            width: meta.width - site.cropRight,
            height: meta.height,
          });
        }
      }
      const mobileDest = path.join(OUT_ROOT, "websites", site.slug, "mobile.webp");
      ensureDir(path.dirname(mobileDest));
      await mobilePipeline
        .clone()
        .resize({ width: 560, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(mobileDest);
      rawTotal += fs.statSync(mobilePath).size;
      optTotal += fs.statSync(mobileDest).size;
      fileCount += 1;

      if (site.makeCover) {
        const coverDest = path.join(OUT_ROOT, "websites", site.slug, "cover.webp");
        await mobilePipeline
          .clone()
          .resize(560, 780, { fit: "cover", position: "top" })
          .webp({ quality: 84, effort: 5 })
          .toFile(coverDest);
        rawTotal += fs.statSync(mobilePath).size;
        optTotal += fs.statSync(coverDest).size;
        fileCount += 1;
      }
    }
  }

  for (const mockup of UI_MOCKUPS) {
    await convertToWebp(
      path.join(PORTFOLIO_ROOT, mockup.src),
      path.join(OUT_ROOT, mockup.dest),
      { maxWidth: 1280, quality: 82 }
    );
  }

  for (const [appSlug, screens] of Object.entries(APP_SCREENS)) {
    for (let i = 0; i < screens.length; i++) {
      await convertToWebp(
        path.join(PORTFOLIO_ROOT, screens[i]),
        path.join(OUT_ROOT, "apps", appSlug, `screen-0${i + 1}.webp`),
        { maxWidth: 520, quality: 80, cropTop: 68 }
      );
    }
  }

  for (const cs of SEO_CASES) {
    await convertToWebp(
      path.join(PORTFOLIO_ROOT, cs.before),
      path.join(OUT_ROOT, "seo", "case-studies", cs.slug, "before.webp"),
      { maxWidth: 1200, quality: 84 }
    );
    await convertToWebp(
      path.join(PORTFOLIO_ROOT, cs.after),
      path.join(OUT_ROOT, "seo", "case-studies", cs.slug, "after.webp"),
      { maxWidth: 1200, quality: 84 }
    );
  }

  for (const shot of SEO_PDF_CHARTS) {
    const srcPath = path.join(SEO_PDF_EXTRACT_DIR, shot.src);
    if (fs.existsSync(srcPath)) {
      await convertToWebp(srcPath, path.join(OUT_ROOT, shot.dest), {
        maxWidth: 1280,
        quality: 84,
      });
    }
  }

  for (const shot of SEO_ANALYTICS) {
    await convertToWebp(
      path.join(PORTFOLIO_ROOT, shot.src),
      path.join(OUT_ROOT, shot.dest),
      { maxWidth: 1200, quality: 82 }
    );
  }

  const rawMB = (rawTotal / (1024 * 1024)).toFixed(2);
  const optMB = (optTotal / (1024 * 1024)).toFixed(2);
  const savedPct = (((rawTotal - optTotal) / rawTotal) * 100).toFixed(1);
  console.log(`Optimized ${fileCount} files: ${rawMB} MB -> ${optMB} MB (${savedPct}% smaller)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
