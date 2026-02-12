import Link from "next/link";
import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";

export default function PricingPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section py-16">
        <h1 className="text-4xl font-black">Simple pricing</h1>
        <p className="mt-3 text-slate-600">Start free, then upgrade when you need full Business English and advanced analytics.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="card border-2 border-slate-200">
            <p className="text-sm font-semibold text-slate-500">FREE</p>
            <p className="mt-2 text-3xl font-black">$0</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600"><li>Daily XP cap</li><li>Core practice modes</li><li>Limited Business packs</li></ul>
            <Link href="/register" className="btn-secondary mt-5">Get started</Link>
          </article>
          <article className="card border-2 border-brand-200">
            <p className="text-sm font-semibold text-brand-700">PRO</p>
            <p className="mt-2 text-3xl font-black">$12/mo</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600"><li>Unlimited XP</li><li>All Business packs</li><li>Advanced stats + insights</li></ul>
            <button className="btn-primary mt-5">Upgrade (coming soon)</button>
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
