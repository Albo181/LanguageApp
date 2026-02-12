"use client";

import { useEffect, useMemo, useState } from "react";

type Exercise = {
  id: string;
  type: "GAP_FILL" | "MULTIPLE_CHOICE" | "SENTENCE_ORDER" | "DICTATION" | "DIALOGUE";
  prompt: string;
  answer: string;
  explanation: string;
  options?: string[] | null;
  sentenceParts?: string[] | null;
  cefr: string;
  skill: string;
  grammarPoint: string;
  topic: string;
  isBusiness: boolean;
  difficulty: number;
  xp: number;
};

export function PracticeRunner({ businessOnly = false }: { businessOnly?: boolean }) {
  const [items, setItems] = useState<Exercise[]>([]);
  const [level, setLevel] = useState("ALL");
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [ordered, setOrdered] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const [explanation, setExplanation] = useState("");
  const [startTs, setStartTs] = useState<number>(Date.now());

  useEffect(() => {
    const q = new URLSearchParams();
    if (businessOnly) q.set("business", "1");
    if (level !== "ALL") q.set("level", level);
    fetch(`/api/exercises?${q.toString()}`)
      .then((r) => r.json())
      .then((d) => setItems(d.exercises || []));
  }, [businessOnly, level]);

  const ex = items[idx];
  const currentAnswer = useMemo(() => (ex?.type === "SENTENCE_ORDER" ? ordered.join(" ") : input).trim(), [ex?.type, ordered, input]);

  if (!ex) return <div className="card">Loading exercises...</div>;

  const check = async () => {
    const correct = currentAnswer.toLowerCase() === ex.answer.toLowerCase();
    const timeSpentSec = Math.round((Date.now() - startTs) / 1000);
    setFeedback(correct ? "Correct!" : `Not quite. Correct answer: ${ex.answer}`);
    setExplanation(ex.explanation);
    await fetch("/api/attempt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exerciseId: ex.id, response: currentAnswer, correct, timeSpentSec })
    });
  };

  const next = () => {
    setInput("");
    setOrdered([]);
    setFeedback("");
    setExplanation("");
    setStartTs(Date.now());
    setIdx((n) => (n + 1) % items.length);
  };

  const report = async () => {
    await fetch("/api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exerciseId: ex.id, reason: "User flagged" })
    });
    setFeedback("Thanks, this item was reported for review.");
  };

  const playDictation = () => {
    if (!("speechSynthesis" in window)) {
      setFeedback("TTS not available; read and type manually.");
      return;
    }
    const u = new SpeechSynthesisUtterance(ex.answer);
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="card space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <select aria-label="Level filter" value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-lg border border-slate-200 p-2 text-sm">
          <option value="ALL">All levels</option><option value="A2">A2</option><option value="B1">B1</option><option value="B2">B2</option><option value="C1">C1</option>
        </select>
        <span className="rounded bg-brand-100 px-2 py-1 text-xs text-brand-700">{ex.cefr}</span>
        <span className="rounded bg-slate-100 px-2 py-1 text-xs">{ex.skill}</span>
        <span className="rounded bg-slate-100 px-2 py-1 text-xs">Difficulty {ex.difficulty}/5</span>
      </div>
      <h2 className="text-2xl font-bold">{ex.prompt}</h2>

      <p className="text-xs text-slate-500">Time on item: {Math.max(0, Math.round((Date.now() - startTs) / 1000))}s</p>

      {ex.type === "MULTIPLE_CHOICE" && ex.options && (
        <div className="grid gap-2">
          {ex.options.map((o) => <button key={o} onClick={() => setInput(o)} className={`rounded-xl border p-3 text-left ${input===o ? 'border-brand-500 bg-brand-50':'border-slate-200'}`}>{o}</button>)}
        </div>
      )}

      {ex.type === "DIALOGUE" && ex.options && (
        <div className="grid gap-2">
          {ex.options.map((o) => <button key={o} onClick={() => setInput(o)} className={`rounded-xl border p-3 text-left ${input===o ? 'border-brand-500 bg-brand-50':'border-slate-200'}`}>{o}</button>)}
        </div>
      )}

      {ex.type === "SENTENCE_ORDER" && ex.sentenceParts && (
        <>
          <div className="flex flex-wrap gap-2">{ex.sentenceParts.map((p) => <button key={p} onClick={() => setOrdered((x) => [...x, p])} className="rounded-lg border border-slate-200 px-2 py-1">{p}</button>)}</div>
          <div className="rounded-xl bg-slate-50 p-3">{ordered.join(" ") || "Build your sentence here"}</div>
          <button className="btn-secondary" onClick={() => setOrdered([])}>Reset</button>
        </>
      )}

      {(ex.type === "GAP_FILL" || ex.type === "DICTATION") && (
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="min-h-24 w-full rounded-xl border border-slate-200 p-3" placeholder="Type your answer" />
      )}

      {ex.type === "DICTATION" && <button className="btn-secondary" onClick={playDictation}>🔊 Play audio</button>}

      {ex.type === "DIALOGUE" && !ex.options && (
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="min-h-24 w-full rounded-xl border border-slate-200 p-3" placeholder="Type your answer" />
      )}

      <div className="flex flex-wrap gap-2">
        <button className="btn-primary" onClick={check}>Check</button>
        <button className="btn-secondary" onClick={next}>Next</button>
        <button className="btn-secondary" onClick={report}>Report item</button>
      </div>

      {feedback && <p className="rounded-lg bg-slate-100 p-3 text-sm">{feedback}</p>}
      {explanation && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">Why: {explanation}</p>}
    </div>
  );
}
