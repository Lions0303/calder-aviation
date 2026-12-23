"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, getAircraft } from "@/data/aircraft";
import { inventory, listingModel } from "@/data/inventory";
import { formatNumber, formatUsdCompact } from "@/lib/format";
import type { AircraftCategory } from "@/lib/types";

type SortKey = "price-asc" | "price-desc" | "year-desc" | "hours-asc" | "range-desc";

export function InventoryBrowser() {
  const [category, setCategory] = useState<AircraftCategory | "All">("All");
  const [minRange, setMinRange] = useState(0);
  const [minSeats, setMinSeats] = useState(0);
  const [minYear, setMinYear] = useState(2014);
  const [maxHours, setMaxHours] = useState(5000);
  const [maxBudget, setMaxBudget] = useState(90000000);
  const [sort, setSort] = useState<SortKey>("year-desc");

  const rows = useMemo(() => {
    const filtered = inventory.filter((listing) => {
      const model = listingModel(listing);
      if (category !== "All" && model.category !== category) return false;
      if (model.rangeNm < minRange) return false;
      if (listing.seats < minSeats) return false;
      if (listing.year < minYear) return false;
      if (listing.airframeHours > maxHours) return false;
      if (listing.askingPrice !== null && listing.askingPrice > maxBudget) return false;
      if (listing.askingPrice === null && model.marketValueLow !== undefined && maxBudget < model.marketValueLow) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      const modelA = listingModel(a);
      const modelB = listingModel(b);
      const priceA = a.askingPrice ?? modelA.marketValueHigh ?? 0;
      const priceB = b.askingPrice ?? modelB.marketValueHigh ?? 0;
      if (sort === "price-asc") return priceA - priceB;
      if (sort === "price-desc") return priceB - priceA;
      if (sort === "hours-asc") return a.airframeHours - b.airframeHours;
      if (sort === "range-desc") return modelB.rangeNm - modelA.rangeNm;
      return b.year - a.year;
    });
  }, [category, minRange, minSeats, minYear, maxHours, maxBudget, sort]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="panel h-fit p-5">
        <p className="kicker">Filters</p>
        <div className="mt-5 grid gap-4">
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Category
            <select
              className="field"
              value={category}
              onChange={(event) => setCategory(event.target.value as AircraftCategory | "All")}
            >
              <option>All</option>
              {CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Minimum range: {formatNumber(minRange)} nm
            <input type="range" min={0} max={8000} step={100} value={minRange} onChange={(event) => setMinRange(Number(event.target.value))} />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Minimum cabin seats: {minSeats}
            <input type="range" min={0} max={16} value={minSeats} onChange={(event) => setMinSeats(Number(event.target.value))} />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Minimum year: {minYear}
            <input type="range" min={2014} max={2024} value={minYear} onChange={(event) => setMinYear(Number(event.target.value))} />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Maximum airframe hours: {formatNumber(maxHours)}
            <input type="range" min={500} max={5000} step={50} value={maxHours} onChange={(event) => setMaxHours(Number(event.target.value))} />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Budget up to {formatUsdCompact(maxBudget)}
            <input
              type="range"
              min={5000000}
              max={90000000}
              step={500000}
              value={maxBudget}
              onChange={(event) => setMaxBudget(Number(event.target.value))}
            />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
            Sort
            <select className="field" value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
              <option value="year-desc">Year, newest</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="hours-asc">Hours, low to high</option>
              <option value="range-desc">Range, high to low</option>
            </select>
          </label>
        </div>
      </aside>
      <div>
        <p className="mb-4 text-sm text-slate">
          {rows.length} representative listing{rows.length === 1 ? "" : "s"}
        </p>
        <div className="grid gap-4">
          {rows.map((listing) => {
            const model = getAircraft(listing.modelSlug);
            if (!model) return null;
            return (
              <article key={listing.slug} className="panel grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold">
                    Representative brokerage inventory · {listing.reference}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-ivory">
                    {listing.year} {model.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate">
                    {model.category} · {formatNumber(listing.airframeHours)} hours · {listing.seats} seats ·{" "}
                    {formatNumber(model.rangeNm)} nm · {listing.location}
                  </p>
                </div>
                <div className="md:text-right">
                  <p className="font-serif text-2xl text-gold-bright">
                    {listing.askingPrice ? formatUsdCompact(listing.askingPrice) : "Price on request"}
                  </p>
                  <Link href={`/inventory/${listing.slug}`} className="btn mt-3">
                    View listing
                  </Link>
                </div>
              </article>
            );
          })}
          {rows.length === 0 ? (
            <p className="panel p-6 text-slate">No representative listings match these filters.</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
