import { getUiConcept, uiConceptHref, uiConceptScreenImage } from "@/lib/ui-concepts";

export interface HeroTile {
  title: string;
  /** Shown on the tile. Say "concept" for anything that was not client work. */
  label: "Client website" | "Website concept" | "App concepts" | "Brand concept";
  href: string;
  /** One image fills the tile. Three phone screens stand side by side. */
  images: { src: string; srcSet?: string }[];
}

/** One tile is shown large. Two tiles are stacked. */
export type HeroColumn = [HeroTile] | [HeroTile, HeroTile];

const concept = (slug: string): HeroTile => {
  const design = getUiConcept(slug)!;
  const { src, srcSet } = uiConceptScreenImage(design, 0);
  return {
    title: design.title,
    label: "Website concept",
    href: uiConceptHref(design),
    images: [{ src, srcSet }],
  };
};

const client = (slug: string, title: string): HeroTile => ({
  title,
  label: "Client website",
  href: `/portfolio/${slug}`,
  images: [{ src: `/portfolio/hero/${slug}.webp` }],
});

const brand = (file: string, title: string): HeroTile => ({
  title,
  label: "Brand concept",
  href: "/services/brand-identity",
  images: [{ src: `/portfolio/hero/${file}.webp` }],
});

const apps: HeroTile = {
  title: "Marisol Bay, Nocto and Oriel",
  label: "App concepts",
  href: "/portfolio#mobile-apps",
  images: ["nocto", "marisol-bay", "oriel"].map((app) => ({
    src: `/portfolio/hero/app-${app}.webp`,
  })),
};

/** Left to right around the wall. The first column starts in the center. */
export const heroGallery: HeroColumn[] = [
  [concept("burrowe")],
  [client("makeup-by-andee", "Makeup by Andee"), brand("weatherhouse-packaging", "Weatherhouse packaging")],
  [apps],
  [client("block-a1", "Block A1"), brand("hotel-persiana-collateral", "Hotel Persiana stationery")],
  [concept("sunhold")],
  [client("technicolor-painting", "Technicolor Painting"), brand("ninth-terrace-packaging", "Ninth Terrace packaging")],
  [concept("muckabout")],
  [client("salwa-real-estate", "Salwa Real Estate"), concept("lanefield")],
  [concept("odile-verran")],
  [brand("hotel-persiana-identity", "Hotel Persiana identity"), client("fluid-fill-matic", "Fluid Fill Matic")],
];
