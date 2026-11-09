"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { completeOnboarding } from "./_actions";

const roles = [
  { value: "job_seeker", title: "Job searcher", desc: "I'm looking for my next role." },
  { value: "recruiter", title: "Recruiter", desc: "I'm hiring talent." },
] as const;

export default function OnboardingPage() {
  const [role, setRole] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  async function handleContinue() {
    if (!role) return;
    setLoading(true);
    setError(null);

    const res = await completeOnboarding(role);

    if (res.error) {
      setError(res.error);
      setLoading(false);
      return;
    }

    // Refresh the session token so the proxy sees onboardingComplete
    await user?.reload();
    router.push("/");
  }

  return (
    <div className="w-full max-w-md space-y-6 rounded-xl border p-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">Welcome!</h1>
        <p className="text-sm text-gray-500">Tell us what brings you here.</p>
      </div>

      <div className="space-y-3">
        {roles.map((r) => (
          <button
            key={r.value}
            type="button"
            onClick={() => setRole(r.value)}
            className={`w-full rounded-lg border p-4 text-left transition ${
              role === r.value
                ? "border-black bg-black/5 ring-2 ring-black"
                : "hover:bg-black/5"
            }`}
          >
            <div className="font-semibold">{r.title}</div>
            <div className="text-sm text-gray-500">{r.desc}</div>
          </button>
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="button"
        onClick={handleContinue}
        disabled={!role || loading}
        className="w-full rounded-lg bg-black px-4 py-2 font-medium text-white disabled:opacity-40"
      >
        {loading ? "Saving..." : "Continue"}
      </button>
    </div>
  );
}