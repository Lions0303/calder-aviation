import { InventoryBrowser } from "@/components/InventoryBrowser";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Aircraft Inventory",
  "Representative private jet and turboprop brokerage inventory with filters for category, range, seats, year, hours, and budget.",
  "/inventory",
);

export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="kicker">Inventory</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Aircraft available for discussion</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Representative brokerage inventory. Listings illustrate the aircraft Calder Aviation
        discusses with clients. They are not a live multiple-listing feed, and availability
        is confirmed only through the advisory desk.
      </p>
      <div className="mt-10">
        <InventoryBrowser />
      </div>
    </div>
  );
}
