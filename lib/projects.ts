import { approvedWebsites, type WebsitePortfolioItem } from "./portfolio";

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  mockupVariant: "ecommerce" | "saas" | "portfolio" | "seo" | "mobile";
  clientIndustry: string;
  image: string;
  coverImage?: string;
  footerImage?: string;
  mobileImage?: string;
  liveUrl: string;
  displayDomain: string;
  badge: WebsitePortfolioItem["badge"];
  techStack: string[];
  description: string;
  tags: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  challenge: string;
  solution: string;
  deliverables: string[];
}

function mapCategoryToVariant(
  category: WebsitePortfolioItem["category"]
): Project["mockupVariant"] {
  switch (category) {
    case "E-Commerce":
      return "ecommerce";
    case "SaaS & Corporate":
      return "saas";
    case "Real Estate & Trades":
      return "seo";
    case "Beauty & Services":
    default:
      return "portfolio";
  }
}

export const projects: Project[] = approvedWebsites.map((site) => ({
  id: site.id,
  title: site.title,
  slug: site.slug,
  category: site.category,
  mockupVariant: mapCategoryToVariant(site.category),
  clientIndustry: site.industry,
  image: site.images.hero,
  coverImage: site.images.cover ?? site.images.mobile ?? site.images.hero,
  footerImage: site.images.footer,
  mobileImage: site.images.mobile,
  liveUrl: site.liveUrl,
  displayDomain: site.displayDomain,
  badge: site.badge,
  techStack: site.techStack,
  description: site.summary,
  tags: site.techStack,
  metrics: [
    { label: "Live Status", value: "Live" },
    { label: "Stack", value: site.techStack[0] ?? "Custom" },
  ],
  challenge: `${site.title} needed a clean, credible online presence that presents its services clearly on both desktop and mobile phones and guides visitors directly toward booking, buying, or requesting a quote.`,
  solution: `Built on ${site.techStack.join(", ")}, the finished website focuses on clear visual hierarchy, straightforward navigation, fast loading, and uncluttered mobile-first layouts across every key page.`,
  deliverables: site.highlights,
}));

export const categories = [
  "All",
  "Beauty & Services",
  "SaaS & Corporate",
  "E-Commerce",
  "Real Estate & Trades",
] as const;
