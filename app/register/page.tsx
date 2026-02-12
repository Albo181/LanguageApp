import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { SiteHeader } from "@/components/public/site-header";

export default function RegisterPage() {
  return (
    <main>
      <SiteHeader />
      <section className="section py-8">
        <AuthForm mode="register" />
        <p className="mt-4 text-center text-sm text-slate-600">Already registered? <Link href="/login" className="text-brand-700 underline">Login</Link></p>
      </section>
    </main>
  );
}
