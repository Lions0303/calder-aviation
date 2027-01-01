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
  published?: string;
  sources?: { url: string; label: string }[];
  extraRows?: { label: string; a: string; b: string }[];
  verifiedRows?: { label: string; a: string; b: string }[];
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
  {
    slug: "gulfstream-g600-vs-dassault-falcon-6x",
    aSlug: "gulfstream-g600",
    bSlug: "dassault-falcon-6x",
    titleTag: "Gulfstream G600 vs Dassault Falcon 6X: Buyer's Comparison",
    metaDescription:
      "Gulfstream G600 vs Dassault Falcon 6X: side-by-side published range, speed, cabin, and seating, with mission fit and pre-buy considerations for large-cabin buyers.",
    summary: "A long-range Gulfstream and a large-cabin Dassault compared on published specifications.",
    intro: [
      "The Gulfstream G600 and Dassault Falcon 6X are often shortlisted together by buyers who want a modern large-cabin jet for transatlantic and long domestic missions. This comparison places their manufacturer-published specifications from the Calder aircraft directory side by side.",
      "The G600 is listed in the ultra-long-range class and the Falcon 6X in the large-cabin class, so the comparison is mainly about range margin, cabin cross-section, and manufacturer support.",
    ],
    aFits: [
      "Buyers who need more published range: the G600 is listed at 6,600 nm, compared with 5,500 nm for the Falcon 6X.",
      "Buyers who value speed: the G600 is listed with a typical cruise of 488 kt and a maximum operating Mach number of 0.925.",
      "Operators who want the Symmetry Flight Deck and a cabin listed at 45 ft 2 in long with 175 cu ft of baggage.",
    ],
    bFits: [
      "Buyers who prioritize cabin cross-section: the Falcon 6X cabin is listed at 6 ft 6 in high and 8 ft 6 in wide, compared with 6 ft 2 in by 7 ft 7 in for the G600.",
      "Missions where a published 5,500 nm range covers the longest regular sector with margin.",
      "Operators who prefer Dassault design features such as the EASy III flight deck and the published galley skylight.",
    ],
    preBuy: [
      "For the G600, confirm PW815GA engine program status, Symmetry software loads, and cabin management and connectivity options.",
      "For the Falcon 6X, review early-production service bulletin embodiment, PW812D program terms, and cabin completion quality.",
      "For both, review inspection status, logbook continuity, damage history, and registry or import records, with a pre-buy inspection at a qualified facility.",
    ],
    resale: [
      "Program enrollment, inspection status, and a well-documented cabin completion support resale for both models.",
      "Keep connectivity and avionics upgrades documented, since buyers compare equipment closely in this segment.",
    ],
    faqs: [
      {
        question: "Which has more range, the G600 or the Falcon 6X?",
        answer:
          "In the Calder directory, the G600 is listed with a published range of 6,600 nm and the Falcon 6X with 5,500 nm. Actual nonstop reach depends on payload, winds, routing, and reserves.",
      },
      {
        question: "Which has the larger cabin?",
        answer:
          "The Falcon 6X cabin is listed at 6 ft 6 in high and 8 ft 6 in wide, with a length of 40 ft 4 in. The G600 cabin is listed at 6 ft 2 in high, 7 ft 7 in wide, and 45 ft 2 in long.",
      },
      {
        question: "Which is faster, the G600 or the Falcon 6X?",
        answer:
          "The G600 is listed with a typical cruise of 488 kt and a high-speed cruise of 516 kt. The Falcon 6X is listed with a typical cruise of 459 kt and a high-speed cruise of 488 kt.",
      },
      {
        question: "Can Calder Aviation help me compare these aircraft?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
  {
    slug: "gulfstream-g500-vs-bombardier-challenger-650",
    aSlug: "gulfstream-g500",
    bSlug: "bombardier-challenger-650",
    titleTag: "Gulfstream G500 vs Bombardier Challenger 650: Buyer's Comparison",
    metaDescription:
      "Gulfstream G500 vs Bombardier Challenger 650: side-by-side published range, speed, cabin, and seating, with mission fit and pre-buy considerations for large-cabin buyers.",
    summary: "Two large-cabin jets compared on published range, cabin, and buyer considerations.",
    intro: [
      "The Gulfstream G500 and Bombardier Challenger 650 are both large-cabin jets, but they serve different missions. This comparison sets out their manufacturer-published specifications from the Calder aircraft directory.",
      "The main differences are published range, speed, cabin length, and cabin width, so the right choice depends on the buyer's longest regular sectors and how the cabin will be used.",
    ],
    aFits: [
      "Buyers who need longer nonstop sectors: the G500 is listed at 5,300 nm, compared with 4,000 nm for the Challenger 650.",
      "Buyers who value speed: the G500 is listed with a typical cruise of 488 kt and a maximum operating Mach number of 0.925.",
      "Operators who want a longer cabin, listed at 41 ft 6 in with three living areas, and the Symmetry Flight Deck.",
    ],
    bFits: [
      "Buyers who prioritize cabin width: the Challenger 650 cabin is listed at 7 ft 11 in wide, compared with 7 ft 7 in for the G500.",
      "Regional, domestic, and shorter international missions where a published 4,000 nm range is enough.",
      "Corporate shuttle operators who value a flat floor and typical layouts seating 10 to 12.",
    ],
    preBuy: [
      "For the G500, confirm PW814GA program enrollment, software currency, and mission range against the owner's longest sector with reserves and typical winds.",
      "For the Challenger 650, review CF34 program enrollment and hot-section history, Pro Line 21 upgrade status, and corrosion and records on older Challenger airframes.",
      "For both, review inspection status, logbook continuity, and damage history, and close through escrow after a pre-buy inspection.",
    ],
    resale: [
      "Engine program status and complete records support resale for both models.",
      "Document avionics, connectivity, and interior upgrades clearly.",
    ],
    faqs: [
      {
        question: "Which has more range, the G500 or the Challenger 650?",
        answer:
          "In the Calder directory, the G500 is listed with a published range of 5,300 nm and the Challenger 650 with 4,000 nm.",
      },
      {
        question: "Which has the wider cabin?",
        answer:
          "The Challenger 650 cabin is listed at 7 ft 11 in wide and the G500 cabin at 7 ft 7 in wide. The G500 cabin is listed as longer, at 41 ft 6 in compared with 25 ft 7 in.",
      },
      {
        question: "Which is faster?",
        answer:
          "The G500 is listed with a typical cruise of 488 kt and the Challenger 650 with 447 kt.",
      },
      {
        question: "Can Calder Aviation help me compare these aircraft?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
  {
    slug: "dassault-falcon-8x-vs-bombardier-global-6500",
    aSlug: "dassault-falcon-8x",
    bSlug: "bombardier-global-6500",
    titleTag: "Dassault Falcon 8X vs Bombardier Global 6500: Buyer's Comparison",
    metaDescription:
      "Dassault Falcon 8X vs Bombardier Global 6500: side-by-side published range, speed, cabin, and seating, with mission fit and pre-buy considerations for ultra-long-range buyers.",
    summary: "A three-engine Falcon and a twin-engine Global compared on published specifications.",
    intro: [
      "The Dassault Falcon 8X and Bombardier Global 6500 are ultra-long-range jets with similar published range. This comparison places their manufacturer-published specifications from the Calder aircraft directory side by side.",
      "The Falcon 8X is a tri-jet, while the Global 6500 has two engines, so maintenance planning, cabin preferences, and mission profile all play a part in the decision.",
    ],
    aFits: [
      "Buyers who value the Falcon 8X's three-engine layout and the short-field performance that Dassault owners often cite.",
      "Operators who want a cabin listed at 42 ft 8 in long with up to three lounges plus a crew rest.",
      "Buyers who prefer the EASy III flight deck and Dassault support.",
    ],
    bFits: [
      "Buyers who want slightly more published range: the Global 6500 is listed at 6,600 nm, compared with 6,450 nm for the Falcon 8X.",
      "Buyers who value cruise speed: the Global 6500 is listed with a typical cruise of 488 kt, compared with 459 kt for the Falcon 8X.",
      "Operators who prefer a twin-engine layout, the Vision flight deck, and a baggage compartment listed at 195 cu ft.",
    ],
    preBuy: [
      "For the Falcon 8X, model three-engine maintenance planning explicitly, and inventory EASy III software, options, and connectivity. Verify actual completion weight if short-field performance matters.",
      "For the Global 6500, distinguish it from earlier Global 6000 airframes, and confirm Pearl 15 program status and Vision flight deck software in writing.",
      "For both, review inspection status, program transfer terms, logbook continuity, and damage history.",
    ],
    resale: [
      "Program enrollment, inspection status, and complete records support resale for both models.",
      "Document paint, interior, and connectivity refreshes, which are common on mid-life aircraft.",
    ],
    faqs: [
      {
        question: "Which has more range, the Falcon 8X or the Global 6500?",
        answer:
          "In the Calder directory, the Global 6500 is listed with a published range of 6,600 nm and the Falcon 8X with 6,450 nm. Actual nonstop reach depends on payload, winds, routing, and reserves.",
      },
      {
        question: "How many engines does each aircraft have?",
        answer:
          "The Falcon 8X is listed with three Pratt & Whitney Canada PW307D engines. The Global 6500 is listed with two Rolls-Royce Pearl 15 engines.",
      },
      {
        question: "How do the cabins compare?",
        answer:
          "The Falcon 8X cabin is listed at 6 ft 2 in high, 7 ft 8 in wide, and 42 ft 8 in long. The Global 6500 cabin is listed at 6 ft 2 in high, 7 ft 11 in wide, and 43 ft 3 in long.",
      },
      {
        question: "Can Calder Aviation help me compare these aircraft?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
  {
    slug: "hondajet-elite-ii-vs-cessna-citation-m2-gen2",
    aSlug: "hondajet-elite-ii",
    bSlug: "cessna-citation-m2-gen2",
    titleTag: "HondaJet Elite II vs Cessna Citation M2 Gen2: Buyer's Comparison",
    metaDescription:
      "HondaJet Elite II vs Cessna Citation M2 Gen2: side-by-side published range, speed, cabin, and seating, with mission fit and pre-buy considerations for light and very light jet buyers.",
    summary: "Two compact jets compared on published specifications.",
    intro: [
      "The HondaJet Elite II and Cessna Citation M2 Gen2 are compact jets with similar published range, and both use the Garmin G3000 flight deck. This comparison sets out their manufacturer-published specifications from the Calder aircraft directory.",
      "The HondaJet Elite II is listed in the light jet class and the Citation M2 Gen2 in the very light jet class. Published range bases differ, so compare range figures with care.",
    ],
    aFits: [
      "Buyers who value speed: the HondaJet Elite II is listed with a typical cruise of 400 kt and a maximum cruise of 422 kt.",
      "Buyers who want the over-the-wing engine mount, which Honda designed to reduce cabin noise, and a cabin listed at 17 ft 10 in long.",
      "Operators who value an enclosed lavatory with a belted seat.",
    ],
    bFits: [
      "Buyers considering a first jet: the M2 Gen2 is Textron Aviation's entry-level Citation and is certified for single-pilot operation.",
      "Buyers who may carry more passengers: the M2 Gen2 is listed with up to seven passengers, in a club configuration with a side-facing seat.",
      "Operators who like the Garmin G3000 touchscreen flight deck and the Gen2 restyled interior.",
    ],
    preBuy: [
      "For the HondaJet Elite II, confirm HF120 program status and Honda Aircraft service history, and distinguish Elite II aircraft from earlier Elite and classic HondaJet models.",
      "For the Citation M2 Gen2, distinguish it from the original M2 and the later M2 Gen3, and confirm Williams engine program enrollment.",
      "For both, review single-pilot insurance conditions and training requirements, records of charter or training use, and damage history.",
    ],
    resale: [
      "Engine program status, avionics currency, and complete records support resale for both models.",
      "Document interior and equipment upgrades clearly.",
    ],
    faqs: [
      {
        question: "Which has more range, the HondaJet Elite II or the Citation M2 Gen2?",
        answer:
          "The HondaJet Elite II is listed with a published range of 1,547 nm. The Citation M2 Gen2 is listed with a maximum range of 1,550 nm, a ferry figure with NBAA IFR reserves. Because the bases can differ, compare them with care.",
      },
      {
        question: "Which is faster?",
        answer:
          "The HondaJet Elite II is listed with a maximum cruise of 422 kt. The Citation M2 Gen2 is listed with a maximum cruise speed of 404 ktas.",
      },
      {
        question: "Which seats more passengers?",
        answer:
          "The Citation M2 Gen2 is listed with up to seven passengers. The HondaJet Elite II is listed with five typical and six maximum passengers.",
      },
      {
        question: "Can Calder Aviation help me buy a light or very light jet?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
  {
    slug: "beechcraft-baron-g58-vs-diamond-da62",
    aSlug: "beechcraft-baron-g58",
    bSlug: "diamond-da62",
    titleTag: "Beechcraft Baron G58 vs Diamond DA62: Buyer's Comparison",
    metaDescription:
      "Beechcraft Baron G58 vs Diamond DA62: side-by-side published range, cruise speed, engines, and seating, with mission fit and pre-buy considerations for twin-piston buyers.",
    summary: "Two twin-engine piston aircraft compared on published specifications.",
    intro: [
      "The Beechcraft Baron G58 and Diamond DA62 are twin-engine piston aircraft that owner-pilots often compare. This comparison places their manufacturer-published specifications from the Calder aircraft directory side by side.",
      "The two aircraft use different engines and different published range bases, so compare range and speed figures with care and test your own trips in the range planner.",
    ],
    aFits: [
      "Buyers who value speed: the Baron G58 is listed with a maximum cruise speed of 202 KTAS.",
      "Buyers who want six seats standard, with club seating in the third and fourth positions, and a nose baggage compartment.",
      "Pilots who prefer the Continental IO-550-C engines and the Garmin G1000 NXi flight deck.",
    ],
    bFits: [
      "Buyers who want engines that run on jet fuel: the DA62 is listed with two Austro Engine AE 330 turbocharged jet-fuel engines.",
      "Buyers who may need more seats: the DA62 is listed with up to seven seats.",
      "Operators who prefer an all-carbon composite airframe and single-lever engine control.",
    ],
    preBuy: [
      "For the Baron G58, review time since new or overhaul on both engines, compression results, cylinder work, and corrosion.",
      "For the DA62, review Austro AE 330 engine and gearbox maintenance status and time limits, and check whether the aircraft has the five-seat or seven-seat layout.",
      "For both, confirm multi-engine training, currency, and insurance requirements, and check logbook continuity and damage history.",
    ],
    resale: [
      "Engine time, maintenance status, and complete logbooks strongly influence buyer interest in twin-piston aircraft.",
      "Document avionics upgrades, inspections, and any damage repairs clearly.",
    ],
    faqs: [
      {
        question: "Which is faster, the Baron G58 or the DA62?",
        answer:
          "The Baron G58 is listed with a maximum cruise speed of 202 KTAS. The DA62 is listed with a cruise speed of 180 kt TAS at 85% power and a maximum speed of 192 kt TAS.",
      },
      {
        question: "Which has more range?",
        answer:
          "The Baron G58 is listed with a maximum ferry range of 1,480 nm under VFR conditions. The DA62 is listed with a maximum range of 1,288 nm at FL160 and 50% power, including the auxiliary tank and with no reserves. The bases differ, so compare them with care.",
      },
      {
        question: "What fuel does the DA62 use?",
        answer:
          "The DA62 is listed with two Austro Engine AE 330 turbocharged engines that run on jet fuel.",
      },
      {
        question: "Can Calder Aviation help me buy a piston aircraft?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
  {
    slug: "piper-m350-vs-cirrus-sr22t",
    aSlug: "piper-m350",
    bSlug: "cirrus-sr22t",
    titleTag: "Piper M350 vs Cirrus SR22T: Buyer's Comparison",
    metaDescription:
      "Piper M350 vs Cirrus SR22T: side-by-side published range, cruise speed, engine, pressurization, and seating, with mission fit and pre-buy considerations for piston buyers.",
    summary: "Two turbocharged single-engine piston aircraft compared on published specifications.",
    intro: [
      "The Piper M350 and Cirrus SR22T are turbocharged single-engine piston aircraft popular with owner-pilots. This comparison sets out their manufacturer-published specifications from the Calder aircraft directory.",
      "Both are listed with a maximum cruise speed of 213 kt, so the decision often comes down to pressurization, cabin layout, seating, and safety features.",
    ],
    aFits: [
      "Buyers who want a pressurized cabin, which lets the M350 cruise at higher altitudes without supplemental oxygen. Piper lists a maximum approved altitude of 25,000 ft.",
      "Buyers who want a six-seat club cabin entered through an air-stair door.",
      "Pilots who prefer the Garmin G1000 NXi flight deck.",
    ],
    bFits: [
      "Buyers who value the Cirrus Airframe Parachute System (CAPS), fitted as standard.",
      "Buyers who want the Cirrus Perspective Touch+ by Garmin flight deck and 60/40 FlexSeating.",
      "Pilots who fly missions suited to seating for the pilot and up to four passengers.",
    ],
    preBuy: [
      "For the M350, have the pressurization system, door seals, and pressure vessel inspected carefully, and review engine time, compression results, and cylinder work on the TIO-540-AE2A.",
      "For the SR22T, identify the generation and equipment, including TKS ice protection and air conditioning, and confirm CAPS repack status.",
      "For both, review logbook continuity, corrosion, damage history, and any training or leaseback use.",
    ],
    resale: [
      "Engine time, avionics equipment, and complete logbooks strongly influence buyer interest in piston aircraft.",
      "Document pressurization maintenance, parachute repacks, upgrades, and inspections clearly.",
    ],
    faqs: [
      {
        question: "Is the Piper M350 pressurized?",
        answer:
          "Yes. The M350 is Piper's pressurized, single-engine piston aircraft, with a maximum approved altitude of 25,000 ft.",
      },
      {
        question: "Which is faster, the M350 or the SR22T?",
        answer:
          "Both are listed with a maximum cruise speed of 213 kt.",
      },
      {
        question: "Which has more range?",
        answer:
          "The M350 is listed with a maximum range of 1,343 nm (ISA, no wind). The SR22T is listed with a maximum range of 1,021 nm at 55% power. The bases differ, so compare them with care.",
      },
      {
        question: "Can Calder Aviation help me buy a piston aircraft?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
  {
    slug: "beechcraft-king-air-360-vs-beechcraft-king-air-260",
    aSlug: "beechcraft-king-air-360",
    bSlug: "beechcraft-king-air-260",
    titleTag: "King Air 360 vs King Air 260: Buyer's Comparison",
    metaDescription: "King Air 360 vs King Air 260: compare Textron's published range, cruise speed, seating, cabin length, baggage, engines and takeoff figures.",
    summary: "Two current twin-engine King Air turboprops compared on published specifications.",
    intro: [
      "The Beechcraft King Air 360 and King Air 260 are twin-engine turboprops, and both have cabins that are 57 in high and 54 in wide. The main differences are cabin length, seating and baggage capacity. Both models are certified and in service.",
      "Textron Aviation lists the King Air 360 with a 19 ft 6 in cabin and up to 11 occupants, and the King Air 260 with a 16 ft 8 in cabin and up to 9 occupants. Their published maximum cruise speeds are close: 312 ktas and 310 ktas, respectively."
    ],
    aFits: [
      "Buyers who regularly carry larger groups: Textron lists up to 11 occupants for the King Air 360, compared with up to 9 for the King Air 260.",
      "Missions that need more baggage room. Textron lists 71.3 cu ft (1,150 lb) for the King Air 360 and 55.3 cu ft (550 lb) for the King Air 260.",
      "Operators who want the longer published range: 1,806 nm, compared with 1,720 nm for the King Air 260."
    ],
    bFits: [
      "Buyers whose usual group fits within the King Air 260's limit of 9 occupants and who do not need the longer cabin.",
      "Operations from shorter runways. Textron lists a 2,111 ft takeoff distance for the King Air 260; check performance for the actual airport, weight and weather.",
      "Buyers who want a King Air with Collins Aerospace Pro Line Fusion avionics, digital pressurization and the IS&S ThrustSense autothrottle."
    ],
    preBuy: [
      "For the King Air 360, review Pratt & Whitney Canada PT6A-60A records, propeller records and the maintenance history of both engines.",
      "For the King Air 260, review Pratt & Whitney Canada PT6A-52 records and Hartzell propeller records.",
      "For both, confirm the installed seating and avionics, check whether any engine program can be transferred, and inspect for corrosion, landing gear condition and airworthiness directive compliance."
    ],
    resale: [
      "Describe the aircraft by its exact model and include the current seating layout, because passenger and baggage needs often decide between these two models.",
      "Keep engine, propeller, airframe and avionics records together and note any completed inspections or upcoming maintenance."
    ],
    faqs: [
      {
        question: "What is the main difference between the King Air 360 and the King Air 260?",
        answer: "The King Air 360 has a longer cabin, 19 ft 6 in compared with 16 ft 8 in for the King Air 260, and seats up to 11 occupants compared with up to 9. It uses two Pratt & Whitney Canada PT6A-60A engines rated at 1,050 shp each; the King Air 260 uses two PT6A-52 engines rated at 850 shp each."
      },
      {
        question: "Which has the longer range, the King Air 360 or the King Air 260?",
        answer: "Textron Aviation publishes a maximum range of 1,806 nm for the King Air 360 and 1,720 nm for the King Air 260. Actual range depends on payload, weather, routing and reserves."
      },
      {
        question: "How do the King Air 360 and King Air 260 compare on takeoff distance?",
        answer: "Textron Aviation lists a takeoff field length of 3,300 ft for the King Air 360 and a takeoff distance of 2,111 ft for the King Air 260. Use the aircraft flight manual to calculate performance for a specific flight."
      },
      {
        question: "How do these models compare with the King Air 350i and King Air 250?",
        answer: "The King Air 350i and King Air 250 are pre-owned models in the Calder directory. The 360 and the 350i are each listed with a 19 ft 6 in cabin, and the 260 and the 250 are each listed with a 16 ft 8 in cabin. Their published equipment and other specifications differ, so compare the individual model pages and aircraft records."
      }
    ],
    published: "2026-12-31",
    sources: [
      {
        url: "https://beechcraft.txtav.com/en/king-air-360",
        label: "Textron Aviation King Air 360 product page"
      },
      {
        url: "https://beechcraft.txtav.com/en/king-air-260",
        label: "Textron Aviation King Air 260 product page"
      }
    ],
    extraRows: [
      {
        label: "Published takeoff figure",
        a: "3,300 ft (takeoff field length)",
        b: "2,111 ft (takeoff distance)"
      },
      {
        label: "Maximum takeoff weight",
        a: "15,000 lb",
        b: "12,500 lb"
      }
    ]
  },
  {
    slug: "beechcraft-king-air-350i-vs-beechcraft-king-air-250",
    aSlug: "beechcraft-king-air-350i",
    bSlug: "beechcraft-king-air-250",
    titleTag: "King Air 350i vs King Air 250: Pre-Owned Comparison",
    metaDescription: "King Air 350i vs King Air 250 for pre-owned buyers: compare cabin size, passengers, range, baggage and avionics using Textron's published specifications.",
    summary: "Two pre-owned twin-engine King Air turboprops compared on published specifications.",
    intro: [
      "The Beechcraft King Air 350i and King Air 250 are pre-owned twin-engine turboprops that remain in service. Both have a cabin 57 in high and 54 in wide, but Textron Aviation's published figures give the King Air 350i the longer cabin and more baggage capacity.",
      "The figures here come from Textron Aviation's product pages archived in April 2015 for the King Air 350i and January 2016 for the King Air 250. The King Air 250 data describe the standard model, not the King Air 250 EP. Later publications, modifications and upgrades may change the details of an individual aircraft."
    ],
    aFits: [
      "Buyers who need more cabin length: 19 ft 6 in for the King Air 350i, compared with 16 ft 8 in for the King Air 250.",
      "Groups that carry more baggage. Textron lists 71 cu ft (1,150 lb) for the King Air 350i and 55 cu ft (550 lb) for the King Air 250.",
      "Missions carrying up to 11 passengers, compared with the King Air 250's published maximum of 10."
    ],
    bFits: [
      "Buyers whose group has no more than 10 passengers and whose trips fit within the published 1,726 nm maximum range.",
      "Operations involving shorter runways: Textron lists a 2,111 ft takeoff distance for the standard King Air 250.",
      "Buyers who prefer the Rockwell Collins Pro Line Fusion flight deck that Textron described for the King Air 250 in 2016."
    ],
    preBuy: [
      "For the King Air 350i, confirm whether the aircraft retains its original Rockwell Collins Pro Line 21 flight deck or has been upgraded, and review records for any changes.",
      "For the King Air 250, distinguish the standard aircraft from the King Air 250 EP and confirm which weight limits and flight manual supplements apply.",
      "For both, review engine hot-section and overhaul records, propellers, landing gear, corrosion history, damage history and airworthiness directive compliance."
    ],
    resale: [
      "List cabin and avionics upgrades separately from original equipment, with supporting approval and installation records.",
      "Prepare a clear summary of engine and propeller status for both engines, along with the current passenger seating configuration."
    ],
    faqs: [
      {
        question: "What is the difference between the King Air 350i and the King Air 250?",
        answer: "Textron Aviation's archived product pages list the King Air 350i with a 19 ft 6 in cabin, up to 11 passengers and two PT6A-60A engines. They list the standard King Air 250 with a 16 ft 8 in cabin, up to 10 passengers and two PT6A-52 engines."
      },
      {
        question: "Which has more range, the King Air 350i or the King Air 250?",
        answer: "Textron Aviation's archived pages list a maximum range of 1,792 nm for the King Air 350i and 1,726 nm for the standard King Air 250. Later publications may list different figures, and actual range varies with the flight."
      },
      {
        question: "Do the King Air 350i and King Air 250 have the same avionics?",
        answer: "Not in the original configurations described by Textron Aviation. Its 2015 page describes Rockwell Collins Pro Line 21 for the King Air 350i, and its 2016 page describes Rockwell Collins Pro Line Fusion for the King Air 250. Check the equipment installed in the aircraft you are considering."
      },
      {
        question: "Are the King Air 350i and King Air 250 still in service?",
        answer: "Yes. Calder lists both as in-service, pre-owned aircraft. Buyers also considering the later King Air 360 and King Air 260 can use the separate comparison of those two models."
      }
    ],
    published: "2026-12-31",
    sources: [
      {
        url: "https://web.archive.org/web/20150426164057/http://beechcraft.txtav.com/en/king-air-350i",
        label: "Textron Aviation King Air 350i product page (archived April 2015)"
      },
      {
        url: "https://web.archive.org/web/20160123214453/http://beechcraft.txtav.com/en/king-air-250",
        label: "Textron Aviation King Air 250 product page (archived January 2016)"
      }
    ],
    extraRows: [
      {
        label: "Published takeoff figure",
        a: "3,300 ft (takeoff field length)",
        b: "2,111 ft (takeoff distance)"
      },
      {
        label: "Maximum takeoff weight",
        a: "15,000 lb",
        b: "12,500 lb"
      }
    ]
  },
  {
    slug: "pilatus-pc-24-vs-embraer-phenom-300e",
    aSlug: "pilatus-pc-24",
    bSlug: "embraer-phenom-300e",
    titleTag: "Pilatus PC-24 vs Phenom 300E: Buyer's Comparison",
    metaDescription: "Pilatus PC-24 vs Embraer Phenom 300E: compare manufacturer range, speed, cabin, cargo access, seating and runway figures before buying.",
    summary: "Two light jets compared on range, speed, cabin size and airport access using Pilatus and Embraer specifications.",
    intro: [
      "The Pilatus PC-24 and Embraer Phenom 300E have similar published ranges: Pilatus lists 2,000 nm for the PC-24 with six passengers, and Embraer's 2025 brochure lists 2,010 nm for the Phenom 300E with five occupants. The main differences are speed, cabin size and the airports each aircraft is designed to use.",
      "Embraer lists a high-speed cruise of 464 ktas for the Phenom 300E, while Pilatus lists a maximum cruise speed of 440 KTAS for the PC-24. The PC-24 has a standard aft cargo door and is designed for paved and unpaved surfaces. Both models are in service. The Phenom figures below are for the Phenom 300E, not the newer Phenom 300EV."
    ],
    aFits: [
      "Buyers who need a longer, wider cabin. Pilatus lists the PC-24 cabin at 23 ft long, 5 ft 7 in wide and 5 ft 1 in high, with a continuous flat floor.",
      "Operators carrying bulky equipment or a mix of passengers and cargo: the PC-24 has a standard aft cargo door and flexible interior configurations.",
      "Missions that use unpaved airfields. Pilatus describes the PC-24 landing gear as designed for operations from paved and unpaved surfaces."
    ],
    bFits: [
      "Buyers who prioritize cruise speed: Embraer lists 464 ktas high-speed cruise for the Phenom 300E.",
      "Groups whose usual passenger count fits the Phenom 300E's six standard passenger seats, or its maximum of up to 10 passengers.",
      "Buyers who want Garmin G3000 Prodigy Touch avionics and 84 cu ft of total baggage and stowage."
    ],
    preBuy: [
      "For the PC-24, review the aircraft's operating history, including any unpaved-airfield use, and inspect the landing gear, tires, cargo door and baggage compartment.",
      "For the Phenom, confirm from the records that the aircraft is a Phenom 300E rather than another Phenom 300 variant, and confirm the installed Garmin equipment and software.",
      "For both, review engine and airframe maintenance records, maintenance program transfer terms, damage history, corrosion and airworthiness directive compliance."
    ],
    resale: [
      "State the exact aircraft model and year, and describe the installed seating layout so buyers can compare it with the manufacturer's standard figures.",
      "Keep airframe, engine and avionics records together, and list completed inspections and upgrades with supporting documents."
    ],
    faqs: [
      {
        question: "Which has more range, the Pilatus PC-24 or the Embraer Phenom 300E?",
        answer: "Their published ranges are nearly the same, under different passenger loads. Pilatus lists 2,000 nm for the PC-24 with six passengers, and Embraer's 2025 brochure lists 2,010 nm for the Phenom 300E with five occupants. Actual range depends on payload, weather, routing and reserves."
      },
      {
        question: "Which is faster, the PC-24 or the Phenom 300E?",
        answer: "Embraer lists a high-speed cruise of 464 ktas for the Phenom 300E. Pilatus lists a maximum cruise speed of 440 KTAS for the PC-24 at flight level 280."
      },
      {
        question: "Can the Pilatus PC-24 operate from unpaved runways?",
        answer: "Pilatus states that the PC-24 has dual-wheel main landing gear with low-pressure tires designed for operations from paved and unpaved surfaces. Operators still need to check the aircraft flight manual and the conditions of the specific runway."
      },
      {
        question: "How much baggage do the PC-24 and Phenom 300E carry?",
        answer: "Pilatus lists the PC-24 baggage compartment at 90 cu ft with the aft partition in the forward position and 51 cu ft with it in the aft position. Embraer lists 84 cu ft of total baggage and stowage for the Phenom 300E."
      }
    ],
    published: "2027-01-01",
    sources: [
      {
        url: "https://www.pilatus-aircraft.com/assets/files/PC-24-Just-The-Facts_2026-05-22-083119_osoc.pdf",
        label: "Pilatus PC-24 Just The Facts (2026)"
      },
      {
        url: "https://www.embraer.com/media/prehi32t/114-2025-brochure-phenom-300e-18-fb-eletronic.pdf",
        label: "Embraer Phenom 300E brochure (2025)"
      }
    ],
    verifiedRows: [
      {
        label: "Published range",
        a: "2,000 nm (6 passengers)",
        b: "2,010 nm (5 occupants)"
      },
      {
        label: "Cruise speed",
        a: "440 KTAS maximum cruise",
        b: "464 ktas high-speed cruise"
      },
      {
        label: "Maximum operating altitude",
        a: "45,000 ft",
        b: "45,000 ft"
      },
      {
        label: "Seating",
        a: "Up to 11 passengers and 1 pilot",
        b: "6 standard passengers; up to 10 passengers"
      },
      {
        label: "Baggage",
        a: "90 cu ft, or 51 cu ft depending on aft partition position",
        b: "84 cu ft total baggage and stowage"
      },
      {
        label: "Published takeoff figure",
        a: "3,090 ft balanced field length (MTOW, sea level, ISA, dry paved runway)",
        b: "3,209 ft takeoff distance (MTOW, sea level, ISA)"
      },
      {
        label: "Engines",
        a: "Two Williams International FJ44-4A",
        b: "Pratt & Whitney Canada PW535E1"
      },
      {
        label: "Avionics",
        a: "Pilatus Advanced Cockpit Environment",
        b: "Garmin G3000 Prodigy Touch"
      }
    ]
  },
  {
    slug: "bombardier-challenger-650-vs-dassault-falcon-2000lxs",
    aSlug: "bombardier-challenger-650",
    bSlug: "dassault-falcon-2000lxs",
    titleTag: "Challenger 650 vs Falcon 2000LXS: Buyer's Comparison",
    metaDescription: "Bombardier Challenger 650 vs Dassault Falcon 2000LXS: compare range, passengers, cabin dimensions, baggage and runway figures from both manufacturers.",
    summary: "Two large-cabin business jets with the same published 4,000 nm range, compared using Bombardier and Dassault specifications.",
    intro: [
      "Bombardier and Dassault both publish a range of 4,000 nm for the Challenger 650 and the Falcon 2000LXS, respectively, but under different passenger loads: six passengers for the Challenger 650 and eight for the Falcon 2000LXS.",
      "The Challenger 650 is wider and seats more passengers: Bombardier lists a cabin width of 7 ft 11 in and up to 12 passengers. Dassault lists the Falcon 2000LXS at 7 ft 8 in wide and 6 ft 2 in high, with up to 8–10 passengers, and publishes a shorter takeoff distance. Both models are in service."
    ],
    aFits: [
      "Buyers who carry larger groups: Bombardier lists available seating for up to 12 passengers on the Challenger 650.",
      "Passengers who value cabin width. The Challenger 650 cabin is 7 ft 11 in wide, three inches wider than the Falcon 2000LXS.",
      "Buyers looking for the Bombardier Vision flight deck listed in Bombardier's current Challenger 650 fact sheet; confirm the installed avionics on the specific aircraft."
    ],
    bFits: [
      "Operators using airports with shorter runways. Dassault lists a takeoff distance of 4,675 ft at sea level, ISA and maximum takeoff weight, compared with 5,640 ft listed by Bombardier for the Challenger 650.",
      "Buyers who want more cabin headroom and length: the Falcon 2000LXS cabin is 6 ft 2 in high and 26.18 ft long.",
      "Missions where published maximum altitude matters. Dassault lists 47,000 ft for the Falcon 2000LXS, compared with 41,000 ft for the Challenger 650."
    ],
    preBuy: [
      "For the Challenger 650, confirm which flight deck, connectivity and seating layout are installed, and review GE CF34-3B engine records.",
      "For the Falcon 2000LXS, confirm the exact Falcon 2000 variant from the records, check whether options such as FalconEye are installed, and review Pratt & Whitney Canada PW308C engine records.",
      "For both, check maintenance program transfer terms, upcoming inspections, cabin condition, corrosion, damage history and airworthiness directive compliance."
    ],
    resale: [
      "Document the current interior layout, flight deck and connectivity equipment, separating original equipment from later upgrades.",
      "Provide complete airframe and engine logs and a summary of maintenance program status before presenting the aircraft to buyers."
    ],
    faqs: [
      {
        question: "Do the Challenger 650 and Falcon 2000LXS have the same range?",
        answer: "Both manufacturers publish 4,000 nm. Bombardier's figure assumes six passengers and two crew with NBAA IFR reserves, while Dassault's figure is for eight passengers with NBAA IFR reserves. Actual range depends on payload, weather, routing and reserves."
      },
      {
        question: "Which carries more passengers, the Challenger 650 or the Falcon 2000LXS?",
        answer: "Bombardier lists the Challenger 650 with up to 12 passengers. Dassault lists the Falcon 2000LXS with up to 8–10 passengers. The seating in an individual aircraft depends on its completion."
      },
      {
        question: "How do the Challenger 650 and Falcon 2000LXS cabins compare?",
        answer: "The Challenger 650 cabin is 6 ft 0 in high, 7 ft 11 in wide and 25 ft 7 in long. The Falcon 2000LXS cabin is 6 ft 2 in high, 7 ft 8 in wide and 26.18 ft long. Bombardier lists 115 cu ft of baggage space, and Dassault lists a baggage volume of 130.6 cu ft."
      },
      {
        question: "Which needs less runway for takeoff?",
        answer: "Dassault publishes a takeoff distance of 4,675 ft for the Falcon 2000LXS, and Bombardier publishes 5,640 ft for the Challenger 650, both at sea level, ISA and maximum takeoff weight. Calculate performance for the actual airport, weight and weather using the aircraft flight manual."
      }
    ],
    published: "2027-01-01",
    sources: [
      {
        url: "https://bombardier.com/sites/default/files/2026-08/Bombardier-Challenger-650-Factsheet-EN.pdf",
        label: "Bombardier Challenger 650 fact sheet"
      },
      {
        url: "https://bombardier.com/en/aircraft/challenger-650",
        label: "Bombardier Challenger 650 product page"
      },
      {
        url: "https://www.dassaultfalcon.com/businessjets/falcon-2000lxs/",
        label: "Dassault Falcon 2000LXS product page"
      }
    ],
    verifiedRows: [
      {
        label: "Published range",
        a: "4,000 nm (6 passengers, 2 crew)",
        b: "4,000 nm (8 passengers)"
      },
      {
        label: "Maximum operating Mach",
        a: "Mach 0.85",
        b: "Mach 0.86"
      },
      {
        label: "Maximum operating altitude",
        a: "41,000 ft",
        b: "47,000 ft"
      },
      {
        label: "Seating",
        a: "Up to 12 passengers",
        b: "Up to 8–10 passengers"
      },
      {
        label: "Cabin dimensions",
        a: "6 ft 0 in high, 7 ft 11 in wide, 25 ft 7 in long",
        b: "6 ft 2 in high, 7 ft 8 in wide, 26.18 ft long"
      },
      {
        label: "Baggage",
        a: "115 cu ft",
        b: "130.6 cu ft"
      },
      {
        label: "Published takeoff figure",
        a: "5,640 ft (sea level, ISA, MTOW)",
        b: "4,675 ft (sea level, ISA, MTOW)"
      },
      {
        label: "Engines",
        a: "GE CF34-3B",
        b: "Two Pratt & Whitney Canada PW308C"
      },
      {
        label: "Avionics",
        a: "Bombardier Vision flight deck (current Bombardier fact sheet)",
        b: "Dassault EASy flight deck"
      }
    ]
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
