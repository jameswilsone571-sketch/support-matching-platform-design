import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Reveal, SampleTag, StatusPill } from "@/components/ui";
import { FAMILY_STEPS, MATCH_FACTORS } from "@/lib/data";
import { ArrowRight, Check, ClipboardList, MessageCircle, CalendarDays, Star } from "lucide-react";

export const metadata = { title: "How It Works" };

const workerSteps = [
  {
    n: "01",
    t: "Create your profile",
    b: "Share your experience, qualifications, training, skills, interests and the areas you can travel to.",
  },
  {
    n: "02",
    t: "Set your availability",
    b: "Choose the days and hours you can work, and mark dates you are unavailable.",
  },
  {
    n: "03",
    t: "Get proposed to families",
    b: "When a family's requirements fit what you offer, our team proposes your profile for consideration.",
  },
  {
    n: "04",
    t: "Connect and arrange work",
    b: "Enquiries, bookings, agreements and payments are managed through the platform.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            A clear path from first enquiry to{" "}
            <span className="brand-grad-text">arranged support.</span>
          </>
        }
        lead="Two short registration journeys, one careful matching process, and a human review before anything is recommended."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/register/family">
            Find the Right Support <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href="/register/worker" variant="secondary">
            Become a Support Worker
          </ButtonLink>
        </div>
      </PageHero>

      {/* Families */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="label text-quiet">Journey A — For families</span>
                <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] text-[#16283d]">
                  Four steps, one conversation at a time.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-quiet">
                Forms are broken into short stages with a progress bar, so you
                can pause, review and edit before anything is submitted.
              </p>
            </div>
          </Reveal>

          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FAMILY_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={0.06 * i}>
                <li className="relative h-full rounded-2xl border border-line bg-white p-6 shadow-soft">
                  <span className="font-display text-[44px] font-extrabold leading-none text-transparent"
                    style={{ WebkitTextStroke: "1.4px #9fc4e8" }}
                  >
                    {s.n}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-extrabold text-navy">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-quiet">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Matching detail */}
      <section id="matching" className="border-y border-line bg-gradient-to-b from-lav to-haze py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal>
              <span className="label text-quiet">The matching review</span>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] text-[#16283d]">
                What we compare before a connection is suggested.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-quiet">
                Each factor below is reviewed by hand. Where information is
                missing or needs clarifying, we come back to you rather than
                guessing — and any proposed match can be declined without
                obligation.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <SampleTag />
                <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-quiet">
                  No automated compatibility scores
                </span>
                <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-quiet">
                  Decisions recorded
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {MATCH_FACTORS.map((f) => (
                  <li
                    key={f.key}
                    className="flex items-start gap-3 rounded-xl border border-white bg-white/90 p-4 shadow-soft"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block font-display text-[14.5px] font-bold text-navy">
                        {f.label}
                      </span>
                      <span className="block text-[13px] text-quiet">{f.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Workers */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="label text-quiet">Journey B — For support workers</span>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] text-[#16283d]">
                How independent support workers join.
              </h2>
            </div>
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workerSteps.map((s, i) => (
              <Reveal key={s.n} delay={0.06 * i}>
                <li className="h-full rounded-2xl bg-[#f7fbfe] p-6 ring-1 ring-line">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-iris font-display text-[14px] font-extrabold text-white">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-display text-[16.5px] font-extrabold text-navy">{s.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-quiet">{s.b}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <div className="mt-10 rounded-2xl border border-line bg-white p-6 shadow-soft">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-[#0b6b73]">
                  <ClipboardList size={19} />
                </span>
                <h3 className="font-display text-[16.5px] font-extrabold text-navy">
                  Verification is a real process — not a badge
                </h3>
                <StatusPill status="Under Review" />
              </div>
              <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-quiet">
                Worker accounts move through clear states —{" "}
                <strong className="text-ink">Not Submitted</strong>,{" "}
                <strong className="text-ink">Under Review</strong>,{" "}
                <strong className="text-ink">Approved</strong> and{" "}
                <strong className="text-ink">Further Information Required</strong>{" "}
                — and no worker is presented as verified before the relevant
                checks have actually been completed. The specific checks we run
                will be confirmed with the business before launch.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { icon: ClipboardList, t: "Structured registrations", b: "Guided forms for both journeys." },
              { icon: MessageCircle, t: "Managed enquiries", b: "Conversation stays in one place." },
              { icon: CalendarDays, t: "Bookings & agreements", b: "Dates, notes and documents together." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={0.05 * i}>
                <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-haze text-brand">
                    <c.icon size={18} />
                  </span>
                  <span>
                    <span className="block font-display text-[15px] font-extrabold text-navy">{c.t}</span>
                    <span className="mt-1 block text-[14px] text-quiet">{c.b}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
