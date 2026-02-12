import Link from "next/link";
import { Rocket, BriefcaseBusiness, Headphones, PenSquare, MoveRight } from "lucide-react";
import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { FaqAccordion } from "@/components/public/faq-accordion";
import { DemoLoginButton } from "@/components/demo-login-button";

const features = [
  { title: "Gap-fill & grammar", desc: "Fast cloze drills for core patterns and collocations.", icon: PenSquare },
  { title: "Correct-form selection", desc: "Multiple-choice practice with plausible distractors.", icon: Rocket },
  { title: "Sentence ordering", desc: "Build fluency with syntax and word-order training.", icon: MoveRight },
  { title: "Dictation mode", desc: "Train listening precision with TTS-based prompts.", icon: Headphones },
  { title: "Business packs", desc: "Meetings, presentations, email, negotiation, small talk.", icon: BriefcaseBusiness }
];

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="section grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">Playful + Professional</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Build confident English for real life and real work.</h1>
          <p className="mt-4 text-lg text-slate-600">FluentForge blends short, high-impact drills with motivating progression. Learn daily, level up, and sound natural in conversations and business settings.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/register" className="btn-primary">Start learning</Link>
            <DemoLoginButton />
            <Link href="/pricing" className="btn-secondary">View pricing</Link>
          </div>
        </div>
        <div className="card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-50 to-transparent" />
          <div className="relative grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-sm"><p className="text-sm text-slate-500">Level</p><p className="text-2xl font-black text-brand-700">7</p></div>
            <div className="rounded-xl bg-white p-4 shadow-sm"><p className="text-sm text-slate-500">Streak</p><p className="text-2xl font-black text-amber-500">12 days</p></div>
            <div className="rounded-xl bg-white p-4 shadow-sm sm:col-span-2">
              <p className="text-sm text-slate-500">Today</p>
              <div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-full w-2/3 rounded-full bg-brand-600" /></div>
              <p className="mt-2 text-sm">67 XP / 100 XP goal</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section py-10">
        <h2 className="text-3xl font-black">Practice modes that actually move the needle</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="card transition hover:-translate-y-0.5 hover:shadow-xl">
              <f.icon className="text-brand-600" size={20} />
              <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section py-12">
        <h2 className="text-3xl font-black">Loved by ambitious learners</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {["I finally sound natural in meetings.", "The daily streak keeps me consistent.", "Best mix of fun and practical English."].map((quote) => (
            <blockquote key={quote} className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">“{quote}”</blockquote>
          ))}
        </div>
      </section>

      <section id="faq" className="section py-10">
        <h2 className="mb-5 text-3xl font-black">Frequently asked questions</h2>
        <FaqAccordion />
      </section>

      <SiteFooter />
    </main>
  );
}
