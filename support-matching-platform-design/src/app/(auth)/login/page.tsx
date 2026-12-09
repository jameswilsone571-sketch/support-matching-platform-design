"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Field, Input, Reveal, SectionLabel } from "@/components/ui";
import { ArrowRight, HeartHandshake, HardHat, ShieldCheck, Loader2 } from "lucide-react";

type Role = "family" | "worker" | "admin";

const ROLES: { id: Role; label: string; blurb: string; icon: React.ReactNode }[] = [
  {
    id: "family",
    label: "Family / individual",
    blurb: "Access requirements, matches, messages and bookings.",
    icon: <HeartHandshake size={18} />,
  },
  {
    id: "worker",
    label: "Support worker",
    blurb: "Manage availability, enquiries and bookings.",
    icon: <HardHat size={18} />,
  },
  {
    id: "admin",
    label: "Administrator",
    blurb: "Matching management, verification and reporting.",
    icon: <ShieldCheck size={18} />,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("family");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email address and password.");
      return;
    }
    setError("");
    setBusy(true);
    // Demonstration sign-in: routes to the selected portal.
    setTimeout(() => router.push(`/${role}`), 550);
  }

  return (
    <div className="mx-auto grid max-w-[1000px] gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <Reveal>
        <div>
          <SectionLabel>Welcome back</SectionLabel>
          <h1 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold leading-[1.08] text-[#12233a]">
            Sign in to your Lean On Us account.
          </h1>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-quiet">
            Choose the account type you registered with. This prototype
            demonstrates the three portals — no credentials are required.
          </p>

          <form onSubmit={submit} noValidate className="mt-8 rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-7">
            <fieldset>
              <legend className="label mb-3 text-quiet">Account type</legend>
              <div className="grid gap-2.5">
                {ROLES.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    aria-pressed={role === r.id}
                    className={`flex items-center gap-3.5 rounded-xl border-2 p-3.5 text-left transition ${
                      role === r.id
                        ? "border-sky bg-haze/70"
                        : "border-line bg-white hover:border-[#bcd6ef]"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        role === r.id ? "bg-brand text-white" : "bg-[#f1f4f8] text-quiet"
                      }`}
                    >
                      {r.icon}
                    </span>
                    <span>
                      <span className="block font-display text-[15px] font-extrabold text-navy">{r.label}</span>
                      <span className="block text-[13px] text-quiet">{r.blurb}</span>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-5 grid gap-4">
              <Field label="Email address" htmlFor="l-email">
                <Input
                  id="l-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.co.uk"
                  autoComplete="email"
                />
              </Field>
              <Field label="Password" htmlFor="l-pass">
                <Input
                  id="l-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </Field>
            </div>

            {error && (
              <p role="alert" className="mt-4 rounded-xl border border-[#f6cfcf] bg-[#fdecec] px-4 py-3 text-[14px] font-semibold text-[#a43232]">
                {error}
              </p>
            )}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/contact"
                className="text-[13.5px] font-semibold text-quiet underline decoration-line underline-offset-4 hover:text-brand"
              >
                Forgotten password?
              </Link>
              <Button type="submit" disabled={busy}>
                {busy ? (
                  <>
                    <Loader2 size={17} className="spin" /> Signing in…
                  </>
                ) : (
                  <>
                    Sign in <ArrowRight size={16} />
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <aside className="relative h-full overflow-hidden rounded-[24px] bg-navy p-8 text-white">
          <div
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ backgroundImage: "linear-gradient(90deg,#14C6D0,#087BD0 50%,#9824B5)" }}
          />
          <h2 className="font-display text-[22px] font-extrabold leading-tight">
            New to Lean On Us?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#C4DAF0]">
            Two short journeys — one for families and individuals looking for
            support, one for self-employed support workers joining the network.
          </p>
          <div className="mt-6 space-y-3">
            <Link
              href="/register/family"
              className="flex items-center justify-between gap-3 rounded-xl bg-white/12 px-4 py-4 transition hover:bg-white/20"
            >
              <span>
                <span className="block font-display text-[15px] font-extrabold">I am looking for support</span>
                <span className="block text-[13px] text-[#AFCBE6]">5 steps · about 6 minutes</span>
              </span>
              <ArrowRight size={18} className="text-aqua" />
            </Link>
            <Link
              href="/register/worker"
              className="flex items-center justify-between gap-3 rounded-xl bg-white/12 px-4 py-4 transition hover:bg-white/20"
            >
              <span>
                <span className="block font-display text-[15px] font-extrabold">I am a support worker</span>
                <span className="block text-[13px] text-[#AFCBE6]">6 steps · includes document upload</span>
              </span>
              <ArrowRight size={18} className="text-aqua" />
            </Link>
          </div>
          <p className="mt-7 border-t border-white/15 pt-5 text-[13px] leading-relaxed text-[#9DBBD9]">
            Demonstration environment. Any details you enter stay in this
            prototype and are not used to sign you in to a live service.
          </p>
        </aside>
      </Reveal>
    </div>
  );
}
