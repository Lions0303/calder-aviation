import { aircraftModels, CATEGORIES } from "@/data/aircraft";
import { getAirport } from "@/data/airports";
import { greatCircleNm } from "@/lib/geo";
import type { AircraftCategory, AircraftModel, Airport } from "@/lib/types";

export type RouteFaq = { question: string; answer: string };

export type RouteMissionGroup =
  | "Transatlantic and Europe"
  | "Domestic transcontinental and regional"
  | "Mountain and short-haul"
  | "Ultra-long-range and long-haul international";

export type RoutePage = {
  slug: string;
  originCity: string;
  destinationCity: string;
  originCode: string;
  destinationCode: string;
  group: RouteMissionGroup;
  titleTag: string;
  metaDescription: string;
  summary: string;
  intro: string[];
  winds: string[];
  airports: { heading: string; paragraphs: string[] }[];
  fuelStopNote: string;
  ownership: string;
  relatedRoutes: string[];
  faqs: RouteFaq[];
};

export const ROUTE_GROUPS: RouteMissionGroup[] = [
  "Transatlantic and Europe",
  "Domestic transcontinental and regional",
  "Mountain and short-haul",
  "Ultra-long-range and long-haul international",
];

export const routes: RoutePage[] = [
  {
    slug: "new-york-to-london-private-jet",
    originCity: "New York",
    destinationCity: "London",
    originCode: "TEB",
    destinationCode: "FAB",
    group: "Transatlantic and Europe",
    titleTag: "New York to London by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "New York to London private jet mission guide: great-circle distance from Teterboro (KTEB) to Farnborough (EGLF), nonstop-capable aircraft, winds, and airport notes.",
    summary: "Transatlantic benchmark between Teterboro and Farnborough.",
    intro: [
      "New York to London is one of the core transatlantic city pairs for private aviation. This guide measures the mission between Teterboro (KTEB), the main business-aviation airport serving New York, and Farnborough (EGLF), a dedicated business-aviation airport southwest of London, and shows which aircraft in the Calder directory have a published range that covers the sector.",
      "Whether the mission is for an owner evaluating a large-cabin or ultra-long-range aircraft, or for a buyer comparing what a given class can actually do, the starting point is the same: published range against great-circle distance, with a realistic allowance for winds, routing, and reserves.",
    ],
    winds: [
      "Eastbound flights from North America to Europe usually benefit from the prevailing westerly winds aloft, while westbound flights often face headwinds. A westbound London to New York sector can therefore need more fuel and more range margin than the eastbound sector, even though the great-circle distance is the same.",
      "North Atlantic traffic follows organized track structures that change with the wind patterns, so the flown route is rarely the exact great-circle line. Allow margin for track routing, step climbs, and alternate planning.",
    ],
    airports: [
      {
        heading: "Departure: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro is a dedicated general and business aviation airport in northern New Jersey, close to Manhattan. Westchester County (KHPN) and Republic (KFRG) are other New York area airports in the Calder range planner.",
          "Operators plan around airport operating rules and noise procedures, and some larger aircraft may be better suited to other New York area airports depending on weight and runway requirements.",
        ],
      },
      {
        heading: "Arrival: Farnborough (EGLF)",
        paragraphs: [
          "Farnborough is a business-aviation airport southwest of London. London Luton (EGGW) is another London area option in the Calder range planner.",
          "International arrivals require customs and immigration clearance, and some business-aviation airports operate with slot or handling arrangements that should be confirmed with the handler before departure.",
        ],
      },
      {
        heading: "Oceanic operations",
        paragraphs: [
          "North Atlantic crossings involve oceanic procedures, specific communication and navigation equipment requirements, and planning for diversion airports. Crews and operators confirm that the aircraft's equipment and approvals match the planned route.",
        ],
      },
    ],
    fuelStopNote:
      "If the aircraft's usable range, after winds and reserves, does not cover the sector, common planning stops for North Atlantic crossings include airports in eastern Canada, Greenland, or Iceland. The choice depends on weather, services, and customs arrangements.",
    ownership:
      "Buyers who fly New York to London regularly should test both directions in the range planner and compare ownership models with the ownership breakeven tool. Occasional travelers may compare charter, jet cards, fractional programs, and whole ownership before committing.",
    relatedRoutes: [
      "new-york-to-paris-private-jet",
      "new-york-to-geneva-private-jet",
      "london-to-dubai-private-jet",
    ],
    faqs: [
      {
        question: "How far is New York to London by private jet?",
        answer:
          "The great-circle distance from Teterboro (KTEB) to Farnborough (EGLF) is about {distance} nm ({km} km). The flown distance is usually longer because of oceanic tracks, air traffic routing, and weather.",
      },
      {
        question: "Which private jets can fly New York to London nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector, mainly large-cabin, ultra-long-range, and some super-midsize models. Because published range depends on payload, winds, and reserves, check the margin for each model and test the westbound direction separately.",
      },
      {
        question: "Why does the westbound flight matter when buying an aircraft?",
        answer:
          "Westbound North Atlantic flights often face headwinds, so an aircraft that flies eastbound nonstop comfortably may need more fuel margin, or a stop, westbound. Buyers should size the aircraft for the harder direction with typical passenger and baggage loads.",
      },
      {
        question: "Can Calder Aviation help me choose an aircraft for transatlantic trips?",
        answer:
          "Yes. The advisory desk can review your typical city pairs, passenger loads, and usage, then help compare suitable aircraft and ownership options. Contact the desk at advisory@calderaviation.com or through the contact page.",
      },
    ],
  },
  {
    slug: "new-york-to-paris-private-jet",
    originCity: "New York",
    destinationCity: "Paris",
    originCode: "TEB",
    destinationCode: "LBG",
    group: "Transatlantic and Europe",
    titleTag: "New York to Paris by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "New York to Paris private jet mission guide: great-circle distance from Teterboro (KTEB) to Paris-Le Bourget (LFPB), nonstop-capable aircraft, winds, and airport notes.",
    summary: "Transatlantic sector from Teterboro to Paris-Le Bourget.",
    intro: [
      "New York to Paris is a slightly longer transatlantic sector than New York to London. This guide uses Teterboro (KTEB) and Paris-Le Bourget (LFPB), the main business-aviation airport north of Paris, and lists the aircraft in the Calder directory whose published range covers the sector.",
      "For buyers, the extra distance compared with London is a useful test: an aircraft that covers New York to London with a thin margin may need a closer look for Paris, especially westbound.",
    ],
    winds: [
      "As with other North Atlantic crossings, eastbound flights usually benefit from prevailing westerly winds, while westbound flights often face headwinds. Seasonal changes in the jet stream can make the difference between a comfortable nonstop and a tight one.",
      "Organized oceanic tracks mean the flown route can differ from the great-circle line, so plan with margin rather than relying on the brochure range alone.",
    ],
    airports: [
      {
        heading: "Departure: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro serves business aviation for the New York area. Westchester County (KHPN) and Republic (KFRG) are alternatives in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Paris-Le Bourget (LFPB)",
        paragraphs: [
          "Paris-Le Bourget is dedicated to business and general aviation and sits north of central Paris. International arrivals clear customs and immigration on arrival, and handling and slot arrangements should be confirmed with the handler in advance.",
        ],
      },
      {
        heading: "Oceanic operations",
        paragraphs: [
          "The crossing involves oceanic procedures and equipment requirements, plus diversion planning. Confirm that the aircraft and crew are equipped and approved for the planned route.",
        ],
      },
    ],
    fuelStopNote:
      "If usable range after winds and reserves falls short, North Atlantic planning stops commonly include airports in eastern Canada, Greenland, or Iceland, chosen for weather, services, and customs.",
    ownership:
      "If Paris is one of several European destinations in your plans, compare the aircraft's reach to each of them. The ownership breakeven tool helps compare charter, fractional, and whole ownership for your expected annual hours.",
    relatedRoutes: [
      "new-york-to-london-private-jet",
      "new-york-to-geneva-private-jet",
      "london-to-dubai-private-jet",
    ],
    faqs: [
      {
        question: "How far is New York to Paris by private jet?",
        answer:
          "The great-circle distance from Teterboro (KTEB) to Paris-Le Bourget (LFPB) is about {distance} nm ({km} km). Actual flown distance depends on oceanic tracks, routing, and weather.",
      },
      {
        question: "Which aircraft can fly New York to Paris nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector. Review each model's range margin, and remember that westbound headwinds and full passenger loads reduce usable range.",
      },
      {
        question: "Is New York to Paris longer than New York to London?",
        answer:
          "Yes. Teterboro to Paris-Le Bourget is a longer great-circle sector than Teterboro to Farnborough, so an aircraft with a thin margin to London deserves a separate check for Paris.",
      },
      {
        question: "How do I compare aircraft for this route?",
        answer:
          "Open the range planner with Teterboro and Paris-Le Bourget selected, compare the models that cover the sector, then review each model's page and the comparison pages. The advisory desk can help at advisory@calderaviation.com.",
      },
    ],
  },
  {
    slug: "new-york-to-geneva-private-jet",
    originCity: "New York",
    destinationCity: "Geneva",
    originCode: "TEB",
    destinationCode: "GVA",
    group: "Transatlantic and Europe",
    titleTag: "New York to Geneva by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "New York to Geneva private jet mission guide: great-circle distance from Teterboro (KTEB) to Geneva (LSGG), nonstop-capable aircraft, winds, and airport notes.",
    summary: "Longer transatlantic sector from Teterboro into Geneva.",
    intro: [
      "Geneva sits farther east than London or Paris, so New York to Geneva is a longer transatlantic sector. This guide measures Teterboro (KTEB) to Geneva Airport (LSGG) and shows which aircraft in the Calder directory have the published range to cover it.",
      "For buyers who travel between the US East Coast and Switzerland, Geneva is a good stress test for large-cabin and ultra-long-range aircraft, particularly on the westbound return.",
    ],
    winds: [
      "Eastbound crossings usually benefit from prevailing westerlies, while westbound flights often face headwinds. The longer sector into central Europe leaves less margin for headwinds than New York to London.",
      "Oceanic track routing, European airway routing, and weather deviations all add distance beyond the great-circle figure.",
    ],
    airports: [
      {
        heading: "Departure: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro is the main business-aviation airport for New York. Westchester County (KHPN) and Republic (KFRG) are other options in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Geneva (LSGG)",
        paragraphs: [
          "Geneva Airport handles business aviation alongside airline traffic, with dedicated business-aviation handling. Switzerland is in the Schengen Area, so customs and immigration procedures apply to arrivals from the United States.",
          "During major events and peak ski-season periods, parking and slot availability can be limited, so handling should be arranged early.",
        ],
      },
      {
        heading: "Oceanic operations",
        paragraphs: [
          "North Atlantic crossings require oceanic procedures, suitable communication and navigation equipment, and diversion planning.",
        ],
      },
    ],
    fuelStopNote:
      "If usable range after winds and reserves is not enough, planning stops for North Atlantic crossings commonly include airports in eastern Canada, Greenland, Iceland, or western Europe.",
    ownership:
      "Buyers who combine Geneva with other European or Middle Eastern destinations should test each sector. The ownership breakeven tool helps compare charter, fractional, and whole ownership.",
    relatedRoutes: [
      "new-york-to-london-private-jet",
      "new-york-to-paris-private-jet",
      "london-to-dubai-private-jet",
    ],
    faqs: [
      {
        question: "How far is New York to Geneva by private jet?",
        answer:
          "The great-circle distance from Teterboro (KTEB) to Geneva (LSGG) is about {distance} nm ({km} km). Flown distance is usually longer because of tracks, routing, and weather.",
      },
      {
        question: "Which private jets can fly New York to Geneva nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector. Check each model's margin and consider westbound headwinds before treating a nonstop as reliable.",
      },
      {
        question: "Does Geneva have business-aviation handling?",
        answer:
          "Yes. Geneva Airport has dedicated business-aviation handling alongside airline operations. Confirm handling, parking, and any slot arrangements in advance, especially during major events.",
      },
      {
        question: "Can Calder Aviation help with a transatlantic aircraft search?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com with your typical routes, passenger loads, and timeline for a confidential review.",
      },
    ],
  },
  {
    slug: "new-york-to-los-angeles-private-jet",
    originCity: "New York",
    destinationCity: "Los Angeles",
    originCode: "TEB",
    destinationCode: "VNY",
    group: "Domestic transcontinental and regional",
    titleTag: "New York to Los Angeles by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "New York to Los Angeles private jet mission guide: great-circle distance from Teterboro (KTEB) to Van Nuys (KVNY), nonstop-capable aircraft, headwinds, and airport notes.",
    summary: "Eastbound US transcontinental sector from Teterboro to Van Nuys.",
    intro: [
      "New York to Los Angeles is the classic US transcontinental mission. This guide measures Teterboro (KTEB) to Van Nuys (KVNY), the main business-aviation airport in the San Fernando Valley, and lists the aircraft in the Calder directory whose published range covers the sector.",
      "Because the flight runs westbound, it is the harder direction of the transcontinental pair. Buyers often use it to decide whether a midsize jet is enough or whether a super-midsize or larger aircraft is needed.",
    ],
    winds: [
      "Westbound flights across the United States often face headwinds from the prevailing westerlies, especially in winter when the jet stream is stronger. Eastbound flights usually benefit from tailwinds.",
      "An aircraft whose published range covers the eastbound sector with little margin may need a fuel stop westbound in strong headwinds. Size the aircraft for the westbound direction with typical loads.",
    ],
    airports: [
      {
        heading: "Departure: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro serves business aviation for New York. Westchester County (KHPN) and Republic (KFRG) are alternatives in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Van Nuys (KVNY)",
        paragraphs: [
          "Van Nuys is a busy general and business aviation airport in Los Angeles. John Wayne (KSNA) in Orange County is another Southern California option in the Calder range planner.",
          "Southern California airspace is busy, so arrival routing can add time compared with the great-circle distance.",
        ],
      },
    ],
    fuelStopNote:
      "If the aircraft cannot complete the westbound sector nonstop with reserves, a fuel stop at a central US airport is a common planning option, chosen for weather, fuel, and handling.",
    ownership:
      "Regular transcontinental travelers can compare charter, jet cards, fractional programs, and whole ownership with the ownership breakeven tool, using their expected annual hours.",
    relatedRoutes: [
      "los-angeles-to-new-york-private-jet",
      "miami-to-new-york-private-jet",
      "chicago-to-aspen-private-jet",
    ],
    faqs: [
      {
        question: "How far is New York to Los Angeles by private jet?",
        answer:
          "The great-circle distance from Teterboro (KTEB) to Van Nuys (KVNY) is about {distance} nm ({km} km). Flown distance depends on routing, weather, and arrival flows.",
      },
      {
        question: "Which private jets can fly New York to Los Angeles nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector. Westbound headwinds can reduce usable range, so check each model's margin.",
      },
      {
        question: "Is the westbound transcontinental flight harder than the eastbound?",
        answer:
          "Often, yes. Prevailing westerly winds usually help eastbound flights and slow westbound flights, so westbound sectors can take longer and use more fuel.",
      },
      {
        question: "Can Calder Aviation help me choose between a midsize and super-midsize jet?",
        answer:
          "Yes. The advisory desk can compare suitable models against your routes and loads. Start with the comparison pages, then contact advisory@calderaviation.com.",
      },
    ],
  },
  {
    slug: "los-angeles-to-new-york-private-jet",
    originCity: "Los Angeles",
    destinationCity: "New York",
    originCode: "VNY",
    destinationCode: "TEB",
    group: "Domestic transcontinental and regional",
    titleTag: "Los Angeles to New York by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "Los Angeles to New York private jet mission guide: great-circle distance from Van Nuys (KVNY) to Teterboro (KTEB), nonstop-capable aircraft, tailwinds, and airport notes.",
    summary: "Eastbound US transcontinental sector from Van Nuys to Teterboro.",
    intro: [
      "Los Angeles to New York is the eastbound half of the US transcontinental pair. This guide measures Van Nuys (KVNY) to Teterboro (KTEB) and lists the aircraft in the Calder directory whose published range covers the sector.",
      "The distance is the same as the westbound sector, but winds usually work in the eastbound flight's favor. Owners still need to plan the return trip, which is why both directions are covered separately.",
    ],
    winds: [
      "Eastbound flights across the United States usually benefit from prevailing westerly winds, so they often take less time and fuel than the westbound sector.",
      "Even with tailwinds, routing around weather, altitude restrictions, and busy arrival airspace in the New York area can add time and fuel use.",
    ],
    airports: [
      {
        heading: "Departure: Van Nuys (KVNY)",
        paragraphs: [
          "Van Nuys is a busy general and business aviation airport in Los Angeles. John Wayne (KSNA) in Orange County is another Southern California option in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro is the main business-aviation airport for New York. Westchester County (KHPN) and Republic (KFRG) are alternatives in the Calder range planner.",
          "New York area airspace is among the busiest in the country, and arrival routing or holding can add time.",
        ],
      },
    ],
    fuelStopNote:
      "Most aircraft that cover this sector on published range can fly it nonstop eastbound, but the westbound return should be checked separately, especially in winter headwinds.",
    ownership:
      "Travelers who fly the transcontinental pair regularly can compare charter, jet cards, fractional programs, and whole ownership with the ownership breakeven tool.",
    relatedRoutes: [
      "new-york-to-los-angeles-private-jet",
      "miami-to-new-york-private-jet",
      "los-angeles-to-tokyo-private-jet",
    ],
    faqs: [
      {
        question: "How far is Los Angeles to New York by private jet?",
        answer:
          "The great-circle distance from Van Nuys (KVNY) to Teterboro (KTEB) is about {distance} nm ({km} km), the same as the westbound sector. Flown distance depends on routing and weather.",
      },
      {
        question: "Which private jets can fly Los Angeles to New York nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector. Tailwinds often help eastbound, but check the westbound return separately.",
      },
      {
        question: "Should I plan the aircraft around the eastbound or westbound flight?",
        answer:
          "Plan around the harder direction. Westbound flights often face headwinds, so an aircraft sized for the eastbound sector alone may need a fuel stop on the return.",
      },
      {
        question: "How can I test this route for a specific aircraft?",
        answer:
          "Use the Calder range planner with Van Nuys and Teterboro selected to see each model's margin, then contact the advisory desk at advisory@calderaviation.com for a current review.",
      },
    ],
  },
  {
    slug: "miami-to-new-york-private-jet",
    originCity: "Miami",
    destinationCity: "New York",
    originCode: "OPF",
    destinationCode: "TEB",
    group: "Domestic transcontinental and regional",
    titleTag: "Miami to New York by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "Miami to New York private jet mission guide: great-circle distance from Miami-Opa Locka Executive (KOPF) to Teterboro (KTEB), nonstop-capable aircraft, and airport notes.",
    summary: "East Coast regional sector that many light jets and turboprops can fly nonstop.",
    intro: [
      "Miami to New York is one of the busiest East Coast business-aviation city pairs and a useful benchmark for light jets, turboprops, and midsize aircraft. This guide measures Miami-Opa Locka Executive (KOPF) to Teterboro (KTEB) and lists the aircraft in the Calder directory whose published range covers the sector.",
      "Because the sector is well within the range of many smaller aircraft, the buying decision often turns on cabin comfort, passenger count, baggage, and operating costs rather than range alone.",
    ],
    winds: [
      "The route runs roughly north-south along the East Coast, so the strong west-to-east jet stream has less direct effect than on transcontinental flights. Seasonal weather, including winter storms in the Northeast and tropical weather in the Southeast, can still change routing and fuel needs.",
      "Busy Northeast arrival airspace can add time through routing or holding.",
    ],
    airports: [
      {
        heading: "Departure: Miami-Opa Locka Executive (KOPF)",
        paragraphs: [
          "Opa Locka Executive is a business and general aviation airport in Miami-Dade County. Fort Lauderdale Executive (KFXE) and Palm Beach International (KPBI) are other South Florida options in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro is the main business-aviation airport for New York. Westchester County (KHPN) and Republic (KFRG) are alternatives in the Calder range planner.",
        ],
      },
    ],
    fuelStopNote:
      "Aircraft with shorter published range, such as some piston aircraft and very light jets, may need a fuel stop depending on payload, winds, and reserves. East Coast airports along the route offer many planning options.",
    ownership:
      "For frequent East Coast trips, compare charter, jet cards, fractional programs, and whole ownership with the ownership breakeven tool.",
    relatedRoutes: [
      "new-york-to-los-angeles-private-jet",
      "los-angeles-to-new-york-private-jet",
      "new-york-to-london-private-jet",
    ],
    faqs: [
      {
        question: "How far is Miami to New York by private jet?",
        answer:
          "The great-circle distance from Miami-Opa Locka Executive (KOPF) to Teterboro (KTEB) is about {distance} nm ({km} km). Flown distance depends on routing and weather.",
      },
      {
        question: "Which aircraft can fly Miami to New York nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector, including many light jets, turboprops, and larger aircraft. Check the range basis for piston aircraft, which may differ from NBAA IFR ranges.",
      },
      {
        question: "Is a light jet enough for Miami to New York?",
        answer:
          "Many light jets have the published range for this sector. The choice depends on passenger count, baggage, cabin comfort, and how often the aircraft will also fly longer trips.",
      },
      {
        question: "Can Calder Aviation help me buy an aircraft for East Coast travel?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com with your typical routes and passenger loads for a confidential review.",
      },
    ],
  },
  {
    slug: "new-york-to-aspen-private-jet",
    originCity: "New York",
    destinationCity: "Aspen",
    originCode: "TEB",
    destinationCode: "ASE",
    group: "Mountain and short-haul",
    titleTag: "New York to Aspen by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "New York to Aspen private jet mission guide: great-circle distance from Teterboro (KTEB) to Aspen/Pitkin County (KASE), nonstop-capable aircraft, and mountain airport notes.",
    summary: "Westbound mountain mission from Teterboro to Aspen.",
    intro: [
      "New York to Aspen combines a long westbound sector with arrival at a high-elevation mountain airport. This guide measures Teterboro (KTEB) to Aspen/Pitkin County (KASE) and lists the aircraft in the Calder directory whose published range covers the sector.",
      "For Aspen, range is only part of the question. Aircraft performance at high elevation, runway limitations, weather, and crew qualifications all affect which aircraft can operate there.",
    ],
    winds: [
      "The westbound flight often faces headwinds from the prevailing westerlies, which are stronger in winter, the peak ski season. Allow margin beyond the published range.",
      "Mountain weather can change quickly, and alternates may be needed, which adds to fuel planning.",
    ],
    airports: [
      {
        heading: "Departure: Teterboro (KTEB)",
        paragraphs: [
          "Teterboro is the main business-aviation airport for New York. Westchester County (KHPN) and Republic (KFRG) are alternatives in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Aspen/Pitkin County (KASE)",
        paragraphs: [
          "Aspen/Pitkin County sits at high elevation in a mountain valley, with terrain on both sides. Approaches follow special procedures, and aircraft performance, weight, and runway length can limit operations, especially in warm weather.",
          "Some operators and insurers require specific crew training or experience for mountain airports. Confirm current airport procedures, aircraft limitations, and crew requirements before planning an Aspen trip.",
          "Nearby alternatives sometimes used when Aspen is unavailable include airports in the Denver area, such as Centennial (KAPA) in the Calder range planner, followed by ground transport.",
        ],
      },
    ],
    fuelStopNote:
      "Aircraft whose usable range does not cover the sector with reserves may stop at a central US airport. If Aspen weather or performance limits prevent landing, plan an alternate and ground transport.",
    ownership:
      "Owners who fly to mountain destinations should confirm that the aircraft and crew can operate there, and compare charter, fractional, and whole ownership with the ownership breakeven tool.",
    relatedRoutes: [
      "chicago-to-aspen-private-jet",
      "new-york-to-los-angeles-private-jet",
      "miami-to-new-york-private-jet",
    ],
    faqs: [
      {
        question: "How far is New York to Aspen by private jet?",
        answer:
          "The great-circle distance from Teterboro (KTEB) to Aspen/Pitkin County (KASE) is about {distance} nm ({km} km). Flown distance depends on routing and weather.",
      },
      {
        question: "Which aircraft can fly New York to Aspen nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector. Whether a given aircraft can land at Aspen also depends on its performance at high elevation, runway limits, weather, and crew qualifications.",
      },
      {
        question: "Why is Aspen a demanding airport?",
        answer:
          "Aspen/Pitkin County is a high-elevation mountain airport surrounded by terrain, with special approach procedures. Weather, density altitude, and runway limitations can restrict operations.",
      },
      {
        question: "Can Calder Aviation help me choose an aircraft for mountain destinations?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com to review aircraft suitability for your routes, including mountain airports.",
      },
    ],
  },
  {
    slug: "chicago-to-aspen-private-jet",
    originCity: "Chicago",
    destinationCity: "Aspen",
    originCode: "PWK",
    destinationCode: "ASE",
    group: "Mountain and short-haul",
    titleTag: "Chicago to Aspen by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "Chicago to Aspen private jet mission guide: great-circle distance from Chicago Executive (KPWK) to Aspen/Pitkin County (KASE), nonstop-capable aircraft, and mountain airport notes.",
    summary: "Shorter mountain sector within reach of many turboprops, light jets, and some pistons.",
    intro: [
      "Chicago to Aspen is a shorter mountain mission that many turboprops, light jets, and some piston aircraft can cover on published range. This guide measures Chicago Executive (KPWK) to Aspen/Pitkin County (KASE) and lists the aircraft in the Calder directory whose published range covers the sector.",
      "As with any Aspen trip, the aircraft also has to suit the airport itself: high elevation, terrain, special procedures, and weather.",
    ],
    winds: [
      "The route runs mostly westbound, so headwinds from the prevailing westerlies are common, particularly in winter. Aircraft with a thin range margin should plan for this.",
      "Mountain weather and the need for alternates can add to fuel requirements.",
    ],
    airports: [
      {
        heading: "Departure: Chicago Executive (KPWK)",
        paragraphs: [
          "Chicago Executive is a general and business aviation airport north of Chicago. Chicago Midway (KMDW) is another Chicago option in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Aspen/Pitkin County (KASE)",
        paragraphs: [
          "Aspen/Pitkin County is a high-elevation mountain airport with terrain nearby and special approach procedures. Performance at high elevation, runway limits, and weather can restrict operations.",
          "Some operators and insurers require specific crew training or experience for mountain airports. Confirm current procedures and requirements before planning.",
          "Centennial (KAPA) in the Denver area is an alternative in the Calder range planner when Aspen is unavailable.",
        ],
      },
    ],
    fuelStopNote:
      "Most turboprops and jets in the directory cover this sector on published range. Aircraft with shorter range may need a fuel stop, and any aircraft may need an alternate if Aspen weather or performance limits prevent landing.",
    ownership:
      "Owner-pilots considering a turboprop or piston aircraft for mountain trips should review training, insurance, and aircraft performance requirements, and compare ownership options with the ownership breakeven tool.",
    relatedRoutes: [
      "new-york-to-aspen-private-jet",
      "miami-to-new-york-private-jet",
      "new-york-to-los-angeles-private-jet",
    ],
    faqs: [
      {
        question: "How far is Chicago to Aspen by private jet?",
        answer:
          "The great-circle distance from Chicago Executive (KPWK) to Aspen/Pitkin County (KASE) is about {distance} nm ({km} km). Flown distance depends on routing and weather.",
      },
      {
        question: "Can a turboprop fly Chicago to Aspen nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector, including turboprops. Landing at Aspen also depends on aircraft performance at high elevation, weather, and crew qualifications.",
      },
      {
        question: "Are piston ranges comparable to jet ranges?",
        answer:
          "Not directly. Published piston ranges often use a maximum-range power setting or VFR reserves, which differ from the NBAA IFR ranges published for most jets. Check the range basis shown for each model.",
      },
      {
        question: "Can Calder Aviation help with a turboprop or piston purchase?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review of suitable aircraft.",
      },
    ],
  },
  {
    slug: "los-angeles-to-tokyo-private-jet",
    originCity: "Los Angeles",
    destinationCity: "Tokyo",
    originCode: "VNY",
    destinationCode: "HND",
    group: "Ultra-long-range and long-haul international",
    titleTag: "Los Angeles to Tokyo by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "Los Angeles to Tokyo private jet mission guide: great-circle distance from Van Nuys (KVNY) to Tokyo Haneda (RJTT), nonstop-capable aircraft, Pacific winds, and airport notes.",
    summary: "Transpacific ultra-long-range mission from Van Nuys to Tokyo Haneda.",
    intro: [
      "Los Angeles to Tokyo is a transpacific mission that calls for long-range aircraft. This guide measures Van Nuys (KVNY) to Tokyo Haneda (RJTT) and lists the aircraft in the Calder directory whose published range covers the sector.",
      "Pacific crossings are long overwater flights, so buyers should look closely at range margin, winds, and oceanic operating requirements.",
    ],
    winds: [
      "Westbound Pacific flights often face headwinds from the prevailing westerlies, while eastbound flights usually benefit from tailwinds. The westbound direction is generally the more demanding one for range.",
      "Pacific routing follows oceanic tracks and procedures, and the flown route can differ from the great-circle line.",
    ],
    airports: [
      {
        heading: "Departure: Van Nuys (KVNY)",
        paragraphs: [
          "Van Nuys is a busy general and business aviation airport in Los Angeles. John Wayne (KSNA) in Orange County is another Southern California option in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Tokyo Haneda (RJTT)",
        paragraphs: [
          "Haneda handles international business-aviation traffic for Tokyo under specific procedures, and slot and handling arrangements should be confirmed well in advance. International arrivals clear customs and immigration.",
        ],
      },
      {
        heading: "Oceanic operations",
        paragraphs: [
          "Long overwater flights require suitable communication and navigation equipment, oceanic procedures, and diversion planning. Confirm the aircraft's equipment and approvals for the planned route.",
        ],
      },
    ],
    fuelStopNote:
      "Aircraft that cannot cover the sector nonstop with reserves may plan a technical stop, for example in Alaska or the Aleutians, depending on routing, weather, services, and customs.",
    ownership:
      "For regular transpacific travel, compare large-cabin and ultra-long-range aircraft, and use the ownership breakeven tool to compare charter, fractional, and whole ownership.",
    relatedRoutes: [
      "new-york-to-los-angeles-private-jet",
      "london-to-dubai-private-jet",
      "los-angeles-to-new-york-private-jet",
    ],
    faqs: [
      {
        question: "How far is Los Angeles to Tokyo by private jet?",
        answer:
          "The great-circle distance from Van Nuys (KVNY) to Tokyo Haneda (RJTT) is about {distance} nm ({km} km). Flown distance depends on oceanic routing and weather.",
      },
      {
        question: "Which private jets can fly Los Angeles to Tokyo nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector, mainly ultra-long-range and some large-cabin models. Westbound headwinds and payload can reduce usable range, so check each model's margin.",
      },
      {
        question: "Do Pacific flights need special equipment?",
        answer:
          "Long overwater flights require suitable communication and navigation equipment and oceanic procedures. Operators confirm that the aircraft and crew meet the requirements for the planned route.",
      },
      {
        question: "Can Calder Aviation help with an ultra-long-range aircraft search?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review of suitable aircraft.",
      },
    ],
  },
  {
    slug: "london-to-dubai-private-jet",
    originCity: "London",
    destinationCity: "Dubai",
    originCode: "FAB",
    destinationCode: "DXB",
    group: "Ultra-long-range and long-haul international",
    titleTag: "London to Dubai by Private Jet: Distance and Nonstop Aircraft",
    metaDescription:
      "London to Dubai private jet mission guide: great-circle distance from Farnborough (EGLF) to Dubai International (OMDB), nonstop-capable aircraft, and airport notes.",
    summary: "Long-haul international sector from Farnborough to Dubai.",
    intro: [
      "London to Dubai is a major international business-aviation route linking Europe and the Gulf. This guide measures Farnborough (EGLF) to Dubai International (OMDB) and lists the aircraft in the Calder directory whose published range covers the sector.",
      "The sector is within reach of many large-cabin and ultra-long-range aircraft and some super-midsize jets, so buyers often compare classes on cabin comfort and range margin.",
    ],
    winds: [
      "Winds aloft over Europe and the Middle East vary by season and route. Allow margin for headwinds, airway routing, and any airspace restrictions along the way.",
      "Hot conditions at the destination can affect departure performance for the return flight, which matters for payload and fuel planning.",
    ],
    airports: [
      {
        heading: "Departure: Farnborough (EGLF)",
        paragraphs: [
          "Farnborough is a business-aviation airport southwest of London. London Luton (EGGW) is another London area option in the Calder range planner.",
        ],
      },
      {
        heading: "Arrival: Dubai International (OMDB)",
        paragraphs: [
          "Dubai International handles business aviation alongside heavy airline traffic. International arrivals clear customs and immigration, and handling and slot arrangements should be confirmed in advance. Abu Dhabi International (OMAA) is another UAE option in the Calder range planner.",
        ],
      },
    ],
    fuelStopNote:
      "Aircraft with shorter range may plan a fuel stop in central or southeastern Europe, chosen for weather, services, and handling.",
    ownership:
      "Travelers flying between Europe and the Gulf regularly can compare charter, fractional, and whole ownership with the ownership breakeven tool.",
    relatedRoutes: [
      "new-york-to-paris-private-jet",
      "new-york-to-geneva-private-jet",
      "new-york-to-london-private-jet",
    ],
    faqs: [
      {
        question: "How far is London to Dubai by private jet?",
        answer:
          "The great-circle distance from Farnborough (EGLF) to Dubai International (OMDB) is about {distance} nm ({km} km). Flown distance depends on airway routing and airspace.",
      },
      {
        question: "Which private jets can fly London to Dubai nonstop?",
        answer:
          "On published range, {capableCount} of the {totalCount} aircraft in the Calder directory cover the {distance} nm sector. Check each model's margin for winds, payload, and reserves.",
      },
      {
        question: "Can a super-midsize jet fly London to Dubai nonstop?",
        answer:
          "Some super-midsize jets have a published range that covers this sector. Whether a nonstop is practical depends on the margin, winds, payload, and reserves, so review the model cards on this page.",
      },
      {
        question: "Can Calder Aviation help with an international aircraft purchase?",
        answer:
          "Yes. Contact the advisory desk at advisory@calderaviation.com for a confidential review.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getRoute(slug: string): RoutePage | undefined {
  return routes.find((route) => route.slug === slug);
}

export function routeAirports(route: RoutePage): { from: Airport; to: Airport } {
  const from = getAirport(route.originCode);
  const to = getAirport(route.destinationCode);
  if (!from || !to) throw new Error(`Missing airport for route ${route.slug}`);
  return { from, to };
}

export function routeDistanceNm(route: RoutePage): number {
  const { from, to } = routeAirports(route);
  return greatCircleNm(from.lat, from.lon, to.lat, to.lon);
}

export type CapableRow = {
  model: AircraftModel;
  marginNm: number;
  tight: boolean;
  planningHours: number | null;
};

/** Same capability rule as the range planner: published range at least the great-circle distance. */
export function capableAircraft(route: RoutePage): CapableRow[] {
  const distance = routeDistanceNm(route);
  return aircraftModels
    .filter((model) => model.rangeNm >= distance)
    .map((model) => {
      const speed = model.cruiseKtas ?? model.highSpeedKtas;
      return {
        model,
        marginNm: model.rangeNm - distance,
        tight: model.rangeNm - distance < distance * 0.08,
        planningHours: speed ? distance / speed + 0.35 : null,
      };
    })
    .sort((a, b) => b.model.rangeNm - a.model.rangeNm);
}

export function capableByCategory(route: RoutePage): { category: AircraftCategory; rows: CapableRow[] }[] {
  const rows = capableAircraft(route);
  return CATEGORIES.map((category) => ({
    category,
    rows: rows.filter((row) => row.model.category === category),
  })).filter((group) => group.rows.length > 0);
}

export function notCapable(route: RoutePage): AircraftModel[] {
  const distance = routeDistanceNm(route);
  return aircraftModels.filter((model) => model.rangeNm < distance).sort((a, b) => b.rangeNm - a.rangeNm);
}

export function airportLabel(airport: Airport): string {
  return `${airport.name} (${airport.icao})`;
}
