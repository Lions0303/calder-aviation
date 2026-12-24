import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { aircraftModels, hourlyDoc, planningSpeedKtas } from "@/data/aircraft";
import { aircraftClasses, getAircraftClass } from "@/data/aircraftClasses";
import { formatFeet, formatNumber, formatUsd } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return aircraftClasses.map((item) => ({ class: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ class: string }> }) {
  const { class: classSlug } = await params;
  const item = getAircraftClass(classSlug);
  if (!item) return {};
  const path = `/aircraft/class/${item.slug}`;
  return {
    title: { absolute: item.titleTag },
    description: item.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: item.titleTag,
      description: item.metaDescription,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: item.titleTag,
      description: item.metaDescription,
    },
  };
}

export default async function AircraftClassPage({ params }: { params: Promise<{ class: string }> }) {
  const { class: classSlug } = await params;
  const item = getAircraftClass(classSlug);
  if (!item) notFound();

  const models = item.category ? aircraftModels.filter((model) => model.category === item.category) : [];
  const pageUrl = `${SITE_URL}/aircraft/class/${item.slug}/`;
  const adjacent = item.adjacent
    .map((slug) => getAircraftClass(slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const graph: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: item.h1,
      description: item.metaDescription,
      url: pageUrl,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Aircraft", item: `${SITE_URL}/aircraft/` },
        { "@type": "ListItem", position: 3, name: item.name, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: item.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  if (models.length > 0) {
    graph.splice(1, 0, {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${item.name} in the Calder aircraft directory`,
      itemListElement: models.map((model, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: model.name,
        url: `${SITE_URL}/aircraft/${model.slug}/`,
      })),
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <JsonLd data={graph} />
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-slate">
        <Link href="/" className="hover:text-gold-bright">Home</Link>
        <span className="px-2">/</span>
        <Link href="/aircraft" className="hover:text-gold-bright">Aircraft</Link>
        <span className="px-2">/</span>
        <span className="text-gold">{item.name}</span>
      </nav>
      <p className="kicker mt-6">Aircraft class</p>
      <h1 className="mt-3 font-serif text-5xl text-ivory">{item.h1}</h1>
      {item.intro.map((paragraph) => (
        <p key={paragraph} className="mt-5 max-w-3xl text-base leading-8 text-ivory-muted">
          {paragraph}
        </p>
      ))}

      <nav aria-label="Aircraft classes" className="mt-8 flex flex-wrap gap-2">
        {aircraftClasses.map((entry) => (
          <Link
            key={entry.slug}
            href={`/aircraft/class/${entry.slug}`}
            aria-current={entry.slug === item.slug ? "page" : undefined}
            className={`border px-3 py-2 text-xs uppercase tracking-[0.14em] ${
              entry.slug === item.slug
                ? "border-gold text-gold-bright"
                : "border-line text-ivory-muted hover:border-gold hover:text-ivory"
            }`}
          >
            {entry.name}
          </Link>
        ))}
      </nav>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {item.mission.map((section) => (
          <section key={section.heading} className="panel p-6">
            <h2 className="font-serif text-3xl text-ivory">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-sm leading-7 text-ivory-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Who this class fits</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
            {item.fits.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </section>
        <section className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Tradeoffs to weigh</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
            {item.tradeoffs.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">
          {models.length > 0 ? `${item.name} in the directory` : `Models in the ${item.name.toLowerCase()} class`}
        </h2>
        {models.length > 0 ? (
          <>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
              Manufacturer-published typical performance from the Calder aircraft directory. Actual aircraft vary by
              completion, weight, and condition.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {models.map((model) => (
                <Link
                  key={model.slug}
                  href={`/aircraft/${model.slug}`}
                  className="panel block p-5 hover:border-gold"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-gold">{model.manufacturer}</p>
                  <h3 className="mt-2 font-serif text-3xl text-ivory">{model.name}</h3>
                  {model.inDevelopment ? (
                    <p className="mt-2 text-xs uppercase tracking-[0.14em] text-gold-bright">In development</p>
                  ) : null}
                  {item.modelNotes[model.slug] ? (
                    <p className="mt-3 text-sm leading-7 text-ivory-muted">{item.modelNotes[model.slug]}</p>
                  ) : null}
                  <p className="mt-3 text-sm text-slate">
                    {formatNumber(model.rangeNm)} nm
                    {planningSpeedKtas(model) !== null ? ` · ${formatNumber(planningSpeedKtas(model)!)} kt` : ""}
                    {model.seatingLabel ? ` · ${model.seatingLabel}` : ` · ${model.passengersTypical} typical seats`}
                    {model.cabinHeightFt !== null ? ` · cabin ${formatFeet(model.cabinHeightFt)} high` : ""}
                    {!model.inDevelopment && hourlyDoc(model) !== null ? ` · hourly DOC ${formatUsd(hourlyDoc(model)!)}` : ""}
                  </p>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="panel mt-6 p-6">
            <p className="text-sm leading-7 text-ivory-muted">{item.noModelsNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/aircraft" className="btn">
                Browse the aircraft directory
              </Link>
              <Link href="/aircraft/class/light-jets" className="btn-ghost btn">
                Compare light jets
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Pre-buy focus for buyers and sellers</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
            {item.buyerChecks.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-7 text-slate">
            Use the{" "}
            <Link href="/tools/pre-buy-checklist" className="text-gold-bright">
              pre-buy checklist
            </Link>{" "}
            to organize the review, and read the{" "}
            <Link href="/insights/aircraft-records-and-logbooks-guide" className="text-gold-bright">
              aircraft records and logbooks guide
            </Link>
            .
          </p>
        </div>
        <div className="panel p-6">
          <h2 className="font-serif text-3xl text-ivory">Tools and related reading</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7">
            {item.related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-gold-bright hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {adjacent.length > 0 ? (
            <p className="mt-5 text-sm leading-7 text-slate">
              Nearby classes:{" "}
              {adjacent.map((entry, index) => (
                <span key={entry.slug}>
                  {index > 0 ? " · " : ""}
                  <Link href={`/aircraft/class/${entry.slug}`} className="text-gold-bright">
                    {entry.name}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-4xl text-ivory">Frequently asked questions</h2>
        <div className="mt-6 grid gap-4">
          {item.faqs.map((faq) => (
            <div key={faq.question} className="panel p-6">
              <h3 className="font-serif text-2xl text-ivory">{faq.question}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory-muted">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="panel mt-14 p-6">
        <p className="kicker">Calder Aviation Advisory</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">Match the aircraft to the mission.</h2>
        <p className="mt-3 text-sm leading-7 text-slate">
          Buying or selling in this class? Start with the range planner, then contact the Calder Aviation desk or email{" "}
          <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">
            advisory@calderaviation.com
          </a>{" "}
          for a confidential review.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/tools/range-planner" className="btn">
            Range planner
          </Link>
          <Link href="/contact" className="btn-ghost btn">
            Contact the desk
          </Link>
        </div>
      </aside>
    </div>
  );
}
