import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Reveal, SampleTag, StatusPill } from "@/components/ui";
import { SAMPLE_WORKERS } from "@/lib/data";
import { ArrowRight, Check, MapPin, CalendarDays, Wallet, GraduationCap, FileText } from "lucide-react";

export const metadata = { title: "For Support Workers" };

const benefits = [
  { icon: MapPin, t: "Work locally", b: "Choose your working areas and travel radius across Worthing, Littlehampton and nearby West Sussex communities." },
  { icon: CalendarDays, t: "You set availability", b: "A weekly calendar you control — days, time slots and unavailable dates." },
  { icon: HeartHandshakeIcon, t: "Matched on fit, not just gaps", b: "Families see your profile because your experience and interests fit what they're looking for." },
  { icon: Wallet, t: "Clear payment records", b: "Gross amount, platform commission and payout shown line by line on every transaction." },
  { icon: GraduationCap, t: "Training you can track", b: "A library of modules with progress and certificate records in one place." },
  { icon: FileText, t: "Agreements handled", b: "Contracts and data processing notices are issued, tracked and stored centrally." },
];

function HeartHandshakeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 20s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.7 12 20 12 20Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M3 21c2-2.5 4-3.5 6-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function ForWorkersPage() {
  return (
    <>
      <PageHero
        eyebrow="For support workers"
        tone="purple"
        title={
          <>
            Independent work, with{" "}
            <span className="brand-grad-text">the right people.</span>
          </>
        }
        lead="Join a growing network of self-employed support workers and connect with families looking for personalised support — on your terms, in your area."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/register/worker">
            Join as a Support Worker <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href="/how-it-works" variant="secondary">
            How it works
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <span className="label text-quiet">01 — Why join</span>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-[1.1] text-[#16283d]">
              Built for people who chose this work deliberately.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={0.05 * i}>
                <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-iris to-orchid text-white">
                    <b.icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-[16.5px] font-extrabold text-navy">{b.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-quiet">{b.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-gradient-to-b from-lav to-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal>
              <span className="label text-quiet">02 — What we ask for</span>
              <h2 className="mt-4 font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-[1.12] text-[#16283d]">
                A professional profile, in six short steps.
              </h2>
              <ol className="mt-7 space-y-4">
                {[
                  ["Account creation", "Name, email, phone, password."],
                  ["Professional profile", "Photo, introduction, experience, roles, skills, qualifications and training."],
                  ["Location and availability", "Postcode, working areas, travel radius, days and hours."],
                  ["Interests and preferences", "Personal interests, preferred support work and communication style."],
                  ["Verification", "Secure submission of identity and qualification documents for review."],
                  ["Review and submit", "Check your profile summary, then submit for review."],
                ].map(([t, b], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-iris font-display text-[13px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-[15.5px] font-bold text-navy">{t}</span>
                      <span className="block text-[14px] leading-relaxed text-quiet">{b}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <StatusPill status="Not Submitted" />
                <StatusPill status="Under Review" />
                <StatusPill status="Approved" />
                <StatusPill status="Further Information Required" />
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-quiet">
                Verification states are shown honestly. Profiles are not
                displayed as verified until the relevant checks are complete.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[17px] font-extrabold text-navy">
                    Your dashboard, in brief
                  </h3>
                  <SampleTag />
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Profile status", "Under review"],
                    ["New enquiries", "3"],
                    ["Upcoming bookings", "4"],
                    ["Training progress", "60%"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-line bg-[#fbfdff] p-4">
                      <span className="label block text-[9.5px] text-quiet">{k}</span>
                      <span className="mt-1.5 block font-display text-[20px] font-extrabold text-navy">{v}</span>
                    </div>
                  ))}
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[14.5px] text-ink/85">
                  {["Weekly availability calendar", "Potential matches and enquiries", "Earnings with commission breakdown", "Training and certificates", "Contracts and digital signing"].map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <Check size={15} className="text-aqua" strokeWidth={3} /> {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <ButtonLink href="/register/worker" className="w-full">
                    Create your profile <ArrowRight size={16} />
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="network" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="label text-quiet">03 — The network</span>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-[1.1] text-[#16283d]">
                  What a great profile looks like.
                </h2>
              </div>
              <SampleTag />
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SAMPLE_WORKERS.map((w, i) => (
              <Reveal key={w.id} delay={0.06 * i}>
                <article className="h-full overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
                  <img
                    src={w.photo}
                    alt={`Sample profile photo of ${w.name}`}
                    className="h-48 w-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-[18px] font-extrabold text-navy">{w.name}</h3>
                      <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-quiet">
                        <MapPin size={13} /> {w.town}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-quiet">{w.experience}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {[...w.skills.slice(0, 2), ...w.interests.slice(0, 2)].map((s) => (
                        <span key={s} className="rounded-full bg-haze px-2.5 py-1 text-[11.5px] font-semibold text-brand">
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 border-t border-line pt-3.5 text-[13px] font-semibold text-quiet">
                      Availability · {w.availability}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-[13.5px] text-quiet">
            Illustrative profiles only — these are not registered or verified
            support workers.
          </p>
        </div>
      </section>
    </>
  );
}
