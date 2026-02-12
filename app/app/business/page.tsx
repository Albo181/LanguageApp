"use client";

import { useEffect, useState } from "react";
import { PracticeRunner } from "@/components/practice-runner";
import packs from "@/data/business-packs.json";

export default function BusinessHubPage() {
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/bookmarks").then((r) => r.json()).then((d) => setSaved((d.items || []).map((x: { phrase: string }) => x.phrase)));
  }, []);

  const savePhrase = async (phrase: string, category: string) => {
    await fetch("/api/bookmarks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phrase, category }) });
    setSaved((s) => Array.from(new Set([...s, phrase])));
  };

  return (
    <section className="section space-y-6 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black">Business English</h1>
        <a href="/pricing" className="btn-secondary">Upgrade for all packs</a>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {packs.map((pack, i) => (
          <article key={pack.name} className="card">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-bold">{pack.name}</h2>
              {i > 1 && <span className="rounded bg-amber-100 px-2 py-1 text-xs text-amber-700">Pro</span>}
            </div>
            <p className="mt-2 text-sm text-slate-600">{pack.description}</p>
            <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Useful phrases</p>
            <ul className="mt-2 space-y-2 text-sm">
              {pack.keyPhrases.map((phrase) => (
                <li key={phrase} className="flex items-center justify-between rounded-lg bg-slate-50 p-2">
                  <span>{phrase}</span>
                  <button onClick={() => savePhrase(phrase, pack.name)} className="text-xs text-brand-700">{saved.includes(phrase) ? "Saved" : "Save"}</button>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <PracticeRunner businessOnly />
    </section>
  );
}
