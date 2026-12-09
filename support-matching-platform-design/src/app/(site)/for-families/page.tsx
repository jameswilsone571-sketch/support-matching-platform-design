import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Reveal, StatusPill } from "@/components/ui";
import { ArrowRight, Check, MessageCircle, CalendarDays, Wallet, FileText, HeartHandshake } from "lucide-react";

export const metadata = { title: "For Families" };

const whatWeAsk = [
  "The type of support you are looking for, in your own words",
  "Preferred days, times and frequency",
  "Interests, hobbies and personal preferences",
  "Location and how far you are happy to travel",
  "Anything that would help a connection feel right — personality, communication style, experience",
];

const after = [
  { t: "We review your requirements", b: "A member of the team reads everything you have shared and contacts you if anything needs clarifying.", icon: HeartHandshake },
  { t: "You see suitable suggestions", b: "Relevant support worker profiles are proposed to you — with the reasoning behind each one.", icon: MessageCircle },
  { t: "You decide what happens next", b: "Start an enquiry, ask questions, or decline. Nothing proceeds without your agreement.", icon: Check },
  { t: "Bookings and paperwork live together", b: "Dates, notes, agreements and payments are managed in one place.", icon: CalendarDays },
];

export default function ForFamiliesPage() {
  return (
    <>
      <PageHero
        eyebrow="For families"
        title={
          <>
            Support arranged around{" "}
            <span className="brand-grad-text">your person.</span>
          </>
        }
        lead="Tell us about your needs and preferences, and let us help you explore suitable support worker connections across Worthing and Littlehampton."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/register/family">
            Find the Right Support <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href="/how-it-works" variant="secondary">
            How it works
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <span className="label text-quiet">01 — What you&apos;ll be asked</span>
              <h2 className="mt-4 font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-[1.12] text-[#16283d]">
                A short, honest conversation — not a wall of questions.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-quiet">
                Registration is split into five small steps with a progress bar.
                You can go back and edit anything before you submit, and you can
                save your answers rather than finishing in one sitting.
              </p>
              <ul className="mt-7 space-y-3">
                {whatWeAsk.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-[15.5px] leading-relaxed text-ink/85">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-[#0b6b73]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-line bg-haze/70 px-4 py-3.5 text-[13.5px] leading-relaxed text-quiet">
                We never ask for clinical or medical detail that isn&apos;t
                relevant to matching, and we don&apos;t ask you to choose a
                service from a fixed list of care categories.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[17px] font-extrabold text-navy">
                    Registration at a glance
                  </h3>
                  <StatusPill status="In progress" />
                </div>
                <ol className="mt-6 space-y-1">
                  {[
                    { n: "1", t: "Create account", d: "Name, email, phone, password" },
                    { n: "2", t: "About the person", d: "Who support is for, age, town" },
                    { n: "3", t: "Support requirements", d: "Type, description, days, times" },
                    { n: "4", t: "Personal preferences", d: "Interests, characteristics, communication" },
                    { n: "5", t: "Review and submit", d: "Check everything, then send" },
                  ].map((s) => (
                    <li key={s.n} className="flex gap-4 rounded-xl px-3 py-3 transition hover:bg-haze/60">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-display text-[13px] font-extrabold text-white">
                        {s.n}
                      </span>
                      <span>
                        <span className="block font-display text-[15px] font-bold text-navy">{s.t}</span>
                        <span className="block text-[13.5px] text-quiet">{s.d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-6">
                  <ButtonLink href="/register/family" className="w-full">
                    Start registration <ArrowRight size={16} />
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#f7fbfe] py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <span className="label text-quiet">02 — What happens next</span>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-[1.1] text-[#16283d]">
              From submitted requirements to arranged support.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {after.map((a, i) => (
              <Reveal key={a.t} delay={0.06 * i}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-soft ring-1 ring-line">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lav text-iris">
                    <a.icon size={20} />
                  </span>
                  <span className="mt-4 block font-display text-[16px] font-extrabold text-navy">{a.t}</span>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-quiet">{a.b}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 grid gap-5 rounded-[22px] bg-navy p-7 text-white sm:grid-cols-3 sm:p-9">
              {[
                { icon: Wallet, t: "Transparent payments", b: "Payment records, statuses and receipts are visible to you at all times." },
                { icon: FileText, t: "Agreements in one place", b: "Documents and their signing status are tracked, not scattered over email." },
                { icon: MessageCircle, t: "Messages stay in the platform", b: "Enquiries and conversations are kept together against each connection." },
              ].map((c) => (
                <div key={c.t} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/12 text-aqua">
                    <c.icon size={20} />
                  </span>
                  <span>
                    <span className="block font-display text-[15.5px] font-extrabold">{c.t}</span>
                    <span className="mt-1.5 block text-[14px] leading-relaxed text-[#C4DAF0]">{c.b}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex flex-col items-center gap-4 text-center">
              <h3 className="max-w-lg font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold leading-tight text-navy">
                Ready to tell us what you&apos;re looking for?
              </h3>
              <ButtonLink href="/register/family">
                Find the Right Support <ArrowRight size={16} />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
