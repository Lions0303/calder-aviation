import { formatFeet } from "@/lib/format";
import { classForCategory } from "@/data/aircraftClasses";
import { cornerstoneCatalog } from "@/lib/cornerstone";
import { comparisons as comparePages } from "@/data/comparisons";
import { getAircraft } from "@/data/aircraft";
import type { AircraftCategory, AircraftModel } from "@/lib/types";

export type ModelFaq = { question: string; answer: string };
export type RelatedLink = { href: string; label: string };

const fmt = (n: number) => n.toLocaleString("en-US");

const SHORT_NAMES: Record<string, string> = {
  "cessna-citation-longitude": "Citation Longitude",
  "cessna-citation-latitude": "Citation Latitude",
  "cessna-citation-xls-plus": "Citation XLS+",
  "cessna-citation-cj4-gen2": "Citation CJ4 Gen2",
  "cessna-citation-m2-gen2": "Citation M2 Gen2",
  "beechcraft-king-air-360": "King Air 360",
  "beechcraft-king-air-350i": "King Air 350i",
  "beechcraft-king-air-250": "King Air 250",
  "beechcraft-king-air-260": "King Air 260",
  "beechcraft-bonanza-g36": "Bonanza G36",
  "beechcraft-baron-g58": "Baron G58",
  "hondajet-elite-ii": "HondaJet Elite II",
  "cessna-citation-sovereign-plus": "Citation Sovereign+",
};

/** "Gulfstream G700" -> "G700"; keeps the full name when it has no separate model part. */
export function shortName(model: AircraftModel): string {
  if (SHORT_NAMES[model.slug]) return SHORT_NAMES[model.slug];
  const prefix = model.manufacturer + " ";
  const stripped = model.name.startsWith(prefix) ? model.name.slice(prefix.length) : model.name;
  return stripped.length > 1 ? stripped : model.name;
}

function classNoun(category: AircraftCategory): string {
  switch (category) {
    case "Ultra Long Range":
      return "ultra-long-range jet";
    case "Heavy":
      return "large-cabin (heavy) jet";
    case "Super-Midsize":
      return "super-midsize jet";
    case "Midsize":
      return "midsize jet";
    case "Light":
      return "light jet";
    case "Very Light":
      return "very light jet";
    case "Turboprop":
      return "turboprop";
    case "Piston":
      return "piston aircraft";
  }
}

function article(noun: string): string {
  return /^[aeiou]/i.test(noun) ? "an" : "a";
}

const CLASS_MISSION: Record<AircraftCategory, string> = {
  "Ultra Long Range":
    "Ultra-long-range jets are built for nonstop intercontinental sectors, with cabins arranged in several living areas.",
  Heavy:
    "Large-cabin jets serve transcontinental and many transatlantic missions with wide, stand-up cabins.",
  "Super-Midsize":
    "Super-midsize jets combine coast-to-coast range with a stand-up cabin for corporate and private travel.",
  Midsize: "Midsize jets serve regional and transcontinental trips with a comfortable cabin for small groups.",
  Light: "Light jets serve regional missions for small groups, often with single-pilot capability.",
  "Very Light":
    "Very light jets serve short regional missions and are often flown by owner-pilots.",
  Turboprop:
    "Turboprops serve regional missions and can often use shorter runways than comparable jets.",
  Piston:
    "Piston aircraft serve regional trips, are typically owner-flown, and are a common first step into aircraft ownership.",
};

const CLASS_CHECKS: Record<AircraftCategory, string> = {
  "Ultra Long Range":
    "engine and airframe program enrollment and transfer terms, cabin completion and connectivity, inspection status, and registry or import history",
  Heavy:
    "inspection status and time remaining to major airframe and engine events, engine program enrollment, avionics upgrades, and cabin refurbishment history",
  "Super-Midsize":
    "engine program status, inspection intervals, avionics and connectivity, and cabin condition",
  Midsize: "engine program status, inspection intervals, avionics, and cabin and paint condition",
  Light: "engine program status, avionics, single-pilot equipment, and operating history such as charter or training use",
  "Very Light":
    "engine program status where applicable, avionics, operating history such as training use, and insurance and training requirements for owner-flown operation",
  Turboprop:
    "engine and propeller overhaul status, landing gear condition, any unimproved-runway history, and avionics",
  Piston:
    "engine time since new or overhaul, compression results, corrosion, propeller records, and avionics",
};

function rangeBasis(model: AircraftModel): string {
  const label = model.rangeLabel ?? "NBAA IFR range";
  return label.charAt(0).toLowerCase() + label.slice(1);
}

function speedSentence(model: AircraftModel): string {
  const parts: string[] = [];
  if (model.cruiseKtas !== null) {
    parts.push(
      model.category === "Piston"
        ? "a cruise speed of " + fmt(model.cruiseKtas) + " kt"
        : "a typical cruise of " + fmt(model.cruiseKtas) + " kt",
    );
  }
  if (model.highSpeedKtas !== null) {
    const label =
      model.cruiseKtas === null || model.category === "Piston" ? "a maximum cruise speed of " : "a high-speed cruise of ";
    parts.push(label + fmt(model.highSpeedKtas) + " kt");
  }
  if (model.maxMach !== null) parts.push("a maximum operating Mach number of " + model.maxMach.toFixed(model.maxMach * 1000 % 10 === 0 ? 2 : 3));
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0];
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

function seatingSentence(model: AircraftModel): string {
  if (model.seatingLabel) return "The published seating is " + (model.seatingLabel.startsWith("Up to") ? "up to" + model.seatingLabel.slice(5) : model.seatingLabel) + ".";
  return (
    "The directory lists " +
    model.passengersTypical +
    " passengers in a typical layout and up to " +
    model.passengersMax +
    "."
  );
}

function cabinSentence(model: AircraftModel): string {
  const dims: string[] = [];
  if (model.cabinHeightFt !== null) dims.push(formatFeet(model.cabinHeightFt) + " high");
  if (model.cabinWidthFt !== null) dims.push(formatFeet(model.cabinWidthFt) + " wide");
  if (model.cabinLengthFt !== null) dims.push(formatFeet(model.cabinLengthFt) + " long");
  if (dims.length === 0) return "";
  return " The cabin is listed as " + (dims.length > 1 ? dims.slice(0, -1).join(", ") + " and " + dims[dims.length - 1] : dims[0]) + ".";
}

export function modelFaqs(model: AircraftModel): ModelFaq[] {
  const short = shortName(model);
  const noun = classNoun(model.category);
  const hub = classForCategory(model.category);
  const hubName = hub ? hub.name.toLowerCase() : noun + "s";
  const speed = speedSentence(model);

  if (model.inDevelopment) {
    return [
      {
        question: "Is the " + model.name + " in service?",
        answer:
          "No. The " +
          short +
          " is in development and not yet in service, so it is not available as an in-service pre-owned aircraft. Published figures remain subject to certification and completion. Buyers who need an aircraft sooner can compare in-service " +
          hubName +
          ", and the desk can discuss delivery positions.",
      },
      {
        question: "What is the published range of the " + model.name + "?",
        answer:
          "The " +
          short +
          " has a published " +
          rangeBasis(model) +
          " of " +
          fmt(model.rangeNm) +
          " nm, based on the manufacturer's published specifications, which remain subject to certification. Actual nonstop reach depends on payload, winds, routing, and reserves. Use the Calder range planner to test a specific city pair.",
      },
      {
        question: "How fast is the " + model.name + ", and how many passengers does it carry?",
        answer:
          (speed ? "The " + short + " is published with " + speed + ". " : "") +
          seatingSentence(model) +
          cabinSentence(model) +
          " Engines: " +
          model.engines +
          ". Avionics: " +
          model.avionics +
          ".",
      },
      {
        question: "How can I evaluate the " + short + " before it enters service?",
        answer:
          "Treat any " +
          short +
          " discussion as a delivery-position and specification review. " +
          model.acquisitionNotes.join(" ") +
          " Compare it with in-service alternatives in the same class, and contact the desk at advisory@calderaviation.com for a current review.",
      },
    ];
  }

  const faqs: ModelFaq[] = [
    {
      question: "What is the published range of the " + model.name + "?",
      answer:
        "The " +
        short +
        " has a published " +
        rangeBasis(model) +
        " of " +
        fmt(model.rangeNm) +
        " nm. Published range figures follow stated assumptions, so actual nonstop reach depends on payload, winds, routing, and reserves. Use the Calder range planner to test a specific city pair before relying on the brochure figure.",
    },
    {
      question: "How fast is the " + model.name + ", and how many passengers does it carry?",
      answer:
        (speed ? "The " + short + " is published with " + speed + ". " : "") +
        seatingSentence(model) +
        cabinSentence(model) +
        " Engines: " +
        model.engines +
        ". Avionics: " +
        model.avionics +
        ".",
    },
    {
      question: "What should I check before buying a pre-owned " + short + "?",
      answer:
        "Start with complete, continuous logbooks and maintenance records, airworthiness directive compliance, and any damage history. For " +
        article(noun) +
        " " +
        noun +
        ", also focus on " +
        CLASS_CHECKS[model.category] +
        ". Model-specific points: " +
        model.acquisitionNotes.join(" ") +
        " A pre-buy inspection at a qualified facility should confirm the records and the condition of the aircraft.",
    },
    {
      question: "How do I buy or sell a " + short + "?",
      answer:
        CLASS_MISSION[model.category] +
        " Buying a " +
        short +
        " usually moves from defining the mission and budget, to searching and evaluating aircraft, a letter of intent, a pre-buy inspection and records review, and closing through escrow with a title search. Sellers benefit from organized records, a realistic valuation, and a clear plan for the pre-buy. Calder Aviation advises buyers and sellers across " +
        hubName +
        " and other classes; contact the desk at advisory@calderaviation.com for a current review of " +
        short +
        " availability and value.",
    },
  ];
  return faqs;
}

const COMPARISONS: { slug: string; label: string; models: string[] }[] = [
  {
    slug: "pilatus-pc-12-ngx-vs-beechcraft-king-air-360",
    label: "Pilatus PC-12 NGX vs Beechcraft King Air 360",
    models: ["pilatus-pc-12-ngx", "beechcraft-king-air-360", "pilatus-pc-24", "embraer-phenom-300e"],
  },
  {
    slug: "gulfstream-g650er-vs-bombardier-global-7500-buyers-comparison",
    label: "Gulfstream G650ER vs Bombardier Global 7500: buyer's comparison",
    models: ["gulfstream-g650er", "bombardier-global-7500"],
  },
  {
    slug: "embraer-phenom-300e-vs-cessna-citation-cj4-gen2",
    label: "Embraer Phenom 300E vs Cessna Citation CJ4 Gen2",
    models: [
      "embraer-phenom-300e",
      "cessna-citation-cj4-gen2",
      "cessna-citation-latitude",
      "embraer-praetor-500",
      "hondajet-elite-ii",
      "pilatus-pc-24",
    ],
  },
  {
    slug: "cessna-citation-latitude-vs-embraer-praetor-500",
    label: "Cessna Citation Latitude vs Embraer Praetor 500",
    models: [
      "cessna-citation-latitude",
      "embraer-praetor-500",
      "bombardier-challenger-3500",
      "cessna-citation-longitude",
      "embraer-praetor-600",
    ],
  },
];

const CORE_GUIDES: RelatedLink[] = [
  { href: "/insights/how-to-buy-a-private-jet-complete-guide", label: "How to buy a private jet: complete guide" },
  { href: "/insights/how-to-sell-an-aircraft-for-maximum-value", label: "How to sell an aircraft for maximum value" },
  {
    href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags",
    label: "Aircraft pre-buy inspection checklist and red flags",
  },
  { href: "/insights/aircraft-records-and-logbooks-guide", label: "Aircraft records and logbooks guide" },
  { href: "/insights/aircraft-escrow-and-title-process", label: "Aircraft escrow and title process" },
];

const CLASS_GUIDES: Partial<Record<AircraftCategory, RelatedLink[]>> = {
  Turboprop: [{ href: "/insights/how-much-does-a-private-jet-cost", label: "How much does a private jet cost" }],
  Piston: [{ href: "/insights/how-much-does-a-private-jet-cost", label: "How much does a private jet cost" }],
};

export function relatedGuides(model: AircraftModel): RelatedLink[] {
  const live = new Set(cornerstoneCatalog.map((article) => article.slug));
  const comparisons = COMPARISONS.filter((c) => c.models.includes(model.slug) && live.has(c.slug)).map((c) => ({
    href: "/insights/" + c.slug,
    label: c.label,
  }));
  const hub = classForCategory(model.category);
  const newComparisons = comparePages
    .filter((c) => c.aSlug === model.slug || c.bSlug === model.slug)
    .map((c) => {
      const a = getAircraft(c.aSlug);
      const b = getAircraft(c.bSlug);
      return { href: "/compare/" + c.slug, label: (a?.name ?? c.aSlug) + " vs " + (b?.name ?? c.bSlug) };
    });
  const kingAirs = ["beechcraft-king-air-360", "beechcraft-king-air-350i", "beechcraft-king-air-260", "beechcraft-king-air-250"];
  const familyLinks: RelatedLink[] = kingAirs.includes(model.slug)
    ? kingAirs.filter((slug) => slug !== model.slug).flatMap((slug) => {
        const other = getAircraft(slug);
        return other ? [{ href: "/aircraft/" + slug, label: other.name }] : [];
      })
    : [];
  const links: RelatedLink[] = [
    ...familyLinks,
    ...comparisons,
    ...newComparisons,
    ...CORE_GUIDES.filter((g) => live.has(g.href.replace("/insights/", ""))),
    ...(CLASS_GUIDES[model.category] ?? []),
  ];
  if (hub) links.push({ href: "/aircraft/class/" + hub.slug, label: hub.name + " class guide" });
  return links;
}
