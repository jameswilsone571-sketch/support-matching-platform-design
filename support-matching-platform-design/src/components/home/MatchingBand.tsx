"use client";

import { SAMPLE_WORKERS, MATCH_FACTORS } from "@/lib/data";
import { SampleTag, StatusPill } from "@/components/ui";
import { MapPin, Heart, CalendarDays, Sparkles } from "lucide-react";

/**
 * The signature moment of the site: two sample profiles physically joined by
 * a drawn connection cord, with the matching factors threaded along it.
 * Human-reviewed matching — no invented compatibility percentages.
 */
export function MatchingBand() {
  const [a, b] = SAMPLE_WORKERS;
  const factorIcons = [MapPin, CalendarDays, Heart, Sparkles, CalendarDays, Sparkles];

  return (
    <section
      id="matching"
      className="relative overflow-hidden py-20 sm:py-24"
      style={{
        backgroundImage:
          "linear-gradient(180deg,#F8F0FC 0%,#EFF7FD 55%,#DDF8FA 100%)",
      }}
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-white/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#dff6f8]/70 blur-3xl" />

      <div className="relative mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="label inline-flex items-center gap-2 rounded-full border border-[#e6d4f5] bg-white px-4 py-1.5 text-iris">
            <span className="h-1.5 w-1.5 rounded-full bg-iris" />
            06 — Our matching approach
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.08] text-[#16283d]">
            Matched around real people – not just availability.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-quiet">
            Every suggestion starts with the person: what they enjoy, how they
            like to communicate, when they want support and who they would feel
            comfortable with. Our team reviews each proposed connection.
          </p>
        </div>

        {/* two profiles joined by a cord */}
        <div className="relative mt-14 grid items-stretch gap-10 lg:grid-cols-[1fr_300px_1fr] lg:gap-6">
          <ProfileCard worker={a} side="left" />
          <Cord />
          <ProfileCard worker={b} side="right" />
        </div>

        {/* factor ledger */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white bg-white/85 p-5 shadow-soft backdrop-blur sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <h3 className="font-display text-[15.5px] font-extrabold text-navy">
              Example matching factors reviewed by the team
            </h3>
            <SampleTag />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MATCH_FACTORS.map((f, i) => {
              const Icon = factorIcons[i];
              return (
                <li
                  key={f.key}
                  className="flex items-start gap-3 rounded-xl border border-line bg-white px-3.5 py-3"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-haze text-brand">
                    <Icon size={16} />
                  </span>
                  <span>
                    <span className="block font-display text-[13.5px] font-bold text-ink">
                      {f.label}
                    </span>
                    <span className="block text-[12.5px] text-quiet">{f.note}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-quiet">
            No compatibility percentages or automated scores are shown. Every
            proposed match is reviewed by a person before it is recommended,
            and the reasoning is recorded against the enquiry.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProfileCard({
  worker,
  side,
}: {
  worker: (typeof SAMPLE_WORKERS)[number];
  side: "left" | "right";
}) {
  return (
    <article className="group relative overflow-hidden rounded-[20px] border border-white bg-white shadow-lift transition duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-4 p-5 pb-4">
        <img
          src={worker.photo}
          alt={`Sample profile photo — ${worker.name}`}
          className="h-16 w-16 rounded-2xl object-cover"
          loading="lazy"
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[18px] font-extrabold text-navy">
              {worker.name}
            </h3>
            <SampleTag />
          </div>
          <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-quiet">
            <MapPin size={13} /> {worker.town} · sample profile
          </p>
        </div>
      </div>

      <div className="border-t border-line px-5 py-4">
        <p className="text-[13.5px] leading-relaxed text-ink/85">
          {worker.experience}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[...worker.skills.slice(0, 3), ...worker.interests.slice(0, 2)].map((s) => (
            <span
              key={s}
              className="rounded-full bg-haze px-2.5 py-1 text-[11.5px] font-semibold text-brand"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line bg-[#fbfdff] px-5 py-3.5">
        <span className="label text-[9.5px] text-quiet">
          {side === "left" ? "Profile A" : "Profile B"}
        </span>
        <StatusPill
          status={worker.availabilityTone === "open" ? "Available" : "Limited"}
        />
      </div>
    </article>
  );
}

function Cord() {
  return (
    <div className="relative flex items-center justify-center lg:py-8">
      {/* desktop cord */}
      <svg
        viewBox="0 0 300 420"
        className="hidden h-full w-full lg:block"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="cord" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#14C6D0" />
            <stop offset="0.5" stopColor="#087BD0" />
            <stop offset="1" stopColor="#9824B5" />
          </linearGradient>
        </defs>
        <path
          d="M0 120 C 90 120, 60 210, 150 210 C 240 210, 210 300, 300 300"
          stroke="url(#cord)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 8"
          opacity="0.75"
        />
        <path
          d="M0 300 C 90 300, 60 210, 150 210 C 240 210, 210 120, 300 120"
          stroke="url(#cord)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 8"
          opacity="0.4"
        />
        <circle cx="150" cy="210" r="9" fill="#0755A8" />
        <circle cx="150" cy="210" r="16" fill="none" stroke="#14C6D0" strokeWidth="2" />
      </svg>

      {/* mobile cord */}
      <svg
        viewBox="0 0 60 90"
        className="h-20 w-16 lg:hidden"
        aria-hidden
      >
        <path
          d="M30 4 C 6 26, 54 62, 30 86"
          stroke="#087BD0"
          strokeWidth="3"
          fill="none"
          strokeDasharray="8 7"
        />
        <circle cx="30" cy="45" r="7" fill="#0755A8" />
      </svg>

      <span className="absolute rounded-full bg-white px-3 py-1.5 text-[11px] font-bold shadow-soft lg:px-3.5">
        <span className="text-brand">Human</span>{" "}
        <span className="text-iris">review</span>
      </span>
    </div>
  );
}
