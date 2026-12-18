"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Access denied.");
      setLoading(false);
      return;
    }

    router.push("/chat");
    router.refresh();
  }

  return (
    <div className="w-full max-w-sm space-y-8 px-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-light tracking-[0.3em] text-[#e8e8e8] uppercase">
          Alfred
        </h1>
        <p className="text-[#555] text-xs tracking-widest uppercase">
          Personal AI Assistant
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-[#1f1f1f]" />

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label
            htmlFor="email"
            className="text-xs text-[#888] tracking-widest uppercase"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className="w-full bg-[#111] border border-[#1f1f1f] rounded px-3 py-2.5 text-sm text-[#e8e8e8] placeholder-[#444] focus:outline-none focus:border-[#c9a84c] transition-colors"
            placeholder="your@email.com"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="password"
            className="text-xs text-[#888] tracking-widest uppercase"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className="w-full bg-[#111] border border-[#1f1f1f] rounded px-3 py-2.5 text-sm text-[#e8e8e8] placeholder-[#444] focus:outline-none focus:border-[#c9a84c] transition-colors"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p className="text-xs text-red-400 tracking-wide">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#111] border border-[#1f1f1f] hover:border-[#c9a84c] text-[#e8e8e8] text-sm py-2.5 rounded tracking-widest uppercase transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? "Verifying..." : "Enter"}
        </button>
      </form>

      {/* Footer note */}
      <p className="text-center text-[#333] text-xs">
        Restricted access
      </p>
    </div>
  );
}
