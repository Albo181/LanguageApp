"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DemoLoginButton({ className = "btn-secondary" }: { className?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDemo = async () => {
    setLoading(true);
    const res = await fetch("/api/auth/demo", { method: "POST" });
    if (res.ok) {
      router.push("/app");
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <button onClick={handleDemo} className={className} disabled={loading}>
      {loading ? "Opening demo..." : "Try demo"}
    </button>
  );
}
