export interface UiConceptScreen {
  /** Used in the page address, for example /portfolio/ui-ux/burrowe#kitchen */
  id: string;
  name: string;
  /** What this screen does and why it looks the way it does. */
  note: string;
}

/** A complete home page we designed for a business we made up. */
export interface UiConcept {
  slug: string;
  title: string;
  business: string;
  summary: string;
  idea: string;
  typeface: string;
  palette: { name: string; hex: string }[];
  /** Background the design is shown on, and the text color that reads on it. */
  stage: string;
  ink: string;
  screens: UiConceptScreen[];
}

export const uiConcepts: UiConcept[] = [
  {
    slug: "odile-verran",
    title: "Odile Verran",
    business: "Wedding and weekly florist",
    summary:
      "A garden at night. Flowers come out of the dark at full size, then one pink screen opens the shop.",
    idea: "The page is a garden at night. Flowers come out of the dark at huge size, the year becomes a row of real stems, and one bright pink screen breaks the dark for the shop.",
    typeface: "Gloock and Instrument Sans",
    palette: [
      { name: "Almost black", hex: "#1c070f" },
      { name: "Wine", hex: "#4a0f22" },
      { name: "Petal", hex: "#f6c3cc" },
      { name: "Blush", hex: "#fbedee" },
      { name: "Stem", hex: "#6f8a5a" },
    ],
    stage: "#f6c3cc",
    ink: "#4a0f22",
    screens: [
      { id: "hero", name: "Hero", note: "One giant peony stands in front of the name, so the florist and the flower are read together." },
      { id: "the-year", name: "The year", note: "Seven stems stand on a month line. You see what is in season before you ask for it." },
      { id: "weddings", name: "Weddings", note: "One night table, edge to edge, with the price range stated up front." },
      { id: "friday-flowers", name: "Friday flowers", note: "The only bright screen. One bouquet, three sizes, a delivery day and one button." },
      { id: "about-odile", name: "About Odile", note: "A portrait and a short note in her own words." },
      { id: "enquiry", name: "Enquiry", note: "The form is one sentence you fill in, which feels like writing to a person." },
    ],
  },
  {
    slug: "burrowe",
    title: "Burrowe",
    business: "Camper trailer workshop",
    summary:
      "One yellow camper, seen every way you would inspect it before buying, down to choosing the paint.",
    idea: "One yellow camper, seen every way you would inspect it before buying: from the side, from the back, in your color, from the inside, and behind your car.",
    typeface: "Bricolage Grotesque",
    palette: [
      { name: "Mist", hex: "#e8ecea" },
      { name: "Pine", hex: "#17332b" },
      { name: "Mustard", hex: "#e3a220" },
      { name: "Birch", hex: "#e9d3ae" },
    ],
    stage: "#17332b",
    ink: "#ffffff",
    screens: [
      { id: "hero", name: "Hero", note: "The camper fills the page in side view, with the measurements a buyer asks for first." },
      { id: "kitchen", name: "Kitchen", note: "The hatch is open and three notes point at the real parts." },
      { id: "paint", name: "Paint", note: "Pick a color and the camper, the price and the delivery month all follow." },
      { id: "inside", name: "Inside", note: "A full-width cabin photo carries the feeling. The words stay out of its way." },
      { id: "towing", name: "Towing", note: "A simple weight scale answers the biggest worry: can my car pull it?" },
      { id: "weekend-rental", name: "Weekend rental", note: "Rent one before you buy one. A smaller first step for a large purchase." },
    ],
  },
  {
    slug: "sunhold",
    title: "Sunhold",
    business: "Home solar and batteries",
    summary:
      "Scrolling the page is one day. The same house stands still while the sky goes from sunrise to night.",
    idea: "Scrolling the page is one day. The same house stands on every key screen while the sky goes from sunrise to night, so you see where the power comes from at each hour.",
    typeface: "Red Hat Display",
    palette: [
      { name: "Sunrise", hex: "#f6dfcf" },
      { name: "Midday", hex: "#8cc4ee" },
      { name: "Afternoon", hex: "#ffe3a0" },
      { name: "Amber", hex: "#ffb000" },
      { name: "Night", hex: "#14183f" },
    ],
    stage: "#ffb000",
    ink: "#10214a",
    screens: [
      { id: "sunrise", name: "Sunrise", note: "The day starts with one field: your address." },
      { id: "midday", name: "Midday", note: "Live readings show power moving from the roof to the house, the battery and the street." },
      { id: "battery", name: "Battery", note: "A large product view with four plain facts and no jargon." },
      { id: "whole-day", name: "Whole day and app", note: "One chart compares sun made with power used, next to the phone app." },
      { id: "night", name: "Night", note: "The house is lit from the battery. The benefit is shown before it is explained." },
      { id: "estimate", name: "Estimate", note: "Two inputs, the monthly bill and the roof direction, give an instant figure." },
    ],
  },
  {
    slug: "muckabout",
    title: "Muckabout",
    business: "Dog daycare",
    summary:
      "Follow the ball. It bounces through the dogs' day and ends up beside a very tired dog.",
    idea: "Follow the ball. One tennis ball flies through the page, bounces through the dogs' day and ends up beside a very tired dog.",
    typeface: "Gabarito",
    palette: [
      { name: "Lilac", hex: "#c8bcff" },
      { name: "Ball", hex: "#e3f04f" },
      { name: "Cocoa", hex: "#2b1710" },
      { name: "Milk", hex: "#fbf8ff" },
      { name: "Grass", hex: "#2f7d4f" },
    ],
    stage: "#e3f04f",
    ink: "#2b1710",
    screens: [
      { id: "hero", name: "Hero", note: "Four dogs watch the ball, and so do you. The promise is one line long." },
      { id: "the-day", name: "The day", note: "The ball bounces through four stops, so a timetable reads as a story." },
      { id: "sizes", name: "Sizes", note: "Dogs stand against a height chart. Owners find their group at a glance." },
      { id: "pick-up-report", name: "Pick-up report", note: "The phone message owners get each evening, shown as the reason to sign up." },
      { id: "book-days", name: "Book days", note: "Tap the weekdays you need and the weekly price changes with you." },
      { id: "home-time", name: "Home time", note: "The ball has stopped and the dog is asleep. The page ends where the day does." },
    ],
  },
  {
    slug: "lanefield",
    title: "Lanefield",
    business: "Outdoor swim club",
    summary:
      "The page is the pool. You start above the water and finish at the bottom of the deep end.",
    idea: "The page is the pool. You start above the water, read the timetable as eight real lanes, and finish at the bottom of the deep end.",
    typeface: "Archivo",
    palette: [
      { name: "Pool", hex: "#19b5c9" },
      { name: "Deep end", hex: "#05314a" },
      { name: "Wet tile", hex: "#e6f3f3" },
      { name: "Lane rope", hex: "#f2452d" },
    ],
    stage: "#19b5c9",
    ink: "#05314a",
    screens: [
      { id: "hero", name: "Hero", note: "The pool from straight above, with today's water, hours and next free lane underneath." },
      { id: "the-club", name: "The club", note: "One big sentence and two photos explain who swims here." },
      { id: "timetable", name: "Timetable", note: "Sessions sit in the eight lanes themselves, and free slots are the only red ones." },
      { id: "coaching", name: "Coaching", note: "An underwater photo with four courses kept to a simple list." },
      { id: "membership", name: "Membership", note: "Three memberships stand like starting blocks of different heights." },
      { id: "visit", name: "Visit", note: "Looking up from the deep end, with the name sinking into the dark." },
    ],
  },
];

export const getUiConcept = (slug: string) =>
  uiConcepts.find((concept) => concept.slug === slug);

export const uiConceptHref = (concept: UiConcept) => `/portfolio/ui-ux/${concept.slug}`;

/** Shown in the opening screen of the homepage, in this order. */
export const heroConcepts = ["odile-verran", "burrowe", "sunhold", "muckabout"]
  .map(getUiConcept)
  .filter((concept) => concept !== undefined);

/** Every screen is 16:10. `index` starts at 0. */
export const uiConceptScreenImage = (concept: UiConcept, index: number) => {
  const base = `/portfolio/ui-ux/${concept.slug}/${index + 1}`;
  return {
    src: `${base}-1200.webp`,
    srcSet: `${index === 0 ? `${base}-640.webp 640w, ` : ""}${base}-1200.webp 1200w, ${base}-2400.webp 2400w`,
    zoom: `${base}-2400.webp`,
  };
};
