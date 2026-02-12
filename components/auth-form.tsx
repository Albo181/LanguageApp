"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Something went wrong.");
      setLoading(false);
      return;
    }

    router.push("/app");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="card mx-auto mt-10 w-full max-w-md space-y-4">
      <h1 className="text-2xl font-black">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p className="text-sm text-slate-600">{mode === "login" ? "Log in to continue your streak." : "Create an account to start learning."}</p>
      <label className="block text-sm font-medium">Email
        <input aria-label="Email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 p-2.5 focus:border-brand-500 focus:outline-none" />
      </label>
      <label className="block text-sm font-medium">Password
        <input aria-label="Password" required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 p-2.5 focus:border-brand-500 focus:outline-none" />
      </label>
      {mode === "login" && <Link href="/forgot-password" className="text-sm text-brand-700 underline">Forgot password?</Link>}
      {error && <p className="rounded-lg bg-rose-50 p-2 text-sm text-rose-600">{error}</p>}
      <button className="btn-primary w-full" disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}</button>
    </form>
  );
}
