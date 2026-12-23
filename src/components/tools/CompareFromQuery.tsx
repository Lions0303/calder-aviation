"use client";

import { useSearchParams } from "next/navigation";
import { CompareAircraft } from "@/components/tools/CompareAircraft";
import { getAircraft } from "@/data/aircraft";

export function CompareFromQuery() {
  const searchParams = useSearchParams();
  const requested = (searchParams.get("models") ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter((slug) => getAircraft(slug));
  const initial = requested.length > 0 ? requested.slice(0, 3) : ["gulfstream-g650er", "bombardier-global-7500"];
  return <CompareAircraft initial={initial} />;
}
