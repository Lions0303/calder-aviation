export type AircraftCategory =
  | "Ultra Long Range"
  | "Heavy"
  | "Super-Midsize"
  | "Midsize"
  | "Light"
  | "Turboprop";

export type AircraftModel = {
  slug: string;
  name: string;
  manufacturer: string;
  category: AircraftCategory;
  rangeNm: number;
  cruiseKtas: number;
  highSpeedKtas: number;
  maxMach: number | null;
  cabinHeightFt: number;
  cabinWidthFt: number;
  cabinLengthFt: number;
  passengersTypical: number;
  passengersMax: number;
  baggageCuFt: number;
  engines: string;
  avionics: string;
  fuelBurnGph: number;
  maintenanceReservePerHour: number;
  engineReservePerHour: number;
  feesPerHour: number;
  crewAnnual: number;
  hangarAnnual: number;
  insuranceAnnual: number;
  managementAnnual: number;
  trainingAnnual: number;
  miscFixedAnnual: number;
  marketValueLow: number;
  marketValueHigh: number;
  yearIntroduced: number;
  overview: string;
  cabinHighlights: string[];
  acquisitionNotes: string[];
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
