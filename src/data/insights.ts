export type InsightSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type InsightArticle = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  readTime: string;
  kind: "report" | "guide";
  sections: InsightSection[];
};

export const insights: InsightArticle[] = [
  {
    slug: "2027-pre-owned-market-report",
    title: "2027 State of Pre-Owned Business Aviation",
    dek: "A Calder Aviation outlook on inventory, pricing, liquidity, and the decisions facing buyers and sellers in the year ahead.",
    date: "2026-12-15",
    readTime: "14 min",
    kind: "report",
    sections: [
      {
        paragraphs: [
          "The pre-owned business aviation market enters 2027 in a more selective phase than the post-pandemic surge. Aircraft still trade, and well-documented late-model jets still attract competing interest, but buyers are underwriting harder. Hours, engine-program continuity, damage history, and the cost of the next inspection now move price as much as the model name.",
          "This report is an outlook prepared by Calder Aviation for principals, family offices, and flight departments. Figures are directional estimates drawn from observed brokerage conditions, manufacturer delivery patterns, and the cost of capital. They are not a census of every transaction, and they are not an appraisal of any specific aircraft.",
        ],
      },
      {
        heading: "Market posture",
        paragraphs: [
          "Asking prices on current-production ultra-long-range aircraft have stabilized after the sharp appreciation of 2021 and 2022. The bid-ask spread remains wider on mid-life heavy jets, where upcoming inspections and interior obsolescence give buyers room to negotiate. Light jets and late-model turboprops continue to clear when records are complete, because the buyer pool includes both first-time owners and flight departments adding a regional aircraft.",
          "Liquidity is no longer uniform across a model. Two aircraft of the same year can differ by several million dollars if one has continuous engine-program enrollment, a recent paint and interior, and no damage history, while the other does not. Sellers who price to the best comparable, rather than the average comparable, are waiting longer.",
        ],
      },
      {
        heading: "Indicative conditions by category",
        paragraphs: [
          "The table below is an illustrative 2027 outlook for typical days on market and pricing tone. Individual aircraft will fall outside these ranges.",
        ],
      },
      {
        heading: "What buyers are paying for",
        bullets: [
          "Continuous engine and APU program enrollment, with transfer terms confirmed in writing.",
          "A records set that can be reviewed before the letter of intent, not after.",
          "Cabin connectivity and interior condition that will not require an immediate seven-figure refresh.",
          "A maintenance status that does not place a major inspection inside the first twelve months of ownership.",
          "Registry, import, and lien status that can close on a defined timetable.",
        ],
      },
      {
        heading: "What is weighing on value",
        bullets: [
          "Gaps in logbooks, undocumented repairs, and incomplete damage history.",
          "Engines or APUs that have left a program and must be re-enrolled.",
          "Cabins with obsolete connectivity or interiors that no longer meet the expectations of the likely next buyer.",
          "Aircraft offered without a recent borescope, or with open discrepancies from the last inspection.",
          "Asking prices anchored to replacement cost rather than the last comparable closing.",
        ],
      },
      {
        heading: "Ultra-long-range and heavy jets",
        paragraphs: [
          "G650ER, Global 7500, Global 6500, G600, and Falcon 8X transactions remain the center of the large-cabin market. Buyers at this level are often replacing an existing aircraft, and they will wait for the right serial rather than stretch for a compromised one. New deliveries of the G700, Global 8000, and, as certification and deliveries allow, the Falcon 10X, give replacement buyers an alternative to the pre-owned market. That alternative caps how far pre-owned asking prices can run on older flagships.",
          "G550 and Challenger 650 aircraft continue to offer intercontinental or transcontinental capability at a lower capital cost. Their values are increasingly a function of remaining inspection life and the budget required to modernize avionics and connectivity.",
        ],
      },
      {
        heading: "Super-midsize, midsize, and light jets",
        paragraphs: [
          "Challenger 3500, Praetor 600, Citation Longitude, and Gulfstream G280 aircraft are the practical core of North American corporate flying. Demand is steady, and clean late-model examples still trade with limited negotiation. Midsize aircraft such as the Citation Latitude and Praetor 500 benefit from owners who want a stand-up cabin without a heavy-jet crew structure.",
          "The Phenom 300E, CJ4 Gen2, PC-24, and HondaJet Elite II remain the most active light-jet segments. Charter history is acceptable when it is fully documented; it is not acceptable when cycles, damage, or interior wear are minimized in the offering memorandum.",
        ],
      },
      {
        heading: "Turboprops",
        paragraphs: [
          "PC-12 NGX and King Air 360 aircraft continue to serve owners who need short-field access and a lower hourly cost. The buyer is often an owner-pilot or a family that flies regionally. Values hold when the engine is on program and the aircraft has not been operated carelessly on unimproved strips.",
        ],
      },
      {
        heading: "Implications for 2027",
        paragraphs: [
          "Buyers should define the mission, the annual hours, and the hold period before they tour aircraft. A range planner and an operating-cost model will eliminate more unsuitable aircraft than a week of listings. Sellers should commission a records review and a realistic pricing opinion before the aircraft is shown. The market will still pay for quality. It will no longer pay a premium for presentation alone.",
          "Calder Aviation advises clients on both sides of these transactions. A confidential conversation can begin with the mission, the balance sheet, and the aircraft already under consideration.",
        ],
      },
    ],
  },
  {
    slug: "how-to-buy-a-private-jet",
    title: "How to Buy a Private Jet",
    dek: "A disciplined acquisition sequence, from mission definition through closing, written for principals and family offices.",
    date: "2026-11-04",
    readTime: "12 min",
    kind: "guide",
    sections: [
      {
        paragraphs: [
          "Buying a private jet is a capital transaction with an operating consequence that lasts for years. The aircraft that looks right on a ramp can be the wrong aircraft for the mission, the runway, the crew model, or the balance sheet. A sound purchase follows a sequence. Skipping steps is how buyers inherit other people’s deferred maintenance.",
        ],
      },
      {
        heading: "1. Define the mission before the model",
        paragraphs: [
          "Write down the city pairs that matter, the number of passengers on a typical trip, the baggage, and the runways that cannot be compromised. A New York–London mission and a regional shuttle are different aircraft problems. Range must be judged with reserves, typical winds, and a realistic payload, not with the brochure maximum alone.",
          "Annual hours determine whether charter, a fractional share, or whole ownership is the rational structure. Below roughly 150 to 200 hours, many owners are better served by charter or a carefully chosen share. Above that level, whole ownership can be justified, provided the owner accepts the fixed cost of crew, hangar, insurance, and training.",
        ],
      },
      {
        heading: "2. Set a capital and operating budget",
        paragraphs: [
          "The purchase price is the beginning of the budget. Add pre-buy inspection, legal and escrow fees, sales or use tax where applicable, insurance, crew, hangar, training, management, engine and airframe programs, and a reserve for the first unscheduled event. An operating-cost model should be run at the owner’s expected hours and at a higher utilization, because fixed cost per hour falls only if the aircraft actually flies.",
        ],
      },
      {
        heading: "3. Choose representation",
        paragraphs: [
          "A buyer’s representative works for the purchaser. The representative’s work is to define the search, screen aircraft, interpret records, manage the letter of intent, coordinate the pre-buy, and keep the closing on a controlled path. The seller’s broker represents the seller. Both roles can be professional. They are not the same role.",
        ],
      },
      {
        heading: "4. Screen the market",
        paragraphs: [
          "Public listings are only part of the market. Some aircraft are offered quietly. Screening should eliminate aircraft on year, hours, damage history, program status, registry, and asking price before anyone travels. An offering memorandum is a starting document. It is not diligence.",
        ],
      },
      {
        heading: "5. Letter of intent and escrow",
        paragraphs: [
          "The letter of intent sets price, deposit, inspection rights, delivery conditions, and the treatment of programs and records. It should be specific enough to prevent a later dispute and flexible enough to reflect what the inspection finds. The deposit belongs in escrow, under instructions both parties have signed.",
        ],
      },
      {
        heading: "6. Technical inspection and test flight",
        paragraphs: [
          "The pre-buy is the buyer’s opportunity to see the aircraft as it is. It includes a records review, a physical inspection, borescope inspections of the engines, and a test flight. Discrepancies are then priced, repaired, or accepted. A buyer who waives inspection to win a competitive process is accepting risk that should have been measured.",
        ],
      },
      {
        heading: "7. Closing and entry into service",
        paragraphs: [
          "Closing covers funds, bills of sale, lien releases, registry filings, insurance binders, and program transfers. After closing, the aircraft still needs a crew plan, a maintenance plan, and a first-flight discipline. Ownership begins when the aircraft is ready to fly the mission, not when the wire is sent.",
        ],
      },
      {
        heading: "A note on advice",
        paragraphs: [
          "Tax, legal, and regulatory consequences depend on the buyer’s facts and jurisdiction. Calder Aviation coordinates the acquisition. Tax counsel, aviation counsel, and the owner’s flight department or management company remain essential.",
        ],
      },
    ],
  },
  {
    slug: "pre-buy-inspection-deep-dive",
    title: "Pre-Buy Inspection Deep Dive",
    dek: "What a serious pre-buy covers, why records come first, and how discrepancies should be resolved before closing.",
    date: "2026-10-18",
    readTime: "11 min",
    kind: "guide",
    sections: [
      {
        paragraphs: [
          "A pre-buy inspection is not a formality and it is not a substitute for a maintenance program. It is a structured examination of whether the aircraft being sold is the aircraft described, and whether the cost of bringing it to the agreed delivery condition is acceptable. The quality of the inspection depends on the facility, the scope, and the buyer’s willingness to stop if the facts change.",
        ],
      },
      {
        heading: "Records before metal",
        paragraphs: [
          "The inspection begins in the logbooks. The reviewer should be able to trace airframe, engine, APU, and propeller times; life-limited parts; airworthiness directives; service bulletins; inspection status; and repairs. Gaps are findings. A missing entry is not cured by a seller’s assurance that the work was done.",
          "Damage history deserves its own review. A repaired aircraft can be a sound aircraft. An undisclosed repair is a different matter. The purchase agreement should require disclosure, and the inspection should look for evidence that matches the documents.",
        ],
      },
      {
        heading: "Physical inspection",
        paragraphs: [
          "The physical scope is tailored to the model and the upcoming inspections. Typical items include corrosion, flight controls, landing gear, windows, pressurization, fuel system, cabin safety equipment, and a review of the interior against the specification. The facility should be authorized and experienced on the type. A general inspection at an unfamiliar shop is a false economy.",
        ],
      },
      {
        heading: "Borescope",
        paragraphs: [
          "Engine borescope inspections look at the hot section and other internal areas that a walk-around cannot see. Findings are interpreted against manufacturer limits and the engine program’s standards. A borescope does not replace trend monitoring or a program enrollment review, and it can still change the economics of the purchase in a single afternoon.",
        ],
      },
      {
        heading: "Test flight",
        paragraphs: [
          "The test flight confirms that the aircraft performs as the documents and the inspection suggest. Crew, weather, and a defined profile matter. Discrepancies found in flight — pressurization, avionics, autopilot, cabin systems, unusual vibration — belong on the same list as hangar findings.",
        ],
      },
      {
        heading: "Discrepancy resolution",
        paragraphs: [
          "Not every finding is a reason to abandon the aircraft. Airworthiness items are corrected before delivery. Cosmetic items may be accepted or priced. The buyer and seller agree, in writing, who pays, where the work is done, and what happens to the closing date. A verbal understanding on the hangar floor is not a resolution.",
        ],
      },
      {
        heading: "What the buyer should insist on",
        bullets: [
          "A written inspection scope before the aircraft is inducted.",
          "Access to complete records, including engine-program reports.",
          "The right to reject the aircraft or renegotiate if findings exceed an agreed threshold.",
          "An independent technical advisor who reports to the buyer.",
          "A delivery condition that matches the letter of intent.",
        ],
      },
    ],
  },
  {
    slug: "part-91-vs-part-135",
    title: "Part 91 vs. Part 135 Ownership",
    dek: "How private operation and charter operation differ in control, cost, compliance, and the way an aircraft is used.",
    date: "2026-09-22",
    readTime: "10 min",
    kind: "guide",
    sections: [
      {
        paragraphs: [
          "In the United States, most privately owned business aircraft fly under Federal Aviation Regulations Part 91. Charter operations that carry passengers for compensation generally fly under Part 135. The distinction affects who may be on board, how the crew is trained, how maintenance is organized, and whether the aircraft can earn revenue when the owner is not using it.",
          "This guide is an orientation for owners. It is not legal advice, and operations outside the United States follow their own authorities.",
        ],
      },
      {
        heading: "Part 91: private operation",
        paragraphs: [
          "Part 91 is the framework for private and corporate flying. The owner, or the company that owns the aircraft, controls the schedule. Passengers are typically the owner, employees, or guests, and the flight is not held out to the public for hire. Operating rules are still serious — crew qualifications, maintenance, and flight rules all apply — but the compliance structure is built around private use.",
          "Many owners place a Part 91 aircraft with a management company that supplies crew, maintenance coordination, and hangar. Management does not, by itself, turn a private flight into a charter flight. The purpose of the flight and the compensation arrangement determine the regulatory character.",
        ],
      },
      {
        heading: "Part 135: charter operation",
        paragraphs: [
          "Part 135 applies when the aircraft is operated for compensation or hire under a certificate. The certificate holder is responsible for the operation: crew training and checking, duty time, maintenance programs, and operational control. An owner who wants charter revenue generally places the aircraft with a certificate holder rather than obtaining a certificate personally.",
          "Charter can offset cost. It also changes the aircraft’s life. Cycles accumulate faster, interiors wear, and the owner’s schedule yields to booked trips unless the management agreement protects owner priority. Insurance, tax, and depreciation analysis also change when the aircraft is used in charter.",
        ],
      },
      {
        heading: "Choosing a structure",
        bullets: [
          "If the aircraft exists to serve the owner’s schedule, Part 91 is usually the starting point.",
          "If offsetting cost through charter is a requirement, the owner should underwrite the net result after management fees, commissions, and added maintenance, not the gross charter rate.",
          "Mixed use is possible and common, and it must be structured so that each flight is operated under the correct rules.",
          "Tax treatment, including depreciation, depends on qualified business use and the facts of the operation. Counsel should review the structure before purchase.",
        ],
      },
      {
        heading: "Questions to settle before closing",
        paragraphs: [
          "Who will employ the crew? Where will the aircraft be based? Will the owner fly personally? Is charter contemplated in the first year? Which registry and which operating authority will apply? These questions belong in the acquisition plan, because they affect insurance, staffing, and the aircraft specification itself.",
        ],
      },
    ],
  },
  {
    slug: "engine-and-airframe-programs",
    title: "Understanding Engine and Airframe Maintenance Programs",
    dek: "How hourly programs change risk, cash flow, and resale value — and what to verify before you buy.",
    date: "2026-08-30",
    readTime: "10 min",
    kind: "guide",
    sections: [
      {
        paragraphs: [
          "Business aircraft maintenance is both a safety system and a financial system. Engine programs, APU programs, and airframe parts programs convert unpredictable shop visits into planned hourly or annual costs. They also affect what the next buyer will pay. An aircraft that has been continuously enrolled is easier to underwrite than an aircraft that has not.",
        ],
      },
      {
        heading: "Engine programs",
        paragraphs: [
          "Manufacturers and specialist providers offer programs that cover defined engine maintenance in exchange for an hourly rate, sometimes with a minimum annual charge. Names differ by manufacturer: CorporateCare, OnPoint, MSP, ESP, PowerAdvantage, TAP, and others. Coverage is not identical. Some programs cover scheduled events and a defined set of unscheduled events. Others are narrower. The contract, not the marketing name, defines the coverage.",
          "Enrollment continuity matters. An engine that left a program may require a buy-in inspection and a payment to re-enter. That cost belongs in the purchase analysis. Transfer of a program to a new owner also has conditions, and those conditions should be confirmed before closing.",
        ],
      },
      {
        heading: "APU and airframe programs",
        paragraphs: [
          "Auxiliary power units are often covered separately. Airframe programs, such as parts plans offered by the airframe manufacturer, can reduce the cost of covered components. They do not replace the inspection program, and they do not cover every discrepancy a pre-buy will find. Labor, consumables, and excluded items remain the owner’s cost.",
        ],
      },
      {
        heading: "What to verify",
        bullets: [
          "The exact program name, contract holder, and enrollment date for each engine and the APU.",
          "Whether coverage has been continuous.",
          "Current hourly rates, minimums, and any unpaid balances.",
          "Transfer requirements and estimated transfer cost.",
          "Upcoming engine events and whether the program or the seller is responsible for them at delivery.",
          "Whether the airframe is on a manufacturer parts program or a tracking service such as CAMP.",
        ],
      },
      {
        heading: "Programs and valuation",
        paragraphs: [
          "In the valuation snapshot on this site, program enrollment is one of the adjustments because the market treats it that way. The adjustment is illustrative. A real appraisal reviews the contracts, the engine condition, and the time remaining to the next major event. Two aircraft “on program” can still differ if one contract is current and the other is in arrears.",
        ],
      },
      {
        heading: "Operating without a program",
        paragraphs: [
          "Some owners operate without hourly programs and reserve cash for shop visits. That approach can work with disciplined reserves and excellent technical oversight. It also concentrates risk in the year a hot section or an overhaul comes due. A buyer of an unenrolled aircraft should model that event explicitly rather than assume the seller’s historical cost will continue.",
        ],
      },
    ],
  },
];

export const marketTable = [
  { category: "Ultra Long Range", tone: "Stable to firm on late-model aircraft", days: "90–160", note: "Delivery alternatives cap older flagships" },
  { category: "Heavy", tone: "Selective; inspection status drives price", days: "110–190", note: "Wide dispersion by year and programs" },
  { category: "Super-Midsize", tone: "Steady demand for clean serials", days: "70–130", note: "Cabin and connectivity separate peers" },
  { category: "Midsize", tone: "Balanced", days: "60–120", note: "Records completeness is decisive" },
  { category: "Light", tone: "Active, price-sensitive", days: "45–100", note: "Charter history must be fully documented" },
  { category: "Turboprop", tone: "Firm for late-model program aircraft", days: "50–110", note: "Engine and strip history matter" },
];

export function getInsight(slug: string) {
  return insights.find((article) => article.slug === slug);
}
