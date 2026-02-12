import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="section grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-black text-brand-700">FluentForge</p>
          <p className="mt-2 text-sm text-slate-600">Playful, professional English practice for modern learners.</p>
        </div>
        <div>
          <p className="font-semibold">Product</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/register">Start free</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Support</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            <li>help@fluentforge.local</li>
            <li>© {new Date().getFullYear()} FluentForge</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
