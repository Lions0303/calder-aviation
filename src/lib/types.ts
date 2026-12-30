export type AircraftCategory =
  | "Ultra Long Range"
  | "Heavy"
  | "Super-Midsize"
  | "Midsize"
  | "Light"
  | "Very Light"
  | "Turboprop"
  | "Piston";

export type AircraftModel = {
  slug: string;
  name: string;
  manufacturer: string;
  category: AircraftCategory;
  rangeNm: number;
  /** Manufacturer basis for the published range figure. Defaults to "NBAA IFR range". */
  rangeLabel?: string;
  cruiseKtas: number | null;
  highSpeedKtas: number | null;
  maxMach: number | null;
  cabinHeightFt: number | null;
  cabinWidthFt: number | null;
  cabinLengthFt: number | null;
  passengersTypical: number;
  passengersMax: number;
  /** Overrides the "typical · max" passenger display when the manufacturer publishes a single seating figure. */
  seatingLabel?: string;
  baggageCuFt: number | null;
  /** Baggage description used when the manufacturer does not publish a cubic-foot figure. */
  baggageNote?: string;
  engines: string;
  avionics: string;
  /**
   * Cost and market-value inputs are optional. Models without verified cost inputs
   * are left out of the operating-cost, valuation, and cost-comparison figures
   * rather than being given estimated numbers.
   */
  fuelBurnGph?: number;
  maintenanceReservePerHour?: number;
  engineReservePerHour?: number;
  feesPerHour?: number;
  crewAnnual?: number;
  hangarAnnual?: number;
  insuranceAnnual?: number;
  managementAnnual?: number;
  trainingAnnual?: number;
  miscFixedAnnual?: number;
  marketValueLow?: number;
  marketValueHigh?: number;
  yearIntroduced?: number;
  overview: string;
  cabinHighlights: string[];
  acquisitionNotes: string[];
  /** Source note shown under the specifications on the model page. */
  specNote?: string;
  /** Link to the manufacturer publication used for the specifications. */
  specSource?: { url: string; label: string };
  /** True when the model is still in development and not yet in service (no in-service pre-owned aircraft). */
  inDevelopment?: boolean;
};

export type InventoryListing = {
  slug: string;
  reference: string;
  modelSlug: string;
  year: number;
  airframeHours: number;
  landings: number;
  seats: number;
  askingPrice: number | null;
  location: string;
  baseAirport: string;
  engineProgram: string;
  airframeProgram: string;
  avionics: string;
  paintYear: number;
  interiorYear: number;
  cabinLayout: string[];
  highlights: string[];
  status: "Available for discussion" | "Off-market introduction";
};

export type Airport = {
  code: string;
  icao: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
};
