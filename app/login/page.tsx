import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { SiteHeader } from "@/components/public/site-header";

export default function LoginPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section py-8">
        <AuthForm mode="login" />
        <p className="mt-4 text-center text-sm text-slate-600">No account? <Link href="/register" className="text-brand-700 underline">Register</Link></p>
      </section>
    </main>
  );
}
