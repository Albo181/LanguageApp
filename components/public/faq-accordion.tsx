"use client";

import { useState } from "react";

const items = [
  { q: "Is FluentForge for beginners?", a: "Yes. We start from A2 and gradually increase complexity up to C1." },
  { q: "Do you include Business English?", a: "Yes, with scenario packs for meetings, presentations, negotiation, emails, and small talk." },
  { q: "Do I need audio tools for dictation?", a: "No. We use browser speech synthesis when available and always provide text fallback." },
  { q: "Can I use it on mobile?", a: "Yes. The interface is mobile-first and keyboard accessible." }
];

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={item.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold">
            {item.q}
            <span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="px-5 pb-4 text-sm text-slate-600">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
