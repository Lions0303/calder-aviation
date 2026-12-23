"use client";

import { useSearchParams } from "next/navigation";
import { OperatingCost } from "@/components/tools/OperatingCost";
import { getAircraft } from "@/data/aircraft";

export function OperatingCostFromQuery() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("model") ?? "";
  const initialSlug = getAircraft(slug)?.slug ?? "gulfstream-g650er";
  return <OperatingCost initialSlug={initialSlug} />;
}
