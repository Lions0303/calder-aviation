import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MarkdownArticle } from "@/components/MarkdownArticle";
import { getInsight, insights, marketTable } from "@/data/insights";
import { getCornerstone, getCornerstoneArticles } from "@/lib/cornerstone";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Older guides consolidated into newer cornerstone guides.
 * GitHub Pages cannot issue server redirects, so each old URL renders a
 * noindex, follow page whose canonical points to the replacement guide,
 * with an immediate meta refresh and a visible fallback link.
 */
const CONSOLIDATED_GUIDES: Record<string, { target: string; targetTitle: string }> = {
  "how-to-buy-a-private-jet": {
    target: "how-to-buy-a-private-jet-complete-guide",
    targetTitle: "How to Buy a Private Jet: Complete Guide",
  },
  "pre-buy-inspection-deep-dive": {
    target: "aircraft-pre-buy-inspection-checklist-and-red-flags",
    targetTitle: "Aircraft Pre-Buy Inspection Checklist and Red Flags",
  },
};


const HOWTO_GUIDE_SLUGS = new Set([
  "how-to-buy-a-private-jet-complete-guide",
  "how-to-sell-an-aircraft-for-maximum-value",
  "aircraft-pre-buy-inspection-checklist-and-red-flags",
  "aircraft-escrow-and-title-process",
]);

function extractHowToSteps(body: string, slug: string): { name: string; text: string; url: string }[] {
  const lines = body.split(/\r?\n/);
  const steps: { name: string; text: string; url: string }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const m = line.match(/^#{2,3}\s+(?:Step\s+)?(\d+)[.:]\s+(.+)$/i);
    if (!m) continue;
    const rawName = m[2].trim();
    const id = line
      .replace(/^#{2,3}\s+/, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    // Grab first non-empty paragraph line after heading as step summary
    let summary = rawName;
    for (let j = i + 1; j < Math.min(i + 8, lines.length); j++) {
      const p = lines[j].trim();
      if (!p || p.startsWith("#") || p.startsWith(">") || p.startsWith("|")) continue;
      summary = p.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/^[-*]\s+/, "");
      break;
    }
    steps.push({ name: rawName, text: summary, url: `${SITE_URL}/insights/${slug}/#${id}` });
  }
  return steps;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...insights.map((article) => ({ slug: article.slug })),
    ...getCornerstoneArticles().map((article) => ({ slug: article.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const consolidated = CONSOLIDATED_GUIDES[slug];
  if (consolidated) {
    const targetPath = `/insights/${consolidated.target}/`;
    return {
      title: { absolute: `${consolidated.targetTitle} · ${SITE_NAME}` },
      description: `This guide has moved to ${consolidated.targetTitle}.`,
      alternates: { canonical: targetPath },
      robots: { index: false, follow: true },
    };
  }
  const cornerstone = getCornerstone(slug);
  if (cornerstone) {
    return {
      title: { absolute: cornerstone.titleTag },
      description: cornerstone.metaDescription,
      alternates: { canonical: `/insights/${cornerstone.slug}` },
      openGraph: {
        title: cornerstone.titleTag,
        description: cornerstone.metaDescription,
        url: `/insights/${cornerstone.slug}`,
        siteName: SITE_NAME,
        type: "article",
        locale: "en_US",
      },
      twitter: {
        card: "summary_large_image",
        title: cornerstone.titleTag,
        description: cornerstone.metaDescription,
      },
    };
  }
  const article = getInsight(slug);
  if (!article) return pageMetadata("Insight", "Market intelligence.", "/insights");
  return pageMetadata(article.title, article.dek, `/insights/${article.slug}`);
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const consolidated = CONSOLIDATED_GUIDES[slug];
  if (consolidated) {
    const targetPath = `/insights/${consolidated.target}/`;
    return (
      <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
        <meta httpEquiv="refresh" content={`0; url=${targetPath}`} />
        <p className="kicker">Guide moved</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-ivory">This guide has moved</h1>
        <p className="mt-5 text-lg leading-8 text-ivory-muted">
          This article has been consolidated into our current guide. You will be redirected automatically.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={targetPath} className="btn">
            Continue to {consolidated.targetTitle}
          </Link>
          <Link href="/insights" className="btn-ghost btn">
            All insights
          </Link>
        </div>
      </div>
    );
  }
  const cornerstone = getCornerstone(slug);
  if (cornerstone) {
    const howToSteps = HOWTO_GUIDE_SLUGS.has(cornerstone.slug)
      ? extractHowToSteps(cornerstone.body, cornerstone.slug)
      : [];
    const howToNode =
      howToSteps.length > 0
        ? [
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: cornerstone.title,
              description: cornerstone.metaDescription,
              step: howToSteps.map((s, idx) => ({
                "@type": "HowToStep",
                position: idx + 1,
                name: s.name,
                text: s.text,
                url: s.url,
              })),
            },
          ]
        : [];
    return (
      <article className="mx-auto min-w-0 max-w-6xl px-5 py-14 lg:px-8">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: cornerstone.title,
              description: cornerstone.metaDescription,
              datePublished: "2026-12-01",
              dateModified: "2026-12-23",
              author: { "@type": "Organization", name: SITE_NAME },
              publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
              mainEntityOfPage: `${SITE_URL}/insights/${cornerstone.slug}`,
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights/` },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: cornerstone.title,
                  item: `${SITE_URL}/insights/${cornerstone.slug}/`,
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: cornerstone.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
            ...howToNode,
          ]}
        />
        <p className="kicker">
          {cornerstone.category} · Updated {cornerstone.updated} · {cornerstone.readTime}
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-ivory">{cornerstone.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-ivory-muted">{cornerstone.metaDescription}</p>

        <div className="mt-10 grid min-w-0 gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Table of contents" className="panel h-fit min-w-0 p-5 lg:sticky lg:top-24">
            <p className="kicker">Contents</p>
            <ol className="mt-4 space-y-2 text-sm leading-6 text-ivory-muted">
              {cornerstone.headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`} className="hover:text-gold-bright">
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="min-w-0">
            <MarkdownArticle markdown={cornerstone.body} />
            {cornerstone.slug === "private-jet-operating-costs-by-class-2027" ? (
              <p className="mt-6 text-sm leading-7 text-slate">
                The lettered cells in the annual budget table are placeholders for the arithmetic.
                They are not sourced market figures. Use the operating cost calculator for model-level planning numbers.
              </p>
            ) : null}
            {cornerstone.slug === "business-aviation-bonus-depreciation-tax-guide" ? (
              <p className="mt-6 text-sm leading-7 text-slate">
                This tax guide is informational only. It is not tax advice, a tax opinion, or a substitute for a qualified aviation tax advisor.
              </p>
            ) : null}
            {cornerstone.slug === "gulfstream-g650er-vs-bombardier-global-7500-buyers-comparison" ? (
              <p className="mt-6 text-sm leading-7 text-slate">
                Cabin dimensions in this comparison follow commonly cited published figures, which can differ by measurement basis.
                The Calder aircraft directory uses Gulfstream finished-cabin dimensions for the G650ER: 6 ft 3 in high and 8 ft 2 in wide.
                See the{" "}
                <Link href="/aircraft/gulfstream-g650er" className="text-gold-bright">
                  G650ER
                </Link>{" "}
                and{" "}
                <Link href="/aircraft/bombardier-global-7500" className="text-gold-bright">
                  Global 7500
                </Link>{" "}
                model pages, and current representative listings in{" "}
                <Link href="/inventory" className="text-gold-bright">
                  inventory
                </Link>
                .
              </p>
            ) : null}
            <aside className="panel mt-10 p-6">
              <p className="kicker">Calder Aviation Advisory</p>
              <h2 className="mt-3 font-serif text-3xl text-ivory">Take the next step with the desk.</h2>
              <p className="mt-3 text-sm leading-7 text-slate">
                Use the related planning tool, then speak with Calder Aviation if the decision needs a confidential review.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={cornerstone.toolHref} className="btn">
                  {cornerstone.toolLabel}
                </Link>
                <Link href="/contact" className="btn-ghost btn">
                  Contact the desk
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    );
  }

  const article = getInsight(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.dek,
          datePublished: article.date,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/insights/${article.slug}`,
        }}
      />
      <p className="kicker">
        {article.kind === "report" ? "Market report" : "Guide"} · {article.date} · {article.readTime}
      </p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ivory">{article.title}</h1>
      <p className="mt-5 text-lg leading-8 text-ivory-muted">{article.dek}</p>
      <div className="prose-calder mt-10">
        {article.sections.map((section, index) => (
          <section key={`${article.slug}-${index}`}>
            {section.heading ? <h2>{section.heading}</h2> : null}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
            {article.kind === "report" && section.heading === "Indicative conditions by category" ? (
              <>
                <p className="text-xs uppercase tracking-[0.14em] text-slate md:hidden">Scroll sideways for days on market and notes</p>
                <div className="my-6 overflow-x-auto panel">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-b border-line text-xs uppercase tracking-[0.14em] text-gold">
                      <tr>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Pricing tone</th>
                        <th className="px-4 py-3 font-medium">Days on market</th>
                        <th className="px-4 py-3 font-medium">Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {marketTable.map((row) => (
                        <tr key={row.category} className="border-b border-line/70">
                          <td className="px-4 py-3 text-ivory">{row.category}</td>
                          <td className="px-4 py-3 text-slate">{row.tone}</td>
                          <td className="px-4 py-3 text-slate">{row.days}</td>
                          <td className="px-4 py-3 text-slate">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : null}
          </section>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/insights" className="btn-ghost btn">
          All insights
        </Link>
        <Link href="/contact" className="btn">
          Discuss with the desk
        </Link>
      </div>
    </article>
  );
}
