export interface ProposalOptionGroup {
  label: string;
  options: { value: string; label: string }[];
}

export const proposalOptionGroups: ProposalOptionGroup[] = [
  {
    label: "CMS Websites (WordPress · Shopify · Wix · Other CMS)",
    options: [
      {
        value: "CMS Launch ($500)",
        label: "CMS Launch — WordPress / Wix / Squarespace ($500)",
      },
      {
        value: "Shopify & Growth CMS ($1,500)",
        label: "Shopify & Growth CMS Storefront ($1,500)",
      },
      {
        value: "Enterprise CMS & Store ($3,000+)",
        label: "Enterprise CMS / Shopify Plus / Headless ($3,000+)",
      },
      {
        value: "WordPress Website Design ($500+)",
        label: "WordPress Website Design & Development ($500+)",
      },
      {
        value: "Wix & Wix Studio Website Design ($500+)",
        label: "Wix & Wix Studio Website Design ($500+)",
      },
      {
        value: "Webflow / Squarespace / Other CMS ($500+)",
        label: "Webflow, Squarespace or Other CMS ($500+)",
      },
    ],
  },
  {
    label: "Mobile App Design & Development",
    options: [
      {
        value: "App UI/UX Design Sprint ($700)",
        label: "Mobile App UI/UX Design Sprint — Figma ($700)",
      },
      {
        value: "MVP Mobile App Build ($2,000)",
        label: "MVP Mobile App Development — iOS & Android ($2,000)",
      },
      {
        value: "Full-Scale Mobile Product ($4,000+)",
        label: "Full-Scale Mobile App & Backend ($4,000+)",
      },
    ],
  },
  {
    label: "Custom Coded Websites & Google SEO",
    options: [
      {
        value: "Starter Showcase ($500)",
        label: "Starter Custom Website ($500)",
      },
      {
        value: "Growth Engine ($1,500)",
        label: "Growth Engine Custom Website & SEO ($1,500)",
      },
      {
        value: "Scale & Authority ($3,000+)",
        label: "Scale & Authority Custom Platform ($3,000+)",
      },
      {
        value: "Technical SEO & Speed Audit",
        label: "Google SEO & Website Speed Optimization",
      },
      {
        value: "Local SEO Foundation ($350/mo)",
        label: "Local SEO Foundation ($350/mo)",
      },
      {
        value: "Growth SEO Retainer ($750/mo)",
        label: "Growth SEO Retainer ($750/mo)",
      },
      {
        value: "Authority & Multi-Region SEO ($1,500+/mo)",
        label: "Authority & Multi-Region SEO ($1,500+/mo)",
      },
      {
        value: "Ongoing Care & Maintenance ($150/mo)",
        label: "Ongoing Website, CMS or App Care Retainer ($150/mo)",
      },
    ],
  },
];

const allOptionValues = proposalOptionGroups.flatMap((g) => g.options.map((o) => o.value));

const aliasMap: Record<string, string> = {
  "Starter Showcase": "Starter Showcase ($500)",
  "Starter Website": "Starter Showcase ($500)",
  "Launchpad Architecture": "Starter Showcase ($500)",
  "Growth Engine": "Growth Engine ($1,500)",
  "Business Growth": "Growth Engine ($1,500)",
  "Scale & Authority": "Scale & Authority ($3,000+)",
  "Custom / Store": "Scale & Authority ($3,000+)",
  "Enterprise Platform": "Scale & Authority ($3,000+)",
  "CMS Launch": "CMS Launch ($500)",
  "CMS Website Design (WordPress / Wix / Other CMS)": "CMS Launch ($500)",
  "CMS Website Design & Development": "CMS Launch ($500)",
  "Shopify & Growth CMS": "Shopify & Growth CMS ($1,500)",
  "Shopify & Growth CMS Storefront ($1,500)": "Shopify & Growth CMS ($1,500)",
  "Shopify & CMS E-Commerce Stores": "Shopify & Growth CMS ($1,500)",
  "Enterprise CMS & Store": "Enterprise CMS & Store ($3,000+)",
  "App UI/UX Design Sprint": "App UI/UX Design Sprint ($700)",
  "Mobile App UI/UX Design": "App UI/UX Design Sprint ($700)",
  "Mobile App UI/UX Design Sprint ($700)": "App UI/UX Design Sprint ($700)",
  "MVP Mobile App Build": "MVP Mobile App Build ($2,000)",
  "Mobile App Development": "MVP Mobile App Build ($2,000)",
  "MVP Mobile App Build — iOS & Android ($2,000)": "MVP Mobile App Build ($2,000)",
  "Full-Scale Mobile Product": "Full-Scale Mobile Product ($4,000+)",
  "Local SEO Foundation": "Local SEO Foundation ($350/mo)",
  "Growth SEO Retainer": "Growth SEO Retainer ($750/mo)",
  "Authority & Multi-Region SEO": "Authority & Multi-Region SEO ($1,500+/mo)",
};

export function resolveProposalOption(input?: string): string {
  if (!input) return "Growth Engine ($1,500)";
  if (allOptionValues.includes(input)) return input;
  if (aliasMap[input]) return aliasMap[input];

  const lower = input.toLowerCase();
  if (lower.includes("shopify")) return "Shopify & Growth CMS ($1,500)";
  if (lower.includes("wordpress")) return "WordPress Website Design ($500+)";
  if (lower.includes("wix")) return "Wix & Wix Studio Website Design ($500+)";
  if (lower.includes("webflow") || lower.includes("squarespace") || lower.includes("cms")) {
    return "CMS Launch ($500)";
  }
  if (lower.includes("app") && (lower.includes("ui") || lower.includes("design"))) {
    return "App UI/UX Design Sprint ($700)";
  }
  if (lower.includes("app") || lower.includes("mobile")) {
    return "MVP Mobile App Build ($2,000)";
  }
  if (lower.includes("local seo")) return "Local SEO Foundation ($350/mo)";
  if (lower.includes("authority") && lower.includes("seo")) return "Authority & Multi-Region SEO ($1,500+/mo)";
  if (lower.includes("growth seo")) return "Growth SEO Retainer ($750/mo)";
  if (lower.includes("seo") || lower.includes("conversion")) {
    return "Technical SEO & Speed Audit";
  }
  if (lower.includes("care") || lower.includes("maintenance")) {
    return "Ongoing Care & Maintenance ($150/mo)";
  }
  return "Growth Engine ($1,500)";
}
