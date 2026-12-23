import Link from "next/link";
import { getCornerstoneArticles } from "@/lib/cornerstone";
import { insights } from "@/data/insights";
import { pageMetadata } from "@/lib/seo";

/** Older guides consolidated into cornerstone guides; kept live only as redirect pages. */
const CONSOLIDATED_INSIGHT_SLUGS = ["how-to-buy-a-private-jet", "pre-buy-inspection-deep-dive"];

export const metadata = pageMetadata(
  "Market Intelligence",
  "Pre-owned business aviation market outlook, buyer's guides, operating-cost analysis, and acquisition research from Calder Aviation.",
  "/insights",
);

export default function InsightsPage() {
  const report = insights[0];
  const cornerstone = getCornerstoneArticles();
  const earlierGuides = insights
    .slice(1)
    .filter((article) => !CONSOLIDATED_INSIGHT_SLUGS.includes(article.slug));

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="kicker">Insights</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">Market intelligence</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">
        Research for principals and flight departments: the 2027 pre-owned outlook, and
        cornerstone guides on acquisition, cost, ownership structure, inspection, and tax.
      </p>

      <Link href={`/insights/${report.slug}`} className="panel mt-10 block p-8 hover:border-gold">
        <p className="kicker">Market report · {report.readTime}</p>
        <h2 className="mt-3 font-serif text-4xl text-ivory">{report.title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate">{report.dek}</p>
      </Link>

      <div className="mt-12">
        <p className="kicker">Cornerstone guides</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {cornerstone.map((article) => (
            <Link key={article.slug} href={`/insights/${article.slug}`} className="panel block p-6 hover:border-gold">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">
                {article.category} · {article.readTime}
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ivory">{article.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate">{article.metaDescription}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <p className="kicker">Further reading</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {earlierGuides.map((article) => (
            <Link key={article.slug} href={`/insights/${article.slug}`} className="panel block p-6 hover:border-gold">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">Guide · {article.readTime}</p>
              <h2 className="mt-3 font-serif text-3xl text-ivory">{article.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate">{article.dek}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
