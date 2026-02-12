import Link from "next/link";

export function Navbar() {
  return (
    <header className="section py-6">
      <nav className="flex items-center justify-between">
        <Link href="/" className="text-xl font-black text-brand-700">FluentForge</Link>
        <div className="flex gap-3">
          <Link href="/login" className="btn-secondary">Login</Link>
          <Link href="/register" className="btn-primary">Get Started</Link>
        </div>
      </nav>
    </header>
  );
}
