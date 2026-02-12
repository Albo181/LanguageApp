"use client";

import { useState } from "react";

const sample = {
  id: "custom-1",
  type: "GAP_FILL",
  prompt: "Complete: The team ___ a decision by noon.",
  answer: "made",
  explanation: "Past simple is needed for a completed action in the past.",
  cefr: "B1",
  skill: "Grammar",
  grammarPoint: "Past Simple",
  topic: "Meetings",
  tags: ["business", "meetings"],
  isBusiness: true,
  scenarioPack: "Meetings",
  difficulty: 3,
  xp: 12
};

export default function AdminPage() {
  const [json, setJson] = useState(JSON.stringify(sample, null, 2));
  const [message, setMessage] = useState("");

  const save = async () => {
    const res = await fetch("/api/content", { method: "POST", headers: { "Content-Type": "application/json" }, body: json });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  return (
    <section className="section py-6">
      <h1 className="text-3xl font-black">Internal Content Editor</h1>
      <p className="mt-2 text-sm text-slate-600">Admin-only utility for adding or updating an exercise entry in the database.</p>
      <textarea className="mt-4 min-h-72 w-full rounded-xl border border-slate-200 p-3 font-mono text-sm" value={json} onChange={(e) => setJson(e.target.value)} />
      <button onClick={save} className="btn-primary mt-3">Save exercise</button>
      {message && <p className="mt-3 rounded-lg bg-slate-100 p-2 text-sm">{message}</p>}
    </section>
  );
}
