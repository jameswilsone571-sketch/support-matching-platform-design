import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Reveal, SectionLabel } from "@/components/ui";
import { SERVICE_AREAS } from "@/lib/data";
import { ArrowRight, HeartHandshake, MapPin, Users, ShieldCheck, Compass } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Lean On Us"
        title={
          <>
            Support matching built around{" "}
            <span className="brand-grad-text">real people.</span>
          </>
        }
        lead="Lean On Us is a West Sussex support matching service. We connect families and individuals with self-employed support workers based on needs, interests, preferences and compatibility — not simply on who happens to be free."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/how-it-works">
            See how it works <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Talk to us
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
          <Reveal>
            <span className="label text-quiet">01 — Our philosophy</span>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.12] text-[#16283d]">
              “Local support connections, matched around real people – not just
              availability.”
            </h2>
            <p className="mt-6 text-[16.5px] leading-[1.75] text-quiet">
              Too often, finding support means scrolling a list of names and
              guessing whether someone will be a good fit. We think the process
              should start with the person: what they enjoy, how they like to
              communicate, the times that work for them, and the kind of
              personality they feel at ease with.
            </p>
            <p className="mt-4 text-[16.5px] leading-[1.75] text-quiet">
              Families and individuals tell us what matters to them. Independent
              support workers tell us about their experience, interests and
              availability. Our team then reviews both sides and proposes
              connections that make sense — with a written record of why.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[24px] shadow-lift">
              <img
                src="/images/about.jpg"
                alt="Two people talking on a bench beside the water in West Sussex"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062E63]/55 to-transparent" />
              <p className="absolute inset-x-5 bottom-5 font-display text-[15px] font-bold italic text-white">
                Connection first. Logistics second.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-[#f7fbfe] py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="label text-quiet">02 — What we stand for</span>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.1] text-[#16283d]">
                The principles behind every match.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                t: "Person-centred",
                b: "The individual's needs, interests and preferences lead the process — every step of it.",
              },
              {
                icon: Users,
                t: "Human-reviewed",
                b: "People review proposed connections. Nothing is auto-approved or scored with invented accuracy.",
              },
              {
                icon: ShieldCheck,
                t: "Careful with information",
                b: "Personal details are only shown to the people authorised to see them, in line with UK data protection expectations.",
              },
            ].map((p, i) => (
              <Reveal key={p.t} delay={0.06 * i}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-soft ring-1 ring-line">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-haze text-brand">
                    <p.icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-extrabold text-navy">{p.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-quiet">{p.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <span className="label text-quiet">03 — Who we are for</span>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.4rem)] font-extrabold leading-[1.12] text-[#16283d]">
                Adults aged 18–40, their families, and independent support
                workers.
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {SERVICE_AREAS.map((a) => (
                  <span
                    key={a}
                    className="flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-bold text-navy shadow-soft"
                  >
                    <MapPin size={14} className="text-iris" /> {a}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="divide-y divide-line rounded-2xl border border-line bg-white shadow-soft">
                {[
                  {
                    t: "Families and individuals",
                    b: "Looking for suitable support for an adult — whether you are the person receiving support or a family member arranging it on their behalf.",
                  },
                  {
                    t: "Self-employed support workers",
                    b: "Experienced, independent professionals who want to work locally and be matched with people they genuinely connect with.",
                  },
                  {
                    t: "West Sussex communities",
                    b: "Initial service areas are Worthing and Littlehampton, with the flexibility to add further areas as the business grows.",
                  },
                ].map((row) => (
                  <div key={row.t} className="p-6">
                    <dt className="flex items-center gap-2.5 font-display text-[16.5px] font-extrabold text-navy">
                      <Compass size={17} className="text-aqua" /> {row.t}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-quiet">{row.b}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[13.5px] leading-relaxed text-quiet">
                Lean On Us does not provide care or clinical services itself, and
                no regulatory registration, endorsement or accreditation is
                claimed on this site.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-haze px-6 py-10 text-center">
              <SectionLabel>Ready when you are</SectionLabel>
              <h3 className="max-w-xl font-display text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight text-navy">
                Tell us what matters, and we&apos;ll take it from there.
              </h3>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/register/family">Find the Right Support</ButtonLink>
                <ButtonLink href="/register/worker" variant="secondary">
                  Become a Support Worker
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
