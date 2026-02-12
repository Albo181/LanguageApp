import Link from "next/link";
import { BookOpenCheck, BriefcaseBusiness, Headphones, Sparkles, WandSparkles } from "lucide-react";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const modes = [
  { href: "/app/practice", label: "Gap-fill", icon: BookOpenCheck },
  { href: "/app/practice", label: "Correct form", icon: Sparkles },
  { href: "/app/practice", label: "Sentence ordering", icon: WandSparkles },
  { href: "/app/practice", label: "Dictation", icon: Headphones },
  { href: "/app/business", label: "Business mode", icon: BriefcaseBusiness }
];

export default async function DashboardPage() {
  const session = await requireSession();
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: {
      progress: true,
      attempts: { take: 5, orderBy: { createdAt: "desc" }, include: { exercise: true } },
      activities: { take: 5, orderBy: { createdAt: "desc" } }
    }
  });

  if (!user) return null;

  const accuracy = user.progress.length
    ? Math.round((user.progress.reduce((sum, s) => sum + s.accuracy, 0) / user.progress.length) * 100)
    : 0;

  const recommended = await prisma.exercise.findFirst({ where: { cefr: user.level < 4 ? "A2" : user.level < 7 ? "B1" : "B2" } });

  return (
    <section className="section space-y-6 py-6">
      <div className="grid gap-4 lg:grid-cols-4">
        <article className="card lg:col-span-3">
          <h1 className="text-3xl font-black">Welcome back, let’s keep momentum 🚀</h1>
          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-brand-50 p-4"><p className="text-xs">Level</p><p className="text-2xl font-black text-brand-700">{user.level}</p></div>
            <div className="rounded-xl bg-amber-50 p-4"><p className="text-xs">XP</p><p className="text-2xl font-black text-amber-600">{user.xp}</p></div>
            <div className="rounded-xl bg-emerald-50 p-4"><p className="text-xs">Streak</p><p className="text-2xl font-black text-emerald-600">{user.streak}</p></div>
            <div className="rounded-xl bg-slate-100 p-4"><p className="text-xs">Accuracy</p><p className="text-2xl font-black">{accuracy}%</p></div>
          </div>
          <div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-600" style={{ width: `${Math.min((user.xp % 120) / 1.2, 100)}%` }} /></div>
        </article>
        <aside className="card">
          <p className="text-sm text-slate-500">Continue</p>
          <p className="mt-2 font-semibold">{recommended?.topic ?? "Daily practice"}</p>
          <Link href="/app/practice" className="btn-primary mt-4 w-full">Start next exercise</Link>
        </aside>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {modes.map((m) => (
          <Link key={m.label} href={m.href} className="card transition hover:-translate-y-0.5 hover:shadow-xl">
            <m.icon size={18} className="text-brand-600" />
            <p className="mt-3 font-semibold">{m.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="card lg:col-span-2">
          <h2 className="text-xl font-bold">Skill map</h2>
          <div className="mt-4 space-y-3">
            {['Grammar','Vocabulary','Listening','Writing','Business Communication'].map((skill) => {
              const s = user.progress.find((x) => x.skill === skill);
              const pct = s ? Math.round(s.accuracy * 100) : 0;
              return (
                <div key={skill}>
                  <div className="flex justify-between text-sm"><span>{skill}</span><span>{pct}%</span></div>
                  <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
        </article>
        <article className="card">
          <h2 className="text-xl font-bold">Recent activity</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {user.activities.length === 0 ? <li>No activity yet.</li> : user.activities.map((a) => <li key={a.id} className="rounded-lg bg-slate-50 p-2">{a.label} · {a.metadata}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
