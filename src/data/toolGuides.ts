export type ToolFaq = { question: string; answer: string };

export type ToolGuideContent = {
  heading: string;
  intro: string[];
  steps: string[];
  method: { heading: string; paragraphs: string[] }[];
  faqs: ToolFaq[];
  related: { href: string; label: string }[];
};

export const rangePlannerGuide: ToolGuideContent = {
  heading: "How the range and mission planner works",
  intro: [
    "The planner answers one question: can a given aircraft cover the distance between two airports without a fuel stop, on its published range? It is a first filter for a buyer's shortlist, not a flight plan.",
  ],
  steps: [
    "Choose an origin and a destination airport.",
    "Read the great-circle distance in nautical miles.",
    "Review the aircraft listed, shortest published range first, with the margin each one has over the sector.",
    "Treat any aircraft marked Tight with care. Its margin is under 8 percent of the sector distance.",
    "Open the model page to check the basis for its published range, then discuss your real passenger loads and seasons with a qualified operator.",
  ],
  method: [
    {
      heading: "What the planner measures",
      paragraphs: [
        "Distance is the great-circle track between the two airports. An aircraft is listed when its published range is equal to or greater than that distance. Estimated flight time divides the distance by the published cruise speed and adds about 20 minutes for climb and descent.",
      ],
    },
    {
      heading: "What it leaves out",
      paragraphs: [
        "Headwinds, airway routing, passenger and baggage load, temperature, runway length, and alternate requirements all reduce usable range. A westbound winter crossing can need noticeably more margin than the same city pair flown eastbound. Final planning belongs with a qualified flight crew.",
      ],
    },
  ],
  faqs: [
    {
      question: "How does the range planner decide which aircraft can fly nonstop?",
      answer:
        "It compares the great-circle distance between the two airports with each aircraft's published range. If the published range is at least the distance, the aircraft is listed along with its margin in nautical miles.",
    },
    {
      question: "What does NBAA IFR range mean?",
      answer:
        "NBAA IFR range is a published planning range that includes fuel reserves consistent with instrument flight rules under the manufacturer's stated assumptions, such as passenger load, cruise profile, and no wind.",
    },
    {
      question: "Can I compare jet range and piston range directly?",
      answer:
        "Not exactly. Jet figures generally follow NBAA IFR publications, while piston and some very light jet figures follow the manufacturer's own basis, which may not include the same reserves. Each model page states the basis for its figure.",
    },
    {
      question: "Why might an aircraft on the list still need a fuel stop?",
      answer:
        "Published range assumes stated conditions. Headwinds, a full cabin, heavy baggage, routing around weather or airspace, and short or hot runways can use up a small margin. An aircraft marked Tight has a margin under 8 percent of the sector.",
    },
    {
      question: "Does the planner replace a flight plan?",
      answer:
        "No. It is an orientation tool for aircraft selection. A qualified flight crew or dispatcher must plan the actual flight using current winds, weather, weights, and airport data.",
    },
  ],
  related: [
    { href: "/insights/private-jet-range-explained", label: "Private jet range explained" },
    { href: "/routes", label: "All route guides" },
    { href: "/tools/compare", label: "Aircraft comparison tool" },
    { href: "/aircraft", label: "Aircraft directory" },
  ],
};

export const operatingCostGuide: ToolGuideContent = {
  heading: "How the operating cost calculator works",
  intro: [
    "The calculator splits an ownership budget into two parts: costs that rise with every hour flown, and costs you carry whether the aircraft flies or not. Seeing them apart shows how strongly annual use changes the cost of each flight hour.",
    "The results are illustrative planning figures. They are not quotes, and they are not drawn from Calder Aviation transactions.",
  ],
  steps: [
    "Choose an aircraft from the list.",
    "Set the hours you expect to fly each year.",
    "Enter the fuel price per gallon you actually expect to pay at your base and usual destinations.",
    "Pick the staffing tier closest to your plan: owner-supported, managed, or a dedicated flight department.",
    "Compare the total annual budget and cost per flight hour, then repeat with lower and higher annual hours.",
  ],
  method: [
    {
      heading: "Variable costs",
      paragraphs: [
        "Hourly variable cost adds fuel, an airframe maintenance reserve, an engine reserve, and an allowance for landing, handling, and similar fees. Multiplying by annual hours gives the annual variable cost.",
      ],
    },
    {
      heading: "Fixed costs",
      paragraphs: [
        "Annual fixed cost adds crew, hangar, insurance, management, training, and miscellaneous items such as subscriptions. The staffing tier adjusts crew, hangar, management, and training. It does not change insurance.",
      ],
    },
    {
      heading: "What is excluded",
      paragraphs: [
        "Purchase price, financing, depreciation in market value, tax, refurbishment, and major unscheduled maintenance are not included. Models without verified cost inputs are left out of the calculator rather than given an estimate.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the difference between fixed and variable aircraft costs?",
      answer:
        "Variable costs rise with each hour flown, such as fuel, maintenance reserves, engine reserves, and landing or handling fees. Fixed costs are carried even when the aircraft sits, such as crew salaries, hangar, insurance, management, and training.",
    },
    {
      question: "Why does cost per flight hour fall as annual hours rise?",
      answer:
        "Fixed costs are spread over more hours. The variable cost of each hour stays about the same, but each hour carries a smaller share of crew, hangar, insurance, and management.",
    },
    {
      question: "Does the calculator include the purchase price or loan payments?",
      answer:
        "No. It covers operating and ownership running costs only. Purchase price, financing, tax, and change in market value need to be reviewed separately.",
    },
    {
      question: "Why are some aircraft missing from the calculator?",
      answer:
        "Calder Aviation only includes models with a complete set of cost inputs. Models without them still have a page in the aircraft directory, but no cost estimate is shown.",
    },
    {
      question: "How do I turn this into a real budget?",
      answer:
        "Ask for current written quotes for insurance, hangar, crew, management, and engine or airframe programs for the specific aircraft and base, then replace the planning figures with those quotes. An aviation tax advisor should review the tax side.",
    },
  ],
  related: [
    { href: "/insights/private-jet-operating-costs-by-class-2027", label: "Private jet operating costs by class" },
    { href: "/insights/engine-and-airframe-programs", label: "Engine and airframe programs" },
    { href: "/tools/ownership-breakeven", label: "Ownership break-even tool" },
    { href: "/insights/aircraft-management-vs-in-house-flight-department", label: "Aircraft management vs in-house flight department" },
  ],
};

export const compareGuide: ToolGuideContent = {
  heading: "How to compare aircraft side by side",
  intro: [
    "The comparison tool places up to three aircraft next to each other on range, cruise speed, cabin size, and seating. It is most useful once you know the trip you fly most often, because the longer-range or larger aircraft is not automatically the better fit.",
  ],
  steps: [
    "Pick two aircraft you are considering, and add a third if you want a reference point.",
    "Check range against your longest regular trip, not your longest imaginable one.",
    "Compare cabin height, width, and length for the time your passengers will actually spend on board.",
    "Read the model pages for the stated basis of each figure.",
    "Narrow to one or two models, then compare specific aircraft on hours, programs, records, and inspection status.",
  ],
  method: [
    {
      heading: "Where the figures come from",
      paragraphs: [
        "Range, speed, cabin, and seating are published manufacturer figures. When a figure is not published, the tool says so and does not estimate. Any cost or value shown in the interactive tool is an illustrative planning figure, not an appraisal or an offer.",
      ],
    },
    {
      heading: "What a specification table cannot show",
      paragraphs: [
        "Two aircraft of the same model can differ widely in condition, maintenance status, engine program enrollment, avionics, and interior. Once the model is chosen, the pre-buy inspection and the records review matter more than the brochure.",
      ],
    },
  ],
  faqs: [
    {
      question: "How many aircraft can I compare at once?",
      answer: "Up to three. The bars on each line show relative size within the set you selected.",
    },
    {
      question: "Where do the specifications come from?",
      answer:
        "They are published manufacturer figures for range, speed, cabin, and seating. Each model page notes the basis for its range figure. If a figure is not published, the tool shows Not published.",
    },
    {
      question: "Can I compare aircraft from different classes?",
      answer:
        "Yes. A midsize and a super-midsize jet, or a turboprop and a light jet, can be compared directly. Check the range basis first, because piston and some very light jet figures use different assumptions from NBAA IFR figures.",
    },
    {
      question: "What should I compare after choosing a model?",
      answer:
        "Compare individual aircraft: total time and landings, maintenance and inspection status, engine and airframe program enrollment, damage history, logbook completeness, avionics, and paint and interior condition.",
    },
    {
      question: "Does the tool include aircraft that are not in service yet?",
      answer:
        "Yes, and they are labeled. An aircraft still in development has no in-service pre-owned examples, and its published figures can change before it enters service.",
    },
  ],
  related: [
    { href: "/compare", label: "All head-to-head comparisons" },
    { href: "/tools/range-planner", label: "Range and mission planner" },
    { href: "/insights/aircraft-pre-buy-inspection-checklist-and-red-flags", label: "Pre-buy inspection checklist and red flags" },
    { href: "/contact", label: "Discuss a shortlist" },
  ],
};

export const valuationGuide: ToolGuideContent = {
  heading: "How the valuation snapshot works",
  intro: [
    "This tool covers all 44 aircraft models in the Calder Aviation directory. For in-service models with a published reference band, it produces an illustrative screening range adjusted for model year, total airframe hours, engine-program enrollment, and paint and interior condition.",
    "For piston aircraft, very light jets, newer models without an automated band, or aircraft still in development, the tool routes directly to a confidential desk review rather than displaying an unsupported estimate.",
  ],
  steps: [
    "Select any of the 44 aircraft models in the directory.",
    "Enter the model year and total airframe hours.",
    "Choose the current engine-program status and paint and interior condition.",
    "Review the illustrative screening band (when published) or submit serial details for a confidential desk appraisal.",
  ],
  method: [
    {
      heading: "What moves value beyond a screening range",
      paragraphs: [
        "Two aircraft of the same model and year can transact well outside any automated band. Upcoming heavy calendar inspections, landing-gear overhauls, avionics compliance, Wi-Fi upgrades, damage history, and logbook continuity often move real market value more than total hours alone.",
        "Engine and APU program enrollment (such as JSSI, MSP, PowerAdvantage, or OEM equivalents) also matters to both buyers and lenders because it converts large unscheduled overhaul exposure into predictable hourly reserves.",
      ],
    },
    {
      heading: "Screening range vs. confidential desk appraisal",
      paragraphs: [
        "The online snapshot is an educational screening tool, not a formal appraisal, bid, or offer. A confidential desk review incorporates maintenance tracking status, spec sheets, photographs, and recent comparable transactions before recommending an asking price or offer strategy.",
      ],
    },
  ],
  faqs: [
    {
      question: "Which aircraft models are included in the valuation tool?",
      answer:
        "All 44 models in the Calder Aviation directory can be selected, spanning piston aircraft, turboprops, very light jets, light jets, midsize, super-midsize, large-cabin, and ultra-long-range jets. In-service models with a published reference band display an illustrative range; other models route directly to a confidential desk review.",
    },
    {
      question: "Why do some models say confidential desk review required instead of showing a number?",
      answer:
        "Calder does not publish automated estimates where serial-specific equipment, avionics packages, or limited public comparables would make a generic range misleading, or where an aircraft is still in development. Requesting a desk review gives you a serial-specific assessment.",
    },
    {
      question: "How much does engine program enrollment affect resale value?",
      answer:
        "Full enrollment on an OEM or third-party hourly engine program typically broadens the buyer pool, simplifies financing, and reduces pre-buy negotiation friction compared with un-enrolled engines approaching hot-section or overhaul intervals.",
    },
    {
      question: "What records should I prepare before requesting a confidential appraisal?",
      answer:
        "Gather the current maintenance tracking status report (such as CAMP or equivalent), airframe and engine logbook summaries, equipment and avionics list, paint and interior dates, and any damage or major repair history.",
    },
    {
      question: "Is the online snapshot a formal aircraft appraisal?",
      answer:
        "No. It is an illustrative screening band for initial planning. Formal valuation for a sale, acquisition, financing, or tax reporting requires a records review and comparable market analysis.",
    },
  ],
  related: [
    { href: "/insights/how-to-sell-an-aircraft-for-maximum-value", label: "How to sell an aircraft for maximum value" },
    { href: "/insights/how-to-buy-a-private-jet-complete-guide", label: "How to buy a private jet: complete guide" },
    { href: "/insights/aircraft-records-and-logbooks-guide", label: "Aircraft records and logbooks guide" },
    { href: "/tools/operating-cost", label: "Operating cost calculator" },
  ],
};
