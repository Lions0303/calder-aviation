"use client";

import { FormEvent, useState } from "react";

type InquiryFormProps = {
  defaultInterest?: string;
  aircraftHint?: string;
  submitLabel?: string;
};

const DESK_EMAIL = "advisory@calderaviation.com";

export function InquiryForm({
  defaultInterest = "Acquisition",
  aircraftHint = "",
  submitLabel = "Submit confidential inquiry",
}: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");
  const [mailtoHref, setMailtoHref] = useState(`mailto:${DESK_EMAIL}`);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    const nextReference = `CA-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
    const subject = `Calder Aviation inquiry ${nextReference}`;
    const body = [
      `Reference: ${nextReference}`,
      `Name: ${String(data.get("name") ?? "")}`,
      `Email: ${String(data.get("email") ?? "")}`,
      `Telephone: ${String(data.get("phone") ?? "")}`,
      `Interest: ${String(data.get("interest") ?? "")}`,
      `Aircraft or mission: ${String(data.get("aircraft") ?? "")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    setReference(nextReference);
    setMailtoHref(`mailto:${DESK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="panel p-6" role="status">
        <p className="kicker">Inquiry prepared</p>
        <h3 className="mt-3 font-serif text-3xl text-ivory">Your brief is ready.</h3>
        <p className="mt-3 text-sm leading-7 text-slate">
          Reference {reference}. This static site does not transmit the form to a server.
          Send the brief to the advisory desk, or write directly if you prefer.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="btn" href={mailtoHref}>
            Email {DESK_EMAIL}
          </a>
          <button type="button" className="btn-ghost btn" onClick={() => setSubmitted(false)}>
            Prepare another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="panel grid gap-4 p-6" onSubmit={onSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Name
          <input className="field" name="name" required autoComplete="name" />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Email
          <input className="field" name="email" type="email" required autoComplete="email" />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Telephone
          <input className="field" name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
          Interest
          <select className="field" name="interest" defaultValue={defaultInterest}>
            <option>Acquisition</option>
            <option>Sale</option>
            <option>Fleet advisory</option>
            <option>Valuation</option>
            <option>Inventory inquiry</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
        Aircraft or mission
        <input className="field" name="aircraft" defaultValue={aircraftHint} />
      </label>
      <label className="grid gap-2 text-xs uppercase tracking-[0.14em] text-slate">
        Brief
        <textarea className="field min-h-32" name="message" required />
      </label>
      <label className="flex items-start gap-3 text-sm leading-6 text-slate">
        <input className="mt-1" type="checkbox" required />
        I understand this inquiry is confidential and that figures on this site are illustrative until confirmed by the advisory desk.
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn justify-self-start" type="submit">
          {submitLabel}
        </button>
        <a className="text-sm text-gold-bright underline decoration-gold/40 underline-offset-4" href={`mailto:${DESK_EMAIL}`}>
          Or email {DESK_EMAIL}
        </a>
      </div>
    </form>
  );
}
