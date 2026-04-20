"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, Heart, Check, ArrowLeft, ShoppingBag } from "lucide-react";

type Role = "photographer" | "lover";

export default function SignupPage() {
  const [role, setRole] = useState<Role | null>(null);
  const [step, setStep] = useState<"role" | "form" | "done">("role");

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center bg-ink bg-grid px-5 py-16">
      {step === "role" && (
        <div className="w-full max-w-2xl">
          <Link href="/" className="mb-8 flex items-center gap-2 text-sm text-bone-dim hover:text-bone transition">
            <ArrowLeft size={14} /> Back to map
          </Link>

          <div className="mb-10 text-center">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-coral mb-4">
              <div className="h-2.5 w-2.5 rounded-full bg-white" />
            </div>
            <h1 className="font-display text-4xl text-bone md:text-5xl">
              Join <span className="italic">View Finder</span>
            </h1>
            <p className="mt-3 text-bone-dim">
              First, tell us how you want to experience the community.
            </p>
          </div>

          {/* Role cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Photographer */}
            <button
              onClick={() => setRole("photographer")}
              className={`group relative flex flex-col gap-4 rounded-3xl border p-6 text-left transition ${
                role === "photographer"
                  ? "border-coral bg-coral/10"
                  : "border-ink-4 bg-ink-2 hover:border-bone-faint"
              }`}
            >
              {role === "photographer" && (
                <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-coral">
                  <Check size={14} className="text-white" />
                </div>
              )}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/10">
                <Camera size={28} className="text-coral" />
              </div>
              <div>
                <p className="text-lg font-bold text-bone">Photographer</p>
                <p className="mt-1.5 text-sm leading-relaxed text-bone-dim">
                  Pin spots, share your shots, and sell high-res prints to the community.
                </p>
              </div>
              <ul className="flex flex-col gap-2">
                {[
                  "Pin & describe photo spots",
                  "Upload & share your photos",
                  "Sell prints & licenses",
                  "Host photo events",
                  "Create photo routes",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-bone-dim">
                    <Check size={11} className="shrink-0 text-coral" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>

            {/* Photography Lover */}
            <button
              onClick={() => setRole("lover")}
              className={`group relative flex flex-col gap-4 rounded-3xl border p-6 text-left transition ${
                role === "lover"
                  ? "border-coral bg-coral/10"
                  : "border-ink-4 bg-ink-2 hover:border-bone-faint"
              }`}
            >
              {role === "lover" && (
                <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-coral">
                  <Check size={14} className="text-white" />
                </div>
              )}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/10">
                <Heart size={28} className="text-coral" />
              </div>
              <div>
                <p className="text-lg font-bold text-bone">Photography Lover</p>
                <p className="mt-1.5 text-sm leading-relaxed text-bone-dim">
                  Discover incredible spots, follow photographers, and join photo walks.
                </p>
              </div>
              <ul className="flex flex-col gap-2">
                {[
                  "Explore the global map",
                  "Like & comment on photos",
                  "Save routes & spots",
                  "RSVP to events",
                  "Buy prints from photographers",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-bone-dim">
                    <Check size={11} className="shrink-0 text-coral" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              disabled={!role}
              onClick={() => setStep("form")}
              className="rounded-full bg-coral px-10 py-3.5 text-sm font-semibold text-white transition hover:bg-coral-soft disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue as {role ? (role === "photographer" ? "Photographer" : "Photography Lover") : "…"}
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-bone-faint">
            Already have an account?{" "}
            <span className="text-coral hover:underline cursor-pointer">Sign in</span>
          </p>
        </div>
      )}

      {step === "form" && role && (
        <div className="w-full max-w-md">
          <button
            onClick={() => setStep("role")}
            className="mb-8 flex items-center gap-2 text-sm text-bone-dim hover:text-bone transition"
          >
            <ArrowLeft size={14} /> Change role
          </button>

          <div className="mb-8">
            <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold mb-4 ${
              role === "photographer" ? "bg-coral/20 text-coral" : "bg-ink-4 text-bone-dim"
            }`}>
              {role === "photographer" ? <Camera size={12} /> : <Heart size={12} />}
              {role === "photographer" ? "Photographer" : "Photography Lover"}
            </div>
            <h2 className="font-display text-4xl text-bone">Create your account</h2>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setStep("done"); }}
            className="flex flex-col gap-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-bone-faint">
                  First name
                </label>
                <input
                  required
                  type="text"
                  className="rounded-xl border border-ink-4 bg-ink-2 px-4 py-3 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
                  placeholder="Ayla"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-bone-faint">
                  Last name
                </label>
                <input
                  required
                  type="text"
                  className="rounded-xl border border-ink-4 bg-ink-2 px-4 py-3 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
                  placeholder="Demir"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-bone-faint">
                Username
              </label>
              <input
                required
                type="text"
                className="rounded-xl border border-ink-4 bg-ink-2 px-4 py-3 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
                placeholder="ayla.frames"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-bone-faint">
                Email
              </label>
              <input
                required
                type="email"
                className="rounded-xl border border-ink-4 bg-ink-2 px-4 py-3 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
                placeholder="ayla@example.com"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-bone-faint">
                Password
              </label>
              <input
                required
                type="password"
                className="rounded-xl border border-ink-4 bg-ink-2 px-4 py-3 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
                placeholder="••••••••"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-bone-faint">
                City / Location
              </label>
              <input
                type="text"
                className="rounded-xl border border-ink-4 bg-ink-2 px-4 py-3 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
                placeholder="Istanbul, TR"
              />
            </div>

            <button
              type="submit"
              className="mt-2 rounded-full bg-coral py-3.5 text-sm font-semibold text-white transition hover:bg-coral-soft"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-bone-faint">
            By signing up you agree to our{" "}
            <span className="text-bone-dim hover:underline cursor-pointer">Terms</span>{" "}
            and{" "}
            <span className="text-bone-dim hover:underline cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      )}

      {step === "done" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-coral/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-coral">
              <Check size={24} className="text-white" />
            </div>
          </div>
          <h2 className="font-display text-4xl text-bone md:text-5xl">
            Welcome to <span className="italic">View Finder</span>
          </h2>
          <p className="max-w-xs text-bone-dim">
            Your account is ready. Start exploring the world's best photo spots.
          </p>
          <div className="flex gap-3 mt-2">
            <Link
              href="/"
              className="rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white hover:bg-coral-soft transition"
            >
              Open the map
            </Link>
            <Link
              href="/explore"
              className="rounded-full border border-ink-4 px-6 py-3 text-sm text-bone-dim hover:text-bone transition"
            >
              Explore photos
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
