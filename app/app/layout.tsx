import Link from "next/link";
import { requireSession } from "@/lib/auth";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <main>
      <header className="section py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-card">
          <Link href="/app" className="text-xl font-black text-brand-700">🦊 FluentForge</Link>
          <nav className="flex flex-wrap items-center gap-2">
            <Link href="/app" className="btn-secondary">Dashboard</Link>
            <Link href="/app/practice" className="btn-secondary">Practice</Link>
            <Link href="/app/business" className="btn-secondary">Business</Link>
            <Link href="/pricing" className="btn-secondary">Upgrade</Link>
            <Link href="/app/admin" className="btn-secondary">Admin</Link>
            <span className="px-2 text-xs text-slate-500">{session.email}</span>
            <form action="/api/auth/logout" method="post"><button className="btn-secondary">Logout</button></form>
          </nav>
        </div>
      </header>
      {children}
    </main>
  );
}
