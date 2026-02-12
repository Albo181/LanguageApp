import Link from "next/link";
import { DemoLoginButton } from "@/components/demo-login-button";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: "/pricing", label: "Pricing" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="section flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-black text-brand-700">🦊 FluentForge</Link>
        <nav className="hidden items-center gap-5 md:flex">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-brand-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2">
          <DemoLoginButton className="btn-secondary" />
          <Link href="/login" className="btn-secondary">Login</Link>
          <Link href="/register" className="btn-primary">Start learning</Link>
        </div>
      </div>
    </header>
  );
}
