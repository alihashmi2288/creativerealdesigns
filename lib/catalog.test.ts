import test from "node:test";
import assert from "node:assert/strict";
import {
  servicesData,
  cmsPlatforms,
  architectureComparisonRows,
  filterServicesByCategory,
} from "./services";
import {
  packagesData,
  cmsPackagesData,
  mobilePackagesData,
  seoPackagesData,
  packageCategoryMeta,
  getPackagesByCategory,
  getComparisonByCategory,
  getAllOfferPackages,
  parseBasePrice,
} from "./packages";
import {
  proposalOptionGroups,
  resolveProposalOption,
} from "./proposal-options";

test("services catalog includes CMS websites (WordPress, Shopify, Wix, other CMS) and mobile app design & dev", () => {
  assert.equal(servicesData.length, 9);

  const ids = new Set(servicesData.map((s) => s.id));
  assert.equal(ids.size, servicesData.length, "service IDs must be unique");
  assert.ok(ids.has("cms-website-design"));
  assert.ok(ids.has("shopify-ecommerce"));
  assert.ok(ids.has("mobile-app-design"));
  assert.ok(ids.has("mobile-app-development"));

  const cmsIds = new Set(cmsPlatforms.map((p) => p.id));
  assert.ok(cmsIds.has("wordpress"));
  assert.ok(cmsIds.has("shopify"));
  assert.ok(cmsIds.has("wix"));
  assert.ok(cmsIds.has("other-cms"));
});

test("service category filtering returns accurate non-empty subsets", () => {
  assert.equal(filterServicesByCategory("all").length, 9);
  const cmsServices = filterServicesByCategory("cms");
  const mobileServices = filterServicesByCategory("mobile");
  const webServices = filterServicesByCategory("web");

  assert.ok(cmsServices.length >= 2);
  assert.ok(mobileServices.length >= 2);
  assert.ok(webServices.length >= 3);
  assert.equal(
    cmsServices.length + mobileServices.length + webServices.length,
    servicesData.length
  );
  assert.ok(architectureComparisonRows.length >= 5);
});

test("all four package categories have 3 tiers, one recommended tier, valid prices, and synced comparisons", () => {
  assert.equal(packagesData.length, 3);
  assert.equal(cmsPackagesData.length, 3);
  assert.equal(mobilePackagesData.length, 3);
  assert.equal(seoPackagesData.length, 3);
  assert.equal(getAllOfferPackages().length, 12);

  const categories = ["custom-web", "cms", "mobile", "seo"] as const;
  for (const cat of categories) {
    const tiers = getPackagesByCategory(cat);
    assert.equal(tiers.length, 3);
    assert.equal(
      tiers.filter((t) => t.recommended).length,
      1,
      `category ${cat} should have exactly 1 recommended tier`
    );

    const comparison = getComparisonByCategory(cat);
    assert.ok(comparison.length >= 3, `category ${cat} needs comparison groups`);

    const meta = packageCategoryMeta[cat];
    assert.equal(meta.tierHeaders.length, 3);
    for (let i = 0; i < 3; i++) {
      assert.equal(meta.tierHeaders[i].name, tiers[i].name);
      assert.equal(meta.tierHeaders[i].price, tiers[i].price);
      assert.ok(Number(parseBasePrice(tiers[i].price)) >= 350);
    }
  }
});

test("resolveProposalOption maps every service, CMS platform, and package tier to a valid select option", () => {
  const validValues = new Set(
    proposalOptionGroups.flatMap((g) => g.options.map((o) => o.value))
  );

  for (const service of servicesData) {
    const resolved = resolveProposalOption(service.proposalValue);
    assert.ok(
      validValues.has(resolved),
      `service ${service.title} resolved to invalid option: ${resolved}`
    );
  }

  for (const platform of cmsPlatforms) {
    const resolved = resolveProposalOption(platform.proposalValue);
    assert.ok(
      validValues.has(resolved),
      `platform ${platform.name} resolved to invalid option: ${resolved}`
    );
  }

  for (const pkg of getAllOfferPackages()) {
    const resolved = resolveProposalOption(pkg.name);
    assert.ok(
      validValues.has(resolved),
      `package ${pkg.name} resolved to invalid option: ${resolved}`
    );
  }

  assert.equal(resolveProposalOption("WordPress"), "WordPress Website Design ($300+)");
  assert.equal(resolveProposalOption("Shopify"), "Shopify & Growth CMS ($1,200)");
  assert.equal(resolveProposalOption("Wix Studio"), "Wix & Wix Studio Website Design ($300+)");
  assert.equal(resolveProposalOption("Mobile App UI/UX Design"), "App UI/UX Design Sprint ($700)");
  assert.equal(resolveProposalOption("Mobile App Development"), "MVP Mobile App Build ($2,000)");
  assert.equal(resolveProposalOption("Local SEO Foundation"), "Local SEO Foundation ($350/mo)");
  assert.equal(resolveProposalOption("Growth SEO Retainer"), "Growth SEO Retainer ($750/mo)");
});
