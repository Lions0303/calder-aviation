import { ToolJsonLd } from "@/components/ToolJsonLd";
import { TaxDepreciation } from "@/components/tools/TaxDepreciation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Bonus Depreciation and Tax Savings Estimator",
  "Educational model of U.S. business aviation bonus depreciation and a five-year MACRS schedule. Not tax advice.",
  "/tools/tax-depreciation",
);

export default function TaxPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <ToolJsonLd href="/tools/tax-depreciation" />
      <p className="kicker">Tool 05</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Bonus depreciation estimator</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Model purchase price, business-use percentage, marginal tax rate, and placed-in-service
        year. The output is an educational illustration of Year 1 and five-year depreciation.
        It is not tax advice.
      </p>
      <div className="mt-10">
        <TaxDepreciation />
      </div>
    </div>
  );
}
