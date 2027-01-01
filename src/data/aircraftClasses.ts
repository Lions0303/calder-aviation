import type { AircraftCategory } from "@/lib/types";

export type ClassFaq = { question: string; answer: string };

export type AircraftClass = {
  slug: string;
  name: string;
  /** Directory category whose live model pages belong to this class. Null when no model page is live yet. */
  category: AircraftCategory | null;
  titleTag: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  mission: { heading: string; paragraphs: string[] }[];
  fits: string[];
  tradeoffs: string[];
  buyerChecks: string[];
  modelNotes: Record<string, string>;
  noModelsNote?: string;
  faqs: ClassFaq[];
  related: { href: string; label: string }[];
  adjacent: string[];
};

export const aircraftClasses: AircraftClass[] = [
  {
    slug: "ultra-long-range-jets",
    name: "Ultra-Long-Range Jets",
    category: "Ultra Long Range",
    titleTag: "Ultra-Long-Range Jets: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Ultra-long-range jets explained for buyers and sellers: intercontinental missions, cabin and crew tradeoffs, the models in the Calder directory, and pre-buy focus.",
    h1: "Ultra-Long-Range Jets",
    intro: [
      "Ultra-long-range jets are purpose-built business aircraft designed for nonstop intercontinental flights, with cabins laid out in several living areas and ranges that, in the Calder aircraft directory, run from about 6,450 nm to 8,200 nm. They are the aircraft principals choose when the mission regularly crosses oceans and a fuel stop would cost time, comfort, or discretion.",
      "This hub brings together the ultra-long-range models in the Calder directory, the missions the class is built for, the tradeoffs buyers should weigh, and the checks that matter most before an acquisition or a sale.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Typical ultra-long-range missions link distant city pairs such as New York and Dubai, Los Angeles and London, or Singapore and Europe, often with a full passenger load, baggage, and reserves for weather or alternate airports. The published range is a planning figure under stated assumptions, so real nonstop reach depends on payload, winds, routing, and airport conditions. Use the range planner to test a specific route rather than relying on the brochure figure alone.",
          "Many owners also use these aircraft on shorter legs, where the cabin and crew standards stay the same but the long-range capability is not fully used. That is a legitimate choice, but it is worth being honest about how often the longest sectors actually occur.",
        ],
      },
      {
        heading: "Cabin, crew and runway tradeoffs",
        paragraphs: [
          "The cabin is a defining feature of this class. Several models are arranged as three, four, or five living areas, which can include a conference or dining zone, an entertainment area, and a private stateroom, and some offer a crew rest area for long sectors. Cabin altitude, noise levels, and humidity control also shape how passengers feel after a long flight.",
          "The tradeoff is scale. Ultra-long-range jets need larger crews and more substantial maintenance, hangar, and training arrangements than smaller jets, and their size can limit access to shorter or more constrained airports. Some tri-jet designs are known for stronger short-field performance, which can matter if the mission includes smaller destinations.",
        ],
      },
    ],
    fits: [
      "Principals, family offices, and corporations that regularly fly intercontinental sectors nonstop.",
      "Owners who want several cabin zones for work, dining, and rest on long flights.",
      "Flight departments that already operate large-cabin aircraft and need more range or a newer cabin standard.",
    ],
    tradeoffs: [
      "Higher fixed and variable operating costs than large-cabin or super-midsize jets.",
      "Larger hangar, crew, and maintenance requirements.",
      "Less flexibility at shorter or constrained runways, depending on the model.",
      "Newer flagships may depend on delivery positions, while earlier models can differ widely by completion and program status.",
    ],
    buyerChecks: [
      "Engine and airframe program enrollment, transferability, and whether accounts are current.",
      "Cabin completion specification, connectivity, and any refurbishment history.",
      "Completeness of logbooks, inspection records, and damage history.",
      "Remaining warranty on newer aircraft and delivery-position history where relevant.",
      "International registry, import, and operating history for aircraft that will fly across borders.",
    ],
    modelNotes: {
      "gulfstream-g700": "Gulfstream flagship with a five-living-area cabin and a published 7,750 nm range.",
      "gulfstream-g650er": "Established ultra-long-range Gulfstream with a published 7,500 nm range and a deep installed base.",
      "gulfstream-g600": "Current-generation Gulfstream with Symmetry flight deck and a published 6,600 nm range.",
      "gulfstream-g550": "Previous-generation long-range workhorse with a long cabin and a published 6,750 nm range.",
      "gulfstream-g800": "Gulfstream's longest-range business jet, with a published maximum range of 8,200 nm and up to four living areas.",
      "bombardier-global-8000": "Bombardier's longest-range purpose-built business jet, published at 8,000 nm.",
      "bombardier-global-7500": "Four-living-space Global cabin with a published 7,700 nm range.",
      "bombardier-global-6500": "Proven Global cabin with Pearl 15 engines and a published 6,600 nm range.",
      "dassault-falcon-10x": "Dassault ultra-long-range flagship with the largest cabin cross-section in the directory.",
      "dassault-falcon-8x": "Tri-jet with a published 6,450 nm range and strong short-field manners.",
    },
    faqs: [
      {
        question: "What is an ultra-long-range jet?",
        answer:
          "An ultra-long-range jet is a large business jet designed for nonstop intercontinental flights, typically with a cabin divided into several living areas. In the Calder aircraft directory, ultra-long-range models show published NBAA IFR ranges from about 6,450 nm to 8,200 nm.",
      },
      {
        question: "How is an ultra-long-range jet different from a large-cabin jet?",
        answer:
          "The main differences are range and, often, cabin length and living zones. Large-cabin jets suit transcontinental and transatlantic missions, while ultra-long-range jets are built for longer sectors such as North America to the Middle East or Asia. The right choice depends on how often the longest routes actually occur.",
      },
      {
        question: "Can an ultra-long-range jet fly its published range with a full passenger load?",
        answer:
          "Not always. Published range figures follow stated assumptions, and real nonstop reach depends on payload, winds, routing, and reserves. Test the specific route and passenger load with a range plan before assuming a nonstop flight.",
      },
      {
        question: "What should buyers check before buying an ultra-long-range jet?",
        answer:
          "Focus on complete records, engine and airframe program status, cabin completion and connectivity, inspection status, damage history, and registry or import history. A pre-buy inspection at a qualified facility should confirm the records and the condition of the aircraft.",
      },
      {
        question: "Is an ultra-long-range jet worth it for mostly shorter trips?",
        answer:
          "It can be, if the cabin, privacy, and flexibility matter to the owner, but the cost structure is higher than smaller classes. Many buyers compare ultra-long-range and large-cabin options against their actual mission profile before deciding.",
      },
    ],
    related: [
      { href: "/insights/gulfstream-g650er-vs-bombardier-global-7500-buyers-comparison", label: "Gulfstream G650ER vs Bombardier Global 7500" },
      { href: "/insights/private-jet-operating-costs-by-class-2027", label: "Private jet operating costs by class" },
      { href: "/insights/how-to-buy-a-private-jet-complete-guide", label: "How to buy a private jet: complete guide" },
      { href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags", label: "Pre-buy inspection checklist and red flags" },
      { href: "/tools/range-planner", label: "Range planner" },
      { href: "/tools/operating-cost", label: "Operating cost calculator" },
      { href: "/tools/compare", label: "Compare aircraft" },
    ],
    adjacent: ["large-cabin-jets", "super-midsize-jets"],
  },
  {
    slug: "large-cabin-jets",
    name: "Large-Cabin Jets",
    category: "Heavy",
    titleTag: "Large-Cabin Jets: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Large-cabin jets explained for buyers and sellers: transcontinental and transatlantic missions, cabin and runway tradeoffs, models in the Calder directory, and pre-buy focus.",
    h1: "Large-Cabin Jets",
    intro: [
      "Large-cabin jets, often called heavy jets, offer wide, stand-up cabins and the range for transcontinental and many transatlantic missions without the full scale and cost structure of an ultra-long-range flagship. In the Calder aircraft directory, the large-cabin models show published NBAA IFR ranges from about 4,000 nm to 5,900 nm.",
      "This hub gathers the large-cabin models listed in the directory under the heavy category, explains the missions the class serves, and sets out the tradeoffs and pre-buy checks that matter to buyers and sellers.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Large-cabin jets are frequently used for coast-to-coast flights in North America, transatlantic sectors such as the US East Coast to Western Europe, and corporate shuttle missions where a group of passengers needs room to work. Longer intercontinental trips may require a fuel stop, depending on winds, payload, and the specific model.",
          "For owners whose longest regular sectors sit within this range band, a large-cabin jet can deliver most of the cabin comfort of a larger aircraft while keeping the operation more manageable.",
        ],
      },
      {
        heading: "Cabin, crew and runway tradeoffs",
        paragraphs: [
          "Cabins in this class are wide and tall enough to stand and move comfortably, and several models are known for generous cabin cross-sections. Layouts often include club seating, a conference grouping, a galley, and an aft lavatory.",
          "Some large-cabin designs, particularly certain Dassault models, are recognized for short-field performance, which can open access to airports that larger ultra-long-range jets cannot use as easily. The tradeoff against ultra-long-range jets is reach: the longest sectors may need a stop.",
        ],
      },
    ],
    fits: [
      "Corporations moving teams between major business centers across a continent or the Atlantic.",
      "Owners who want a wide cabin but do not regularly need ultra-long-range reach.",
      "Operators who value access to shorter or constrained runways, depending on the model.",
    ],
    tradeoffs: [
      "Less nonstop reach than ultra-long-range jets on the longest intercontinental sectors.",
      "Higher operating and fixed costs than super-midsize jets.",
      "Older large-cabin aircraft can vary widely in avionics, cabin condition, and inspection status.",
    ],
    buyerChecks: [
      "Inspection status and time remaining to major airframe and engine events.",
      "Avionics upgrades and regulatory equipment requirements for the intended operation.",
      "Engine program enrollment and transfer terms.",
      "Cabin refurbishment, connectivity, and interior condition.",
      "Complete logbooks, airworthiness directive compliance, and damage history.",
    ],
    modelNotes: {
      "gulfstream-g500": "Shorter-range sibling of the G600 with the Symmetry flight deck and a published 5,300 nm range.",
      "dassault-falcon-6x": "Contemporary twin-engine heavy jet with a wide cabin and a published 5,500 nm range.",
      "bombardier-challenger-650": "Heavy jet with a wide cabin and a published 4,000 nm range, often used for corporate shuttles.",
      "gulfstream-g400": "Large-cabin Gulfstream in development and not yet in service, with a published 4,200 nm range that remains preliminary.",
      "dassault-falcon-2000lxs": "Large-cabin twin with a published 4,000 nm range and Dassault short-field performance.",
      "dassault-falcon-900lx": "Intercontinental large-cabin trijet with EASy II avionics, short-field access, and a published 4,750 nm range at long-range cruise.",
      "bombardier-global-5500": "Global cabin with Pearl 15 engines and a published maximum range of 5,900 nm, the shorter-range sibling of the Global 6500.",
    },
    faqs: [
      {
        question: "What is a large-cabin jet?",
        answer:
          "A large-cabin jet, also called a heavy jet, is a business jet with a wide stand-up cabin and the range for transcontinental and many transatlantic flights. In the Calder directory, large-cabin models are listed under the heavy category.",
      },
      {
        question: "Which large-cabin jets are in the Calder aircraft directory?",
        answer:
          "The directory lists the Bombardier Global 5500, Gulfstream G500, Dassault Falcon 6X, Dassault Falcon 900LX, Gulfstream G400, Bombardier Challenger 650, and Dassault Falcon 2000LXS in the heavy category that this hub covers. The G400 is in development and not yet in service.",
      },
      {
        question: "Can a large-cabin jet fly across the Atlantic nonstop?",
        answer:
          "Many can on common transatlantic routes, but feasibility depends on the model, payload, winds, routing, and reserves. Check the specific route with a range plan.",
      },
      {
        question: "Should I buy a large-cabin jet or a super-midsize jet?",
        answer:
          "A large-cabin jet offers more cabin width and usually more range, while a super-midsize jet generally has a lower cost structure. Compare passenger numbers, baggage, route lengths, and operating budgets before deciding.",
      },
    ],
    related: [
      { href: "/compare/bombardier-challenger-650-vs-dassault-falcon-2000lxs", label: "Bombardier Challenger 650 vs Dassault Falcon 2000LXS" },
      { href: "/insights/private-jet-operating-costs-by-class-2027", label: "Private jet operating costs by class" },
      { href: "/insights/how-much-does-a-private-jet-cost", label: "How much does a private jet cost" },
      { href: "/insights/aircraft-records-and-logbooks-guide", label: "Aircraft records and logbooks guide" },
      { href: "/insights/how-to-sell-an-aircraft-for-maximum-value", label: "How to sell an aircraft for maximum value" },
      { href: "/tools/operating-cost", label: "Operating cost calculator" },
      { href: "/tools/compare", label: "Compare aircraft" },
      { href: "/tools/valuation", label: "Aircraft valuation" },
    ],
    adjacent: ["ultra-long-range-jets", "super-midsize-jets"],
  },
  {
    slug: "super-midsize-jets",
    name: "Super-Midsize Jets",
    category: "Super-Midsize",
    titleTag: "Super-Midsize Jets: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Super-midsize jets explained for buyers and sellers: coast-to-coast missions, flat-floor cabins, the models in the Calder directory, and pre-buy focus.",
    h1: "Super-Midsize Jets",
    intro: [
      "Super-midsize jets sit between midsize and large-cabin aircraft. They typically offer a stand-up, flat-floor cabin and coast-to-coast range, with a cost structure below large-cabin jets. In the Calder aircraft directory, super-midsize models show published NBAA IFR ranges from about 3,400 nm to just over 4,000 nm.",
      "This hub brings together the super-midsize models in the Calder directory, the missions the class serves well, and the points buyers and sellers should weigh.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Super-midsize jets are a common choice for transcontinental flights across North America and for longer regional missions with several passengers and baggage. Depending on the model, payload, and winds, some can also cover shorter transatlantic sectors.",
          "They are often a step up for owners moving from a midsize jet who want more range, more baggage capacity, or a more spacious cabin without moving to a large-cabin aircraft.",
        ],
      },
      {
        heading: "Cabin, crew and runway tradeoffs",
        paragraphs: [
          "Most super-midsize cabins have a flat floor and enough height to stand, with club seating, a galley, and an enclosed lavatory. Connectivity and seating design vary by model and year, and they can separate otherwise similar aircraft.",
          "Compared with large-cabin jets, super-midsize aircraft generally have narrower cabins, but they can be more economical to operate and may be easier to base and hangar.",
        ],
      },
    ],
    fits: [
      "Owners and companies flying coast-to-coast or long regional missions with several passengers.",
      "Buyers stepping up from a midsize jet who want more range and cabin comfort.",
      "Flight departments that want stand-up comfort without a large-cabin cost structure.",
    ],
    tradeoffs: [
      "Narrower cabins than large-cabin jets.",
      "Less nonstop reach than large-cabin and ultra-long-range jets on long intercontinental sectors.",
      "Higher costs than midsize jets.",
    ],
    buyerChecks: [
      "Engine program enrollment and status.",
      "Avionics configuration and software loads.",
      "Cabin condition, seating, and connectivity.",
      "Inspection status and upcoming maintenance events.",
      "Complete records and damage history.",
    ],
    modelNotes: {
      "embraer-praetor-600": "Fly-by-wire super-midsize jet with a flat-floor cabin and a published 4,018 nm range.",
      "gulfstream-g280": "Super-midsize aircraft with a Gulfstream cabin and a published 3,600 nm range.",
      "cessna-citation-longitude": "Flat-floor super-midsize Citation with Garmin G5000 avionics and a published 3,500 nm range.",
      "bombardier-challenger-3500": "Current super-midsize Challenger with Nuage seating and a published 3,400 nm range.",
    },
    faqs: [
      {
        question: "What is a super-midsize jet?",
        answer:
          "A super-midsize jet is a business jet between the midsize and large-cabin classes, typically with a stand-up, flat-floor cabin and coast-to-coast range. In the Calder directory, super-midsize models show published ranges from about 3,400 nm to just over 4,000 nm.",
      },
      {
        question: "Which super-midsize jets are in the Calder aircraft directory?",
        answer:
          "The directory lists the Embraer Praetor 600, Gulfstream G280, Cessna Citation Longitude, and Bombardier Challenger 3500 as super-midsize jets.",
      },
      {
        question: "Can a super-midsize jet fly coast to coast across the United States?",
        answer:
          "Coast-to-coast capability is a core strength of the class, but actual nonstop feasibility depends on direction, winds, payload, and reserves. Westbound flights against prevailing winds can be more demanding than eastbound flights.",
      },
      {
        question: "What should I compare when choosing between super-midsize jets?",
        answer:
          "Compare range, cruise speed, cabin dimensions, baggage capacity, avionics, program coverage, and operating cost. The compare tool lets you view the directory specifications side by side.",
      },
    ],
    related: [
      { href: "/insights/cessna-citation-latitude-vs-embraer-praetor-500", label: "Citation Latitude vs Embraer Praetor 500" },
      { href: "/insights/private-jet-operating-costs-by-class-2027", label: "Private jet operating costs by class" },
      { href: "/insights/charter-vs-fractional-vs-whole-ownership-breakeven", label: "Charter vs fractional vs whole ownership" },
      { href: "/insights/aircraft-escrow-and-title-process", label: "Aircraft escrow and title process" },
      { href: "/tools/compare", label: "Compare aircraft" },
      { href: "/tools/operating-cost", label: "Operating cost calculator" },
      { href: "/tools/range-planner", label: "Range planner" },
    ],
    adjacent: ["midsize-jets", "large-cabin-jets"],
  },
  {
    slug: "midsize-jets",
    name: "Midsize Jets",
    category: "Midsize",
    titleTag: "Midsize Jets: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Midsize jets explained for buyers and sellers: regional and transcontinental missions, cabin tradeoffs, the models in the Calder directory, and pre-buy focus.",
    h1: "Midsize Jets",
    intro: [
      "Midsize jets bridge light and super-midsize aircraft. They offer more cabin room than a light jet, often with a stand-up or near stand-up cabin, and the range for regional and many transcontinental missions. In the Calder aircraft directory, midsize models show published ranges from about 1,940 nm to about 3,340 nm.",
      "This hub gathers the midsize models in the Calder directory and explains who the class suits, where the tradeoffs lie, and what to check before buying or selling.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Midsize jets are widely used for regional corporate travel, such as trips between cities within a few hours' flight, and for longer legs with a modest passenger load. Some models can cover coast-to-coast missions, depending on winds, payload, and reserves.",
          "They suit companies and owners who carry small groups and want more comfort than a light jet on longer flights.",
        ],
      },
      {
        heading: "Cabin, crew and runway tradeoffs",
        paragraphs: [
          "Newer midsize designs typically offer stand-up, flat-floor cabins, while some light-midsize models have a lower cabin height. Cabin width, baggage capacity, and lavatory arrangements vary by model.",
          "Midsize jets generally cost less to operate than super-midsize jets, and some are known for good performance from shorter runways. The tradeoff is less range and cabin space than larger classes.",
        ],
      },
    ],
    fits: [
      "Companies flying regional routes with small teams.",
      "Owners stepping up from a light jet or turboprop who want more cabin comfort.",
      "Buyers who want a practical balance between capability and operating cost.",
    ],
    tradeoffs: [
      "Less range and cabin volume than super-midsize jets.",
      "Cabin height varies: not every midsize model offers a full stand-up cabin.",
      "Higher costs than light jets.",
    ],
    buyerChecks: [
      "Engine program enrollment and status.",
      "Avionics upgrades and equipment requirements.",
      "Charter or commercial operating history, fully documented.",
      "Inspection status and upcoming maintenance.",
      "Complete logbooks and damage history.",
    ],
    modelNotes: {
      "embraer-praetor-500": "Midsize jet with fly-by-wire controls, the Fusion flight deck, and a published 3,340 nm range.",
      "cessna-citation-latitude": "Stand-up, flat-floor midsize Citation with a published 2,700 nm range.",
      "cessna-citation-xls-plus": "Light-midsize Citation with a large installed base and a published 2,100 nm range.",
      "cessna-citation-sovereign-plus": "Winglet-equipped midsize Citation with Garmin G5000 avionics and a published 3,200 nm maximum range.",
      "hawker-900xp": "Out-of-production midsize jet with a wide cabin and a published 2,818 nm range with four passengers.",
      "cessna-citation-ascend": "Newest midsize Citation, FAA certified and in service, with Garmin G5000 avionics and a published 1,940 nm range with four passengers.",
    },
    faqs: [
      {
        question: "What is a midsize jet?",
        answer:
          "A midsize jet is a business jet between light and super-midsize aircraft, offering more cabin room than a light jet and the range for regional and many longer missions. In the Calder directory, midsize models show published ranges from about 1,940 nm to about 3,340 nm.",
      },
      {
        question: "Which midsize jets are in the Calder aircraft directory?",
        answer:
          "The directory lists the Embraer Praetor 500, Cessna Citation Sovereign+, Hawker 900XP, Cessna Citation Latitude, Cessna Citation XLS+, and Cessna Citation Ascend as midsize jets.",
      },
      {
        question: "Do all midsize jets have stand-up cabins?",
        answer:
          "No. Newer midsize designs such as the Citation Latitude and Praetor 500 have stand-up, flat-floor cabins, while the light-midsize Citation XLS+ has a lower cabin height. Check cabin dimensions for each model.",
      },
      {
        question: "Is a midsize jet a good step up from a light jet?",
        answer:
          "It can be, if passengers want more cabin room, baggage capacity, or range. Compare the added operating cost against how often the extra capability would be used.",
      },
    ],
    related: [
      { href: "/insights/cessna-citation-latitude-vs-embraer-praetor-500", label: "Citation Latitude vs Embraer Praetor 500" },
      { href: "/insights/embraer-phenom-300e-vs-cessna-citation-cj4-gen2", label: "Embraer Phenom 300E vs Citation CJ4 Gen2" },
      { href: "/insights/private-jet-operating-costs-by-class-2027", label: "Private jet operating costs by class" },
      { href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags", label: "Pre-buy inspection checklist and red flags" },
      { href: "/tools/compare", label: "Compare aircraft" },
      { href: "/tools/operating-cost", label: "Operating cost calculator" },
      { href: "/tools/ownership-breakeven", label: "Ownership break-even" },
    ],
    adjacent: ["light-jets", "super-midsize-jets"],
  },
  {
    slug: "light-jets",
    name: "Light Jets",
    category: "Light",
    titleTag: "Light Jets: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Light jets explained for buyers and sellers: regional missions, owner-flown and single-pilot operation, the models in the Calder directory, and pre-buy focus.",
    h1: "Light Jets",
    intro: [
      "Light jets are compact business jets designed for regional missions, often operated by a single pilot or a lean crew. They are a common first jet for owners moving up from turboprops, and a practical choice for companies flying small groups on shorter routes. In the Calder aircraft directory, light jet models show published NBAA IFR ranges from about 1,547 nm to about 2,165 nm.",
      "This hub gathers the light jets in the Calder directory and explains the class mission, tradeoffs, and pre-buy focus for buyers and sellers.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Light jets typically fly regional trips of a few hours with a small number of passengers, such as travel between cities within a region or to nearby business centers. Longer legs may be possible with fewer passengers or favorable winds.",
          "They are often chosen by owner-pilots and by companies that want jet speed without the crew and cost structure of larger jets.",
        ],
      },
      {
        heading: "Cabin, crew and runway tradeoffs",
        paragraphs: [
          "Light jet cabins are smaller than midsize cabins, and passengers generally cannot stand upright. Lavatory arrangements, baggage space, and seating comfort vary by model. Some light jets, such as the Pilatus PC-24, offer a larger cabin and a cargo door, along with the ability to use short or unpaved runways.",
          "Single-pilot certification on many light jets can reduce crew requirements, but insurers, operators, and individual owners may still choose two-pilot operations.",
        ],
      },
    ],
    fits: [
      "Owner-pilots and lean flight operations flying regional routes.",
      "Owners moving up from a turboprop or piston aircraft to a jet.",
      "Companies carrying small groups on shorter trips.",
    ],
    tradeoffs: [
      "Smaller cabins with limited standing room.",
      "Less range and baggage capacity than midsize jets.",
      "Charter history should be fully documented on aircraft that flew commercially.",
    ],
    buyerChecks: [
      "Engine program enrollment and status.",
      "Logbook completeness and damage history.",
      "Operating history, including charter or training use.",
      "Avionics configuration and upcoming inspection items.",
      "Interior condition and any refurbishment.",
    ],
    modelNotes: {
      "cessna-citation-cj4-gen2": "Largest CitationJet, single-pilot capable, with a published 2,165 nm range.",
      "embraer-phenom-300e": "Widely supported light jet with a published range of about 2,010 nm.",
      "pilatus-pc-24": "Light jet built for short and unpaved runways, with a cargo door and a published 2,000 nm range.",
      "hondajet-elite-ii": "Light jet with over-the-wing engines, a full lavatory, and a published 1,547 nm range.",
      "cessna-citation-cj3-plus": "Out-of-production, single-pilot certified light Citation with Garmin G3000 avionics and a published 2,040 nm maximum range.",
    },
    faqs: [
      {
        question: "What is a light jet?",
        answer:
          "A light jet is a compact business jet designed mainly for regional missions, often certified for single-pilot operation. In the Calder directory, light jet models show published ranges from about 1,547 nm to about 2,165 nm.",
      },
      {
        question: "Which light jets are in the Calder aircraft directory?",
        answer:
          "The directory lists the Cessna Citation CJ4 Gen2, Cessna Citation CJ3+, Embraer Phenom 300E, Pilatus PC-24, and HondaJet Elite II as light jets.",
      },
      {
        question: "Can a light jet be flown by one pilot?",
        answer:
          "Many light jets are certified for single-pilot operation, but insurance requirements, company policy, and pilot experience can affect whether an owner flies single-pilot or with two pilots.",
      },
      {
        question: "What is the difference between a light jet and a very light jet?",
        answer:
          "Very light jets are generally smaller, with shorter range and fewer seats, and are often aimed at owner-pilots. Light jets usually offer more range, more cabin space, and greater baggage capacity.",
      },
    ],
    related: [
      { href: "/compare/pilatus-pc-24-vs-embraer-phenom-300e", label: "Pilatus PC-24 vs Embraer Phenom 300E" },
      { href: "/insights/embraer-phenom-300e-vs-cessna-citation-cj4-gen2", label: "Embraer Phenom 300E vs Citation CJ4 Gen2" },
      { href: "/insights/pilatus-pc-12-ngx-vs-beechcraft-king-air-360", label: "Pilatus PC-12 NGX vs Beechcraft King Air 360" },
      { href: "/insights/private-jet-operating-costs-by-class-2027", label: "Private jet operating costs by class" },
      { href: "/insights/how-to-choose-an-aircraft-broker", label: "How to choose an aircraft broker" },
      { href: "/tools/compare", label: "Compare aircraft" },
      { href: "/tools/operating-cost", label: "Operating cost calculator" },
      { href: "/tools/range-planner", label: "Range planner" },
    ],
    adjacent: ["very-light-jets", "midsize-jets"],
  },
  {
    slug: "very-light-jets",
    name: "Very Light Jets",
    category: "Very Light",
    titleTag: "Very Light Jets: Mission Profile and Buyer Guide | Calder",
    metaDescription:
      "Very light jets explained for buyers and sellers: short regional missions, owner-pilot operation, cabin and runway tradeoffs, and how the class compares with light jets and turboprops.",
    h1: "Very Light Jets",
    intro: [
      "Very light jets, often called VLJs, are the smallest category of business jet. They are typically designed around owner-pilots and small groups, flying short regional missions from smaller airports. They offer jet speed on routes where a larger jet would be more aircraft than the mission requires.",
      "This hub brings together the very light jet models in the Calder directory, explains the mission profile, who the class fits, and how it compares with light jets and turboprops.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Very light jets are generally used for short regional trips with a few passengers, such as travel between nearby cities, visits to clients or sites, and personal travel where jet speed saves time over driving or airline schedules.",
          "Because the cabin and baggage capacity are limited, the class works well when passenger numbers are small and trips are relatively short. Longer sectors or larger groups usually point toward a light jet, midsize jet, or turboprop.",
        ],
      },
      {
        heading: "Cabin, crew and runway tradeoffs",
        paragraphs: [
          "Cabins in this class are compact, and some very light jets are single-engine designs while others use two engines. Seating is typically arranged for a small group, and baggage space is more limited than in larger jets.",
          "Many very light jets can operate from shorter runways, which can make smaller airports practical. Turboprops can offer more cabin and cargo flexibility and access to short or unpaved strips, so buyers often compare the two for regional missions.",
        ],
      },
    ],
    fits: [
      "Owner-pilots flying short regional trips.",
      "Individuals and small businesses carrying a few passengers on shorter routes.",
      "Buyers moving from a high-performance piston aircraft or turboprop into a jet.",
    ],
    tradeoffs: [
      "Limited cabin space and baggage capacity.",
      "Shorter range than light jets.",
      "Less flexibility for larger groups or longer trips.",
      "Training, insurance, and pilot experience requirements deserve careful review for owner-flown operations.",
    ],
    buyerChecks: [
      "Complete logbooks, maintenance records, and damage history.",
      "Engine program enrollment and status, where applicable.",
      "Avionics configuration and equipment requirements.",
      "Operating history, including training use.",
      "Insurance and training requirements for the intended pilots.",
    ],
    modelNotes: {
      "cirrus-vision-jet-sf50":
        "Single-engine personal jet designed around the owner-pilot, with a published maximum range of 1,275 nm and seating for up to seven.",
      "embraer-phenom-100ex":
        "Embraer entry-level twinjet with a published 1,178 nm NBAA IFR range and a 1 + 7 seating configuration.",
      "cessna-citation-m2-gen2":
        "Single-pilot certified entry-level Citation with a published maximum range of 1,550 nm and up to seven passengers.",
    },
    faqs: [
      {
        question: "What is a very light jet?",
        answer:
          "A very light jet is the smallest category of business jet, generally designed for owner-pilots and small groups on short regional missions. Very light jets typically have more limited cabin space, baggage capacity, and range than light jets.",
      },
      {
        question: "Who is a very light jet suited to?",
        answer:
          "Very light jets suit owner-pilots and small groups flying short regional routes, including buyers moving up from a high-performance piston aircraft or a turboprop. Larger groups or longer trips usually call for a larger class.",
      },
      {
        question: "How does a very light jet compare with a turboprop?",
        answer:
          "Very light jets generally offer higher cruise speeds, while turboprops can offer more cabin and cargo flexibility and access to short or unpaved strips. The right choice depends on the routes, airports, passengers, and operating budget.",
      },
      {
        question: "What should I check before buying a very light jet?",
        answer:
          "Review complete logbooks and maintenance records, damage history, engine program status where applicable, avionics, and operating history. A pre-buy inspection at a qualified facility should confirm the records and condition.",
      },
    ],
    related: [
      { href: "/aircraft", label: "Aircraft model directory" },
      { href: "/aircraft/class/light-jets", label: "Light jets" },
      { href: "/insights/pilatus-pc-12-ngx-vs-beechcraft-king-air-360", label: "Pilatus PC-12 NGX vs Beechcraft King Air 360" },
      { href: "/insights/charter-vs-fractional-vs-whole-ownership-breakeven", label: "Charter vs fractional vs whole ownership" },
      { href: "/insights/how-to-buy-a-private-jet-complete-guide", label: "How to buy a private jet: complete guide" },
      { href: "/tools/range-planner", label: "Range planner" },
      { href: "/tools/operating-cost", label: "Operating cost calculator" },
      { href: "/tools/compare", label: "Compare aircraft" },
    ],
    adjacent: ["light-jets", "midsize-jets"],
  },
  {
    slug: "turboprops",
    name: "Turboprops",
    category: "Turboprop",
    titleTag: "Turboprops: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Turboprops explained for buyers and sellers: regional missions, single and twin-engine options, runway access, the turboprop models in the Calder directory, and pre-buy focus.",
    h1: "Turboprops",
    intro: [
      "Turboprops are propeller aircraft powered by turbine engines. They are widely used for regional business and personal travel, and many can operate from shorter runways than comparable jets, including some unimproved strips depending on the model and conditions. Calder Aviation advises on pistons, turboprops, and jets, and this hub covers the turboprop side of that range.",
      "This hub brings together the turboprop models in the Calder directory, the missions the class is built for, the tradeoffs buyers should weigh, and the checks that matter most before an acquisition or a sale.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Typical turboprop missions are regional trips with a small group, such as travel between business locations, visits to remote sites, and personal travel where airline schedules are limited. Turboprops can carry passengers and cargo, and some models have a cargo door that makes loading bulky items easier.",
          "Published range figures for turboprops can use different assumptions, such as an NBAA IFR range or a maximum range at a long-range cruise setting with a stated reserve. Compare the stated basis before comparing range across models, and use the range planner to test a specific route.",
        ],
      },
      {
        heading: "Single, twin and runway tradeoffs",
        paragraphs: [
          "Single-engine turboprops are simpler in layout and are often flown by owner-pilots, while twin-engine turboprops add a second engine, which brings different training, insurance, and maintenance considerations. Cabin size, cargo flexibility, and cruise speed vary by model, so buyers often compare single and twin designs side by side.",
          "Turboprops are generally slower than jets, but they can offer access to shorter runways and more flexible cabin and cargo arrangements. Owners whose trips get longer or who want higher cruise speeds often compare turboprops with light jets and very light jets.",
        ],
      },
    ],
    fits: [
      "Owner-pilots and businesses flying regional trips with a small group.",
      "Operators that need access to shorter runways or remote destinations.",
      "Owners moving up from a piston aircraft who want turbine performance and a pressurized cabin.",
    ],
    tradeoffs: [
      "Lower cruise speeds than jets on longer sectors.",
      "Smaller cabins than midsize and larger jets.",
      "Single-engine turbine operations are sensitive to insurance and training requirements.",
      "Engine and propeller overhaul status has a significant effect on value.",
    ],
    buyerChecks: [
      "Complete airframe, engine, and propeller logbooks, with no unexplained gaps.",
      "Engine and propeller overhaul status and program enrollment, where applicable.",
      "Landing gear condition and any unimproved-runway or rough-field history.",
      "Avionics configuration, software loads, and installed equipment such as ice protection.",
      "Corrosion, damage history, and compliance with applicable airworthiness directives.",
      "Insurance and training requirements for the intended pilots.",
    ],
    modelNotes: {
      "pilatus-pc-12-ngx":
        "Single-engine turboprop with a pressurized cabin, a standard cargo door, and a published range of about 1,800 nm.",
      "beechcraft-king-air-360":
        "Twin-engine turboprop flagship with autothrottles, the Pro Line Fusion flight deck, and a published range of about 1,800 nm.",
      "beechcraft-king-air-260":
        "Twin-engine turboprop with standard ThrustSense autothrottles, Collins Pro Line Fusion avionics, and a published 1,720 nm maximum range.",
      "beechcraft-king-air-350i":
        "Pre-owned turboprop with a 19 ft 6 in cabin, seating for up to 11 passengers, and a published 1,792 nm maximum range.",
      "beechcraft-king-air-250":
        "Pre-owned turboprop with a 16 ft 8 in cabin, seating for up to 10 passengers, and a published 1,726 nm maximum range.",
      "daher-tbm-960":
        "Single-engine turboprop aimed at owner-pilots, with a published maximum range of 1,730 nm, a maximum cruise speed of 330 kts, and HomeSafe emergency autoland.",
    },
    faqs: [
      {
        question: "What is a turboprop aircraft?",
        answer:
          "A turboprop is a propeller aircraft powered by one or more turbine engines. Turboprops are widely used for regional business and personal travel and often have pressurized cabins.",
      },
      {
        question: "Which turboprops are in the Calder aircraft directory?",
        answer:
          "The directory lists the Pilatus PC-12 NGX, the Beechcraft King Air 360, the Beechcraft King Air 350i, the Beechcraft King Air 260, the Beechcraft King Air 250, and the Daher TBM 960 in the turboprop category that this hub covers.",
      },
      {
        question: "Should I choose a single-engine or twin-engine turboprop?",
        answer:
          "Single-engine turboprops are often chosen by owner-pilots, while twin-engine turboprops add a second engine with different training, insurance, and maintenance considerations. Compare cabin size, cargo flexibility, cruise speed, runway needs, and operating requirements for your mission.",
      },
      {
        question: "What should I check before buying a used turboprop?",
        answer:
          "Review complete airframe, engine, and propeller logbooks, engine and propeller overhaul status, landing gear condition, any unimproved-runway history, avionics, corrosion, and damage history. A pre-buy inspection at a qualified facility should confirm the records and condition.",
      },
      {
        question: "How does a turboprop compare with a light jet?",
        answer:
          "Turboprops are generally slower than light jets, but they can offer access to shorter runways and flexible cabin and cargo arrangements. The right choice depends on the routes, airports, passengers, pilot plans, and operating budget.",
      },
    ],
    related: [
      { href: "/aircraft", label: "Aircraft model directory" },
      { href: "/aircraft/class/piston-aircraft", label: "Piston aircraft" },
      { href: "/aircraft/class/very-light-jets", label: "Very light jets" },
      { href: "/compare/beechcraft-king-air-360-vs-beechcraft-king-air-260", label: "Beechcraft King Air 360 vs Beechcraft King Air 260" },
      { href: "/compare/beechcraft-king-air-350i-vs-beechcraft-king-air-250", label: "Beechcraft King Air 350i vs Beechcraft King Air 250" },
      { href: "/insights/pilatus-pc-12-ngx-vs-beechcraft-king-air-360", label: "Pilatus PC-12 NGX vs Beechcraft King Air 360" },
      { href: "/insights/how-to-sell-an-aircraft-for-maximum-value", label: "How to sell an aircraft for maximum value" },
      { href: "/insights/aircraft-records-and-logbooks-guide", label: "Aircraft records and logbooks guide" },
      { href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags", label: "Aircraft pre-buy inspection checklist and red flags" },
      { href: "/insights/aircraft-escrow-and-title-process", label: "Aircraft escrow and title process" },
      { href: "/tools/pre-buy-checklist", label: "Pre-buy checklist" },
      { href: "/tools/compare", label: "Compare aircraft" },
      { href: "/tools/range-planner", label: "Range planner" },
    ],
    adjacent: ["piston-aircraft", "very-light-jets"],
  },
  {
    slug: "piston-aircraft",
    name: "Piston Aircraft",
    category: "Piston",
    titleTag: "Piston Aircraft: Models, Missions and Buyer Guide | Calder",
    metaDescription:
      "Piston aircraft explained for buyers and sellers: owner-flown regional missions, single and twin-engine options, the piston models in the Calder directory, and pre-buy focus.",
    h1: "Piston Aircraft",
    intro: [
      "Piston aircraft are propeller aircraft powered by piston engines, from single-engine four- and six-seat aircraft to twin-engine models and pressurized designs. They are typically owner-flown and used for personal travel, business trips between regional airports, and the step into aircraft ownership. Calder Aviation advises on pistons, turboprops, and jets, and this hub covers the piston side of that range.",
      "This hub brings together the piston models in the Calder directory, the missions the class is built for, the tradeoffs buyers should weigh, and the checks that matter most before an acquisition or a sale.",
    ],
    mission: [
      {
        heading: "Typical missions",
        paragraphs: [
          "Typical piston missions are regional trips with a small group, such as travel between nearby cities, visits to family or clients, and personal flying. Many owners fly these aircraft themselves, which shapes training, insurance, and operating decisions.",
          "Published range and cruise figures for piston aircraft often use different assumptions from the NBAA IFR ranges published for jets, such as a maximum-range power setting or VFR reserves. Compare the stated basis before comparing range across classes, and use the range planner as a starting point rather than a flight plan.",
        ],
      },
      {
        heading: "Single, twin and pressurized tradeoffs",
        paragraphs: [
          "Single-engine piston aircraft are simpler to operate and are a common first aircraft. Twin-engine piston aircraft add a second engine, which brings different training, insurance, and maintenance considerations. Pressurized and turbocharged models can fly higher, which can help on longer regional trips and in weather.",
          "Owners whose missions grow longer, carry more passengers, or need more speed often compare piston aircraft with turboprops and very light jets. The right choice depends on routes, airports, passengers, pilot experience, and operating budget.",
        ],
      },
    ],
    fits: [
      "Owner-pilots flying regional trips with a small group.",
      "First-time aircraft buyers entering ownership.",
      "Business owners who need flexible regional travel and plan to fly themselves.",
    ],
    tradeoffs: [
      "Lower cruise speeds and generally shorter range than turboprops and jets.",
      "Unpressurized models fly lower and may need supplemental oxygen at higher altitudes.",
      "Cabin and baggage space are more limited than in turboprops and jets.",
      "Pilot experience, training, and insurance requirements deserve careful review, especially for twin-engine models.",
    ],
    buyerChecks: [
      "Complete airframe, engine, and propeller logbooks, with no unexplained gaps.",
      "Engine time since new or overhaul, compression results, and cylinder work.",
      "Corrosion, especially on aircraft based near the coast or stored outdoors.",
      "Avionics configuration, software loads, and installed equipment such as ice protection.",
      "Damage history and compliance with applicable airworthiness directives.",
      "For Cirrus aircraft, CAPS parachute repack status and dates.",
    ],
    modelNotes: {
      "cirrus-sr22t":
        "Turbocharged single-engine Cirrus with a published maximum cruise speed of 213 KTAS and seating for the pilot and up to four passengers.",
      "beechcraft-bonanza-g36":
        "Six-seat single-engine Beechcraft with a published maximum cruise speed of 176 KTAS and a club-style cabin.",
      "beechcraft-baron-g58":
        "Six-seat twin-engine Beechcraft with a published maximum cruise speed of 202 KTAS and a nose baggage compartment.",
      "diamond-da62":
        "Composite twin-engine Diamond with jet-fuel Austro engines, a published cruise speed of 180 kt TAS at 85% power, and up to seven seats.",
      "piper-m350":
        "Pressurized single-engine Piper with a published maximum cruise speed of 213 ktas and a six-seat club cabin.",
    },
    faqs: [
      {
        question: "What is a piston aircraft?",
        answer:
          "A piston aircraft is a propeller aircraft powered by one or more piston engines. Piston aircraft range from single-engine four- and six-seat models to twin-engine and pressurized designs, and they are typically owner-flown.",
      },
      {
        question: "What should I check before buying a used piston aircraft?",
        answer:
          "Review complete airframe, engine, and propeller logbooks, engine time since new or overhaul, compression results, corrosion, avionics, damage history, and airworthiness directive compliance. A pre-buy inspection at a qualified facility should confirm the records and condition.",
      },
      {
        question: "When does it make sense to move from a piston aircraft to a turboprop or jet?",
        answer:
          "Owners often consider a turboprop or very light jet when their trips get longer, passenger numbers grow, or speed and the ability to fly above weather become more important. The decision depends on the mission, pilot experience, and operating budget.",
      },
      {
        question: "Does Calder Aviation advise on piston aircraft sales and purchases?",
        answer:
          "Yes. Calder Aviation advises buyers and sellers across pistons, turboprops, and jets. Contact the desk at advisory@calderaviation.com to discuss a piston acquisition or sale.",
      },
    ],
    related: [
      { href: "/aircraft", label: "Aircraft model directory" },
      { href: "/aircraft/class/very-light-jets", label: "Very light jets" },
      { href: "/insights/how-to-sell-an-aircraft-for-maximum-value", label: "How to sell an aircraft for maximum value" },
      { href: "/insights/aircraft-records-and-logbooks-guide", label: "Aircraft records and logbooks guide" },
      { href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags", label: "Aircraft pre-buy inspection checklist and red flags" },
      { href: "/insights/aircraft-escrow-and-title-process", label: "Aircraft escrow and title process" },
      { href: "/tools/pre-buy-checklist", label: "Pre-buy checklist" },
      { href: "/tools/compare", label: "Compare aircraft" },
      { href: "/tools/range-planner", label: "Range planner" },
    ],
    adjacent: ["very-light-jets", "light-jets"],
  },
];

export function getAircraftClass(slug: string): AircraftClass | undefined {
  return aircraftClasses.find((item) => item.slug === slug);
}

export function classForCategory(category: AircraftCategory): AircraftClass | undefined {
  return aircraftClasses.find((item) => item.category === category);
}
