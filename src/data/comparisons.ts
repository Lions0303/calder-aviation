export type CompareFaq = { question: string; answer: string };

export type ComparisonPage = {
  slug: string;
  aSlug: string;
  bSlug: string;
  titleTag: string;
  metaDescription: string;
  summary: string;
  intro: string[];
  aFits: string[];
  bFits: string[];
  preBuy: string[];
  resale: string[];
  faqs: CompareFaq[];
};

export const comparisons: ComparisonPage[] = [
  {
    slug: "gulfstream-g700-vs-bombardier-global-8000",
    aSlug: "gulfstream-g700",
    bSlug: "bombardier-global-8000",
    titleTag: "Gulfstream G700 vs Bombardier Global 8000: Buyer's Comparison",
    metaDescription:
      "Gulfstream G700 vs Bombardier Global 8000: side-by-side published range, speed, cabin, and seating, with mission fit and pre-buy considerations for buyers.",
    summary: "Two flagship ultra-long-range jets compared on published specifications.",
    intro: [
      "The Gulfstream G700 and Bombardier Global 8000 are flagship ultra-long-range jets aimed at principals who need long nonstop intercontinental sectors and a cabin with several living areas. This comparison puts the manufacturer-published specifications in the Calder aircraft directory side by side and explains when each aircraft tends to fit a buyer's mission.",
      "Specifications are only the starting point. Delivery position, cabin completion, program enrollment, inspection status, and records often decide which individual aircraft is the right purchase.",
    ],
    aFits: [
      "Buyers who want the G700's published 7,750 nm range and a cabin listed at 56 ft 11 in long, with up to five living areas.",
      "Operators already familiar with Gulfstream flight decks and support who value continuity with an existing fleet.",
      "Missions where a maximum operating speed of Mach 0.935 and the G700 cabin layout match the principal's preferences.",
    ],
    bFits: [
      "Buyers who prioritize published range: the Global 8000 is listed at 8,000 nm, compared with 7,750 nm for the G700.",
      "Buyers who value top speed: the Global 8000 is listed with a maximum operating Mach number of 0.95.",
      "Operators who prefer the Global cabin, listed at 54 ft 5 in long with four living spaces, and Bombardier support.",
    ],
    preBuy: [
      "For the G700, confirm Pearl 700 program enrollment, software load, and any cabin completion deviations before the letter of intent.",
      "For the Global 8000, confirm whether a Global 7500 is being represented as an 8000-capable airframe and what the conversion scope includes.",
      "For both, review engine and airframe program enrollment and transfer terms, inspection status, connectivity, and registry or import history.",
      "Use a pre-buy inspection at a qualified facility and a complete records review before closing through escrow.",
    ],
    resale: [
      "Early aircraft in either model trade heavily on delivery position, specification, and remaining warranty, so documentation matters at resale.",
      "Keep program enrollment continuous and records complete, since buyers of flagship aircraft scrutinize both.",
    ],
    faqs: [
      {
        question: "Which has more range, the G700 or the Global 8000?",
        answer:
          "In the Calder directory, the Global 8000 is listed with a published range of 8,000 nm and the G700 with 7,750 nm. Published range follows stated assumptions, so actual nonstop reach depends on payload, winds, routing, and reserves.",
      },
      {
        question: "Which is faster, the G700 or the Global 8000?",
        answer:
          "The Global 8000 is listed with a maximum operating Mach number of 0.95 and the G700 with 0.935. Both are listed with a typical cruise of 488 kt.",
      },
      {
        question: "How do the cabins compare?",
        answer:
          "The G700 cabin is listed at 6 ft 3 in high, 8 ft 2 in wide, and 56 ft 11 in long. The Global 8000 cabin is listed at 6 ft 2 in high, 8 ft 0 in wide, and 54 ft 5 in long.",
      },
      {
        question: "How do I decide between the G700 and Global 8000?",
        answer:
          "Start with your longest regular city pairs and passenger loads, then compare specific aircraft on condition, programs, completion, and records. The Calder advisory desk can help at advisory@calderaviation.com.",
      },
    ],
  },
  {
    slug: "bombardier-challenger-3500-vs-embraer-praetor-600",
    aSlug: "bombardier-challenger-3500",
    bSlug: "embraer-praetor-600",
    titleTag: "Bombardier Challenger 3500 vs Embraer Praetor 600: Buyer's Comparison",
    metaDescription:
      "Challenger 3500 vs Praetor 600: side-by-side published range, speed, cabin dimensions, and baggage, with mission fit and pre-buy considerations for super-midsize buyers.",
    summary: "Two super-midsize jets compared on published specifications.",
    intro: [
      "The Bombardier Challenger 3500 and Embraer Praetor 600 are both super-midsize jets used for transcontinental and some longer international missions. This comparison places their manufacturer-published specifications from the Calder aircraft directory side by side.",
      "The two aircraft differ in published range, cabin width, cabin length, and baggage volume, so the right choice depends on the buyer's routes, passenger loads, and preferences.",
    ],
    aFits: [
      "Buyers who prioritize cabin width: the Challenger 3500 cabin is listed at 7 ft 2 in wide, compared with 6 ft 10 in for the Praetor 600.",
      "North American missions where the Challenger 3500's published 3,400 nm range covers the regular city pairs with margin.",
      "Operators who prefer Bombardier's cabin features, such as Nuage seating and the voice-controlled cabin.",
    ],
    bFits: [
      "Buyers who need more published range: the Praetor 600 is listed at 4,018 nm, compared with 3,400 nm for the Challenger 3500.",
      "Buyers who want a longer cabin, listed at 27 ft 6 in for the Praetor 600 compared with 25 ft 2 in for the Challenger 3500.",
      "Buyers who carry more baggage: the Praetor 600 is listed with about 155 cu ft of baggage volume, compared with 106 cu ft for the Challenger 3500.",
    ],
    preBuy: [
      "For the Challenger 3500, separate Challenger 3500 aircraft from earlier Challenger 350 serials, and confirm autothrottle, HUD/EVS options, and cabin connectivity.",
      "For the Praetor 600, confirm fly-by-wire software, Fusion avionics loads, and Ka-band options.",
      "For both, confirm continuous engine program enrollment (HTF7350 or HTF7500E), inspection status, and complete logbooks.",
    ],
    resale: [
      "Model designation matters: Challenger 3500 aircraft should be clearly distinguished from Challenger 350 serials in records and marketing.",
      "Continuous program coverage and organized records support resale for both models.",
    ],
    faqs: [
      {
        question: "Which has more range, the Challenger 3500 or the Praetor 600?",
        answer:
          "In the Calder directory, the Praetor 600 is listed with a published range of 4,018 nm and the Challenger 3500 with 3,400 nm. Actual nonstop reach depends on payload, winds, routing, and reserves.",
      },
      {
        question: "Which has the wider cabin?",
        answer:
          "The Challenger 3500 cabin is listed at 7 ft 2 in wide, and the Praetor 600 cabin at 6 ft 10 in wide. Both are listed at 6 ft 0 in high.",
      },
      {
        question: "What should I check before buying either aircraft pre-owned?",
        answer:
          "Review complete logbooks, engine program enrollment, inspection status, avionics software, connectivity, and damage history, and complete a pre-buy inspection at a qualified facility.",
      },
      {
        question: "Can I compare these aircraft with other super-midsize jets?",
        answer:
          "Yes. Use the Calder comparison tool to compare models side by side, and see the super-midsize jets class guide for the wider field.",
      },
    ],
  },
  {
    slug: "cessna-citation-longitude-vs-bombardier-challenger-3500",
    aSlug: "cessna-citation-longitude",
    bSlug: "bombardier-challenger-3500",
    titleTag: "Cessna Citation Longitude vs Bombardier Challenger 3500: Buyer's Comparison",
    metaDescription:
      "Citation Longitude vs Challenger 3500: side-by-side published range, speed, cabin dimensions, and baggage, with mission fit and pre-buy considerations for buyers.",
    summary: "Two super-midsize jets compared on published specifications.",
    intro: [
      "The Cessna Citation Longitude and Bombardier Challenger 3500 are super-midsize jets with similar published range, and buyers often shortlist them together. This comparison sets out their manufacturer-published specifications from the Calder aircraft directory.",
      "With published range close between the two, the decision often comes down to cabin cross-section, avionics preference, baggage, and the condition and history of the specific aircraft.",
    ],
    aFits: [
      "Buyers stepping up from midsize Citations who value the Longitude's Garmin G5000 flight deck and flat-floor cabin.",
      "Missions within the Longitude's published 3,500 nm range, slightly longer than the Challenger 3500's listed 3,400 nm.",
      "Buyers who want a walk-in baggage compartment, with 112 cu ft listed for the Longitude.",
    ],
    bFits: [
      "Buyers who prioritize cabin width: the Challenger 3500 is listed at 7 ft 2 in wide, compared with 6 ft 5 in for the Longitude.",
      "Buyers who prefer Bombardier's cabin features, such as Nuage seating and the voice-controlled cabin.",
      "Operators already familiar with Bombardier support and the Challenger family.",
    ],
    preBuy: [
      "For the Longitude, G5000 software, autothrottles, and connectivity options vary by serial, and HTF7700L program coverage should be confirmed with the engine manufacturer.",
      "For the Challenger 3500, separate Challenger 3500 aircraft from earlier Challenger 350 serials, and confirm autothrottle, HUD/EVS options, and connectivity.",
      "For both, review inspection status, logbook continuity, damage history, and cabin and paint condition.",
    ],
    resale: [
      "Avionics software status and connectivity can influence buyer interest, so keep upgrade records organized.",
      "Continuous engine program coverage and complete records support resale for both models.",
    ],
    faqs: [
      {
        question: "Which has more range, the Citation Longitude or the Challenger 3500?",
        answer:
          "In the Calder directory, the Citation Longitude is listed with a published range of 3,500 nm and the Challenger 3500 with 3,400 nm. Actual nonstop reach depends on payload, winds, routing, and reserves.",
      },
      {
        question: "Which has the wider cabin?",
        answer:
          "The Challenger 3500 cabin is listed at 7 ft 2 in wide, and the Citation Longitude cabin at 6 ft 5 in wide. Both are listed at 6 ft 0 in high and 25 ft 2 in long.",
      },
      {
        question: "Which avionics does each aircraft use?",
        answer:
          "The Citation Longitude is listed with the Garmin G5000, and the Challenger 3500 with Collins Pro Line 21 Advanced with autothrottle.",
      },
      {
        question: "How do I compare the operating costs of these jets?",
        answer:
          "Use the Calder operating cost calculator for models with verified cost inputs, and contact the advisory desk at advisory@calderaviation.com for a current review.",
      },
    ],
  },
  {
    slug: "pilatus-pc-12-ngx-vs-daher-tbm-960",
    aSlug: "pilatus-pc-12-ngx",
    bSlug: "daher-tbm-960",
    titleTag: "Pilatus PC-12 NGX vs Daher TBM 960: Buyer's Comparison",
    metaDescription:
      "Pilatus PC-12 NGX vs Daher TBM 960: side-by-side published range, cruise speed, seating, and cabin, with mission fit and pre-buy considerations for turboprop buyers.",
    summary: "Two single-engine turboprops compared on published specifications.",
    intro: [
      "The Pilatus PC-12 NGX and Daher TBM 960 are single-engine turboprops that buyers often compare when choosing between cabin utility and speed. This comparison places their manufacturer-published specifications from the Calder aircraft directory side by side.",
      "The two aircraft use different range bases, so compare published range with care and test your own city pairs in the range planner.",
    ],
    aFits: [
      "Buyers who need cabin volume, a standard cargo door, and seating listed at 6 typical and up to 9 passengers.",
      "Missions that include short or remote strips, where the PC-12 NGX's utility matters more than cruise speed.",
      "Operators who carry bulky baggage or equipment.",
    ],
    bFits: [
      "Buyers who prioritize speed: the TBM 960 is listed with a maximum cruise speed of 330 kt, compared with a high-speed cruise of 290 kt for the PC-12 NGX.",
      "Owner-pilots who want the Garmin G3000 flight deck with HomeSafe emergency autoland.",
      "Regional trips with typical accommodation of one pilot plus five passengers.",
    ],
    preBuy: [
      "For the PC-12 NGX, review engine program, propeller overhaul, and any unimproved-runway history, and distinguish NGX aircraft from earlier PC-12 NG serials.",
      "For the TBM 960, confirm PT6E-66XT engine program status, engine hours and cycles, propeller condition, Garmin G3000 software loads, and HomeSafe autoland status.",
      "For both, review single-engine turbine insurance and training requirements, logbook continuity, and damage history.",
    ],
    resale: [
      "Engine program status, propeller condition, and a clear operating history support resale for both turboprops.",
      "Document avionics upgrades and any interior reconfigurations.",
    ],
    faqs: [
      {
        question: "Which is faster, the PC-12 NGX or the TBM 960?",
        answer:
          "The TBM 960 is listed with a maximum cruise speed of 330 kt. The PC-12 NGX is listed with a typical cruise of 280 kt and a high-speed cruise of 290 kt.",
      },
      {
        question: "Which has more range, the PC-12 NGX or the TBM 960?",
        answer:
          "The PC-12 NGX is listed with a published range of 1,803 nm, and the TBM 960 with a maximum range of 1,730 nm at 252 KTAS with maximum fuel and a 45-minute reserve. Because the bases differ, compare them with care.",
      },
      {
        question: "Which carries more passengers?",
        answer:
          "The PC-12 NGX is listed with 6 passengers typical and up to 9. The TBM 960 is listed with typical accommodation of 1 pilot plus 5 passengers.",
      },
      {
        question: "Can Calder Aviation help me buy a turboprop?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review of suitable aircraft.",
      },
    ],
  },
  {
    slug: "cirrus-vision-jet-sf50-vs-embraer-phenom-100ex",
    aSlug: "cirrus-vision-jet-sf50",
    bSlug: "embraer-phenom-100ex",
    titleTag: "Cirrus Vision Jet SF50 vs Embraer Phenom 100EX: Buyer's Comparison",
    metaDescription:
      "Cirrus Vision Jet SF50 vs Embraer Phenom 100EX: side-by-side published range, cruise speed, engines, and seating, with mission fit and pre-buy considerations.",
    summary: "A single-engine personal jet and an entry-level twinjet compared on published specifications.",
    intro: [
      "The Cirrus Vision Jet SF50 and Embraer Phenom 100EX are very light jets that appeal to different buyers: the Vision Jet is a single-engine personal jet built around the owner-pilot, while the Phenom 100EX is Embraer's entry-level twinjet. This comparison sets out their manufacturer-published specifications from the Calder aircraft directory.",
      "Their published range figures use different bases, so use them as a starting point and test specific city pairs in the range planner.",
    ],
    aFits: [
      "Owner-pilots moving up from a high-performance piston aircraft who want a single-engine jet.",
      "Buyers who value the Cirrus Airframe Parachute System (CAPS), fitted as standard.",
      "Short regional trips where the Vision Jet's maximum cruise speed of 317 KTAS meets the mission.",
    ],
    bFits: [
      "Buyers who prefer a twin-engine jet, with two Pratt & Whitney Canada PW617F1-E engines listed.",
      "Buyers who prioritize speed: the Phenom 100EX is listed with a high-speed cruise of 406 kt.",
      "Buyers who value the Phenom cabin cross-section, listed at 4 ft 11 in high, and 64 cu ft of baggage and stowage.",
    ],
    preBuy: [
      "For the Vision Jet, identify the generation (original SF50, G2, G2+, or G3), confirm CAPS repack status, and review Williams FJ33 engine program coverage.",
      "For the Phenom 100EX, review engine program enrollment, inspection status, and avionics loads.",
      "For both, check logbook continuity, damage history, operating history such as training use, and insurance and training requirements for owner-flown operation.",
    ],
    resale: [
      "Generation and equipment affect buyer interest in the Vision Jet, so keep documentation clear.",
      "Complete records and program coverage support resale for both models.",
    ],
    faqs: [
      {
        question: "Is the Vision Jet a single-engine jet?",
        answer:
          "Yes. The Cirrus Vision Jet SF50 is listed with one Williams International FJ33-5A engine. The Phenom 100EX is listed with two Pratt & Whitney Canada PW617F1-E engines.",
      },
      {
        question: "Which is faster, the Vision Jet or the Phenom 100EX?",
        answer:
          "The Phenom 100EX is listed with a high-speed cruise of 406 kt, and the Vision Jet SF50 with a maximum cruise speed of 317 KTAS.",
      },
      {
        question: "How do their published ranges compare?",
        answer:
          "The Vision Jet SF50 is listed with a maximum range of 1,275 nm, and the Phenom 100EX with an NBAA IFR range of 1,178 nm with four occupants. Because the bases differ, compare them with care.",
      },
      {
        question: "Can Calder Aviation help me compare very light jets?",
        answer:
          "Yes. Use the comparison tool and the very light jets class guide, then contact the advisory desk at advisory@calderaviation.com.",
      },
    ],
  },
  {
    slug: "cirrus-sr22t-vs-beechcraft-bonanza-g36",
    aSlug: "cirrus-sr22t",
    bSlug: "beechcraft-bonanza-g36",
    titleTag: "Cirrus SR22T vs Beechcraft Bonanza G36: Buyer's Comparison",
    metaDescription:
      "Cirrus SR22T vs Beechcraft Bonanza G36: side-by-side published range, cruise speed, engine, and seating, with mission fit and pre-buy considerations for piston buyers.",
    summary: "Two single-engine piston aircraft compared on published specifications.",
    intro: [
      "The Cirrus SR22T and Beechcraft Bonanza G36 are single-engine piston aircraft popular with owner-pilots, and a common first step into aircraft ownership. This comparison sets out their manufacturer-published specifications from the Calder aircraft directory.",
      "Published piston range figures use different bases from each other and from jet ranges, so treat them as a starting point rather than a direct ranking.",
    ],
    aFits: [
      "Buyers who want turbocharging: the SR22T is listed with a Continental TSIO-550-K turbocharged engine, and Cirrus publishes a maximum operating altitude of 25,000 ft.",
      "Buyers who prioritize speed: the SR22T is listed with a maximum cruise speed of 213 KTAS.",
      "Buyers who value the Cirrus Airframe Parachute System (CAPS), fitted as standard.",
    ],
    bFits: [
      "Buyers who want six seats standard, with club seating in the third and fourth positions.",
      "Buyers who prefer the Bonanza's conventional tail and double utility doors for loading passengers and baggage.",
      "Pilots who fly at lower altitudes where a normally aspirated Continental IO-550-B suits the mission.",
    ],
    preBuy: [
      "For the SR22T, identify the generation and equipment, including TKS ice protection and air conditioning, and confirm CAPS repack status.",
      "For the Bonanza G36, check Garmin G1000 NXi software loads, propeller overhaul status, and compliance with applicable airworthiness directives.",
      "For both, review engine time since new or overhaul, compression results, cylinder work, corrosion, logbook continuity, and damage history.",
    ],
    resale: [
      "Engine time, avionics equipment, and complete logbooks strongly influence buyer interest in piston aircraft.",
      "Document upgrades, inspections, and any damage repairs clearly.",
    ],
    faqs: [
      {
        question: "Which is faster, the SR22T or the Bonanza G36?",
        answer:
          "The SR22T is listed with a maximum cruise speed of 213 KTAS. The Bonanza G36 is listed with a maximum cruise speed of 176 KTAS at 3,605 lb (174 KTAS at 3,805 lb).",
      },
      {
        question: "Which has more range?",
        answer:
          "The SR22T is listed with a maximum range of 1,021 nm at 55% power, and the Bonanza G36 with a maximum ferry range of 920 nm under VFR conditions. The bases differ, so compare them with care.",
      },
      {
        question: "Which seats more people?",
        answer:
          "The Bonanza G36 is listed with six seats standard. The SR22T is listed with seating for the pilot and up to four passengers.",
      },
      {
        question: "Can Calder Aviation help me buy a piston aircraft?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
];

export const existingInsightComparisons = [
  {
    href: "/insights/gulfstream-g650er-vs-bombardier-global-7500-buyers-comparison",
    label: "Gulfstream G650ER vs Bombardier Global 7500",
    classes: "Ultra-long-range jets",
    summary: "Buyer's comparison of two flagship ultra-long-range jets.",
  },
  {
    href: "/insights/cessna-citation-latitude-vs-embraer-praetor-500",
    label: "Cessna Citation Latitude vs Embraer Praetor 500",
    classes: "Midsize jets",
    summary: "Midsize comparison covering cabin, range, and buyer considerations.",
  },
  {
    href: "/insights/embraer-phenom-300e-vs-cessna-citation-cj4-gen2",
    label: "Embraer Phenom 300E vs Cessna Citation CJ4 Gen2",
    classes: "Light jets",
    summary: "Light jet comparison for buyers choosing between two popular models.",
  },
  {
    href: "/insights/pilatus-pc-12-ngx-vs-beechcraft-king-air-360",
    label: "Pilatus PC-12 NGX vs Beechcraft King Air 360",
    classes: "Turboprops",
    summary: "Single-engine vs twin-engine turboprop comparison.",
  },
];

export function getComparison(slug: string): ComparisonPage | undefined {
  return comparisons.find((item) => item.slug === slug);
}
