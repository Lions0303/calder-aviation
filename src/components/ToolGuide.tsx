import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import type { ToolGuideContent } from "@/data/toolGuides";

/** Server-rendered explanation, reference table, and FAQ shown below an interactive tool. */
export function ToolGuide({ guide, children }: { guide: ToolGuideContent; children?: ReactNode }) {
  return (
    <div className="mt-16 border-t border-line pt-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <section className="max-w-3xl">
        <h2 className="font-serif text-3xl text-ivory">{guide.heading}</h2>
        {guide.intro.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-base leading-8 text-ivory-muted">{paragraph}</p>
        ))}
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm leading-7 text-ivory-muted">
          {guide.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {guide.method.map((item) => (
          <div key={item.heading} className="mt-8">
            <h3 className="font-serif text-2xl text-ivory">{item.heading}</h3>
            {item.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-7 text-slate">{paragraph}</p>
            ))}
          </div>
        ))}
      </section>
      {children}
      <section className="mt-14 max-w-3xl">
        <h2 className="font-serif text-3xl text-ivory">Frequently asked questions</h2>
        <div className="mt-6 grid gap-6">
          {guide.faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-base text-ivory">{faq.question}</h3>
              <p className="mt-2 text-sm leading-7 text-slate">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <aside className="panel mt-14 p-6">
        <p className="kicker">Confidential advisory desk</p>
        <h2 className="mt-3 font-serif text-3xl text-ivory">
          Move from screening figures to a real aircraft decision
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate">
          Planning tools provide orientation using manufacturer-published figures and illustrative
          inputs. For a confidential buyer mandate, discreet seller valuation, or serial-number
          diligence, contact the Calder Aviation desk or email{" "}
          <a href="mailto:advisory@calderaviation.com" className="text-gold-bright">
            advisory@calderaviation.com
          </a>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className="btn">
            Contact the advisory desk
          </Link>
          <Link href="/market" className="btn-ghost btn">
            Market intelligence hub
          </Link>
          <Link href="/editorial-standards" className="btn-ghost btn">
            Data methodology
          </Link>
        </div>
      </aside>
      <section className="mt-14">
        <h2 className="font-serif text-2xl text-ivory">Related</h2>
        <ul className="mt-4 grid gap-2 text-sm">
          {guide.related.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-gold hover:text-gold-bright">{link.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/about" className="text-gold hover:text-gold-bright">About Calder Aviation</Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
