"use client";

import { useMemo, useSyncExternalStore } from "react";

const PHASES = [
  {
    name: "Mission & Budget",
    items: [
      "Primary city pairs, passengers, baggage, and runway constraints documented",
      "Annual hours and hold period agreed",
      "Capital budget separated from first-year operating budget",
      "Charter, fractional, and whole-ownership alternatives compared",
    ],
  },
  {
    name: "LOI & Escrow",
    items: [
      "Aircraft identity, price, and delivery condition stated",
      "Deposit amount and escrow agent agreed",
      "Inspection rights and rejection threshold written into the LOI",
      "Program transfer and records delivery dates set",
    ],
  },
  {
    name: "Technical Records & Logbooks",
    items: [
      "Airframe, engine, and APU times reconciled to logbooks",
      "Airworthiness directives and life-limited parts reviewed",
      "Damage history and major repairs matched to documents",
      "Engine and APU program enrollment confirmed as continuous",
    ],
  },
  {
    name: "Physical Pre-Buy & Borescope",
    items: [
      "Inspection facility and written scope approved",
      "Corrosion, gear, flight controls, and pressurization inspected",
      "Engine borescope completed and findings interpreted",
      "Cabin, paint, and safety equipment compared with the specification",
    ],
  },
  {
    name: "Test Flight",
    items: [
      "Test-flight profile agreed",
      "Avionics, autopilot, and pressurization exercised",
      "Cabin systems and unusual indications recorded",
      "Crew observations added to the discrepancy list",
    ],
  },
  {
    name: "Discrepancy Rectification",
    items: [
      "Findings classified as airworthiness, operational, or cosmetic",
      "Repair responsibility and location agreed in writing",
      "Price adjustment or credit documented where work is deferred",
      "Delivery condition reconfirmed after rectification",
    ],
  },
  {
    name: "Closing & FAA/Registry Transfer",
    items: [
      "Lien search and releases confirmed",
      "Bill of sale, funds flow, and insurance binder coordinated",
      "Registration or export filings prepared",
      "Program transfers and entry-into-service plan complete",
    ],
  },
] as const;

const STORAGE_KEY = "calder-prebuy-checklist";
const EMPTY: Record<string, boolean> = {};
const listeners = new Set<() => void>();
let snapshot: Record<string, boolean> = EMPTY;
let loaded = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function readStore(): Record<string, boolean> {
  if (!loaded) {
    loaded = true;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      snapshot = raw ? (JSON.parse(raw) as Record<string, boolean>) : EMPTY;
    } catch {
      snapshot = EMPTY;
    }
  }
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function writeStore(next: Record<string, boolean>) {
  snapshot = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit();
}

export function PreBuyChecklist() {
  const checked = useSyncExternalStore(subscribe, readStore, () => EMPTY);

  const total = PHASES.reduce((sum, phase) => sum + phase.items.length, 0);
  const done = useMemo(
    () => Object.values(checked).filter(Boolean).length,
    [checked],
  );
  const percent = Math.round((done / total) * 100);

  function toggle(id: string) {
    const current = readStore();
    writeStore({ ...current, [id]: !current[id] });
  }

  function exportSummary() {
    const lines = [
      "Calder Aviation Pre-Buy Inspection & Acquisition Checklist",
      `Progress: ${done} of ${total} (${percent}%)`,
      "",
    ];
    for (const phase of PHASES) {
      lines.push(phase.name);
      phase.items.forEach((item, index) => {
        const id = `${phase.name}-${index}`;
        lines.push(`- [${checked[id] ? "x" : " "}] ${item}`);
      });
      lines.push("");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "calder-prebuy-checklist.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6">
      <div className="panel flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="kicker">Completion</p>
          <p className="mt-2 font-serif text-4xl text-ivory">
            {done} / {total}
          </p>
          <p className="mt-1 text-sm text-slate">{percent}% of the acquisition path marked complete</p>
        </div>
        <div className="h-1.5 w-full bg-navy-soft md:max-w-md">
          <div className="h-1.5 bg-gold" style={{ width: `${percent}%` }} />
        </div>
        <div className="no-print flex gap-3">
          <button type="button" className="btn-ghost btn" onClick={() => window.print()}>
            Print summary
          </button>
          <button type="button" className="btn" onClick={exportSummary}>
            Export summary
          </button>
        </div>
      </div>

      {PHASES.map((phase) => (
        <section key={phase.name} className="panel p-6">
          <h2 className="font-serif text-2xl text-ivory">{phase.name}</h2>
          <ul className="mt-4 grid gap-3">
            {phase.items.map((item, index) => {
              const id = `${phase.name}-${index}`;
              return (
                <li key={id}>
                  <label className="flex items-start gap-3 text-sm leading-6 text-ivory-muted">
                    <input
                      className="mt-1"
                      type="checkbox"
                      checked={Boolean(checked[id])}
                      onChange={() => toggle(id)}
                    />
                    {item}
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
