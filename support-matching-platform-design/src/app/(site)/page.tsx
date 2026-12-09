import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  MapPin,
  Users,
  ClipboardList,
  Sparkles,
  CalendarDays,
  MessageCircle,
  Compass,
  Home as HomeIcon,
  Check,
  ShieldCheck,
  Route,
  UserRound,
} from "lucide-react";
import { ButtonLink, Reveal, SectionLabel, SampleTag, StatusPill } from "@/components/ui";
import { MatchingBand } from "@/components/home/MatchingBand";
import { FAMILY_STEPS, WHY_CARDS, SAMPLE_WORKERS, SERVICE_AREAS } from "@/lib/data";

const iconMap = {
  heart: HeartHandshake,
  pin: MapPin,
  user: UserRound,
  clipboard: ClipboardList,
};

export default function HomePage() {
  return (
    <>
      {/* ───────────── 02 · HERO ───────────── */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(900px 460px at 82% -8%, #E4F6F8 0%, transparent 62%), radial-gradient(700px 420px at 4% 8%, #EFF7FD 0%, transparent 58%)",
          }}
        />
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
          <div>
            <Reveal>
              <SectionLabel>Person-centred support matching</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-6 font-display text-[clamp(2.35rem,5.4vw,4.15rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#12233a]">
                Finding the right support starts with the{" "}
                <span className="brand-grad-text">right connection.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-quiet sm:text-[18px]">
                Connecting families and individuals across West Sussex with
                self-employed support workers who understand their needs,
                interests and individuality.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/register/family" className="w-full sm:w-auto">
                  Find the Right Support <ArrowRight size={17} />
                </ButtonLink>
                <ButtonLink href="/register/worker" variant="secondary" className="w-full sm:w-auto">
                  Become a Support Worker
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <ul className="mt-9 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
                {[
                  { icon: HeartHandshake, t: "Personalised connections" },
                  { icon: MapPin, t: "Local support network" },
                  { icon: Compass, t: "People-first approach" },
                ].map((i) => (
                  <li key={i.t} className="flex items-center gap-2.5 text-[14.5px] font-semibold text-ink/80">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mist text-[#0b6b73]">
                      <i.icon size={15} />
                    </span>
                    {i.t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* portrait with floating cards */}
          <Reveal delay={0.1} y={30} className="relative">
            <div className="relative mx-auto max-w-[460px] lg:max-w-none">
              <div
                className="absolute -inset-3 -z-10 rounded-[32px]"
                style={{
                  backgroundImage:
                    "linear-gradient(150deg,#14C6D0 0%,#087BD0 45%,#9824B5 100%)",
                  opacity: 0.16,
                }}
              />
              <img
                src="/images/hero.jpg"
                alt="A support worker and a young adult walking and talking along the West Sussex coast"
                className="aspect-[4/5] w-full rounded-[28px] object-cover shadow-lift"
              />

              <FloatingCard
                className="left-[-14px] top-8 sm:left-[-28px]"
                icon={<HeartHandshake size={16} />}
                title="Meaningful connections"
                sub="Matched on interests & fit"
              />
              <FloatingCard
                className="bottom-24 right-[-10px] sm:right-[-26px]"
                icon={<Sparkles size={16} />}
                title="Person-centred matching"
                sub="Reviewed by our team"
              />
              <FloatingCard
                className="bottom-[-18px] left-4 sm:left-10"
                icon={<MapPin size={16} />}
                title="Local support"
                sub="Worthing & Littlehampton"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── 03 · INTRODUCTION ───────────── */}
      <section className="border-t border-line bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <span className="label text-quiet">01 — Introduction</span>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.1] text-[#16283d]">
                More than just finding someone available.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-[17px] leading-[1.75] text-quiet lg:pt-9">
                At Lean On Us, we believe that good support starts with
                understanding the person. Our matching approach considers
                individual needs, interests and preferences to help create
                connections that feel right.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Individual Needs",
                body: "Every person has different preferences, interests and support requirements.",
                tint: "bg-haze text-brand",
              },
              {
                icon: HeartHandshake,
                title: "Meaningful Connections",
                body: "We focus on finding suitable connections rather than simply matching available hours.",
                tint: "bg-lav text-iris",
              },
              {
                icon: MapPin,
                title: "Local Support",
                body: "Building connections within the local community across Worthing and Littlehampton.",
                tint: "bg-mist text-[#0b6b73]",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={0.06 * i}>
                <div className="group h-full rounded-2xl border border-line bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.tint}`}
                  >
                    <c.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-[18px] font-extrabold text-navy">
                    {c.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-quiet">
                    {c.body}
                  </p>
                  <span className="mt-5 block h-px w-10 bg-gradient-to-r from-sky to-aqua transition-all duration-300 group-hover:w-20" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 04 · CHOOSE YOUR JOURNEY ───────────── */}
      <section className="bg-[#f7fbfe] py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="label text-quiet">02 — Choose your journey</span>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.1] text-[#16283d]">
                  Two ways to be part of Lean On Us.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-quiet">
                Whether you are looking for support or offering it, the journey
                starts with a short, guided registration.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <JourneyCard
              eyebrow="For families"
              title="Looking for the right support?"
              body="Tell us about your needs and preferences, and let us help you explore suitable support worker connections."
              cta="Find Support"
              href="/register/family"
              img="/images/family-journey.jpg"
              alt="A family talking with a support worker at a kitchen table"
              delay={0}
            />
            <JourneyCard
              eyebrow="For support workers"
              title="Want to make a difference?"
              body="Join a growing network of independent support workers and connect with families looking for personalised support."
              cta="Join as a Support Worker"
              href="/register/worker"
              img="/images/worker-a.jpg"
              alt="A friendly self-employed support worker outdoors"
              delay={0.08}
              purple
            />
          </div>
        </div>
      </section>

      {/* ───────────── 05 · HOW IT WORKS ───────────── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="label text-quiet">03 — How it works</span>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.1] text-[#16283d]">
                Four steps from enquiry to arranged support.
              </h2>
            </div>
          </Reveal>

          {/* desktop timeline */}
          <div className="relative mt-14 hidden lg:block">
            <div className="absolute left-0 right-0 top-[26px] h-[2px] bg-gradient-to-r from-aqua via-sky to-iris opacity-40" />
            <ol className="relative grid grid-cols-4 gap-6">
              {FAMILY_STEPS.map((s, i) => (
                <Reveal key={s.n} delay={0.08 * i}>
                  <li className="group">
                    <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 border-white bg-brand font-display text-[15px] font-extrabold text-white shadow-soft transition duration-300 group-hover:-translate-y-1 group-hover:bg-iris">
                      {s.n}
                    </span>
                    <h3 className="mt-5 font-display text-[18.5px] font-extrabold text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-quiet">
                      {s.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* mobile / tablet vertical timeline */}
          <ol className="mt-10 space-y-6 lg:hidden">
            {FAMILY_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={0.05 * i}>
                <li className="relative flex gap-4 pl-1">
                  <div className="flex flex-col items-center">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand font-display text-[14px] font-extrabold text-white">
                      {s.n}
                    </span>
                    {i < FAMILY_STEPS.length - 1 && (
                      <span className="mt-2 w-px flex-1 bg-gradient-to-b from-sky to-aqua/30" />
                    )}
                  </div>
                  <div className="pb-2">
                    <h3 className="font-display text-[17px] font-extrabold text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-quiet">
                      {s.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── 06 · MATCHING APPROACH ───────────── */}
      <MatchingBand />

      {/* ───────────── 07 · SUPPORT WORKER INTRODUCTION ───────────── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="label text-quiet">04 — The network</span>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.1] text-[#16283d]">
                  Meet the people behind meaningful support.
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <SampleTag />
                <ButtonLink href="/for-support-workers#network" variant="secondary">
                  Explore Support Workers <ArrowRight size={16} />
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SAMPLE_WORKERS.map((w, i) => (
              <Reveal key={w.id} delay={0.06 * i}>
                <article className="group h-full overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative">
                    <img
                      src={w.photo}
                      alt={`Sample profile photo of ${w.name}`}
                      className="h-52 w-full object-cover object-top"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-bold text-navy backdrop-blur">
                      {w.town}
                    </span>
                    <span className="absolute right-3 top-3">
                      <SampleTag />
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-[19px] font-extrabold text-navy">
                        {w.name}
                      </h3>
                      <span className="flex items-center gap-1.5 rounded-full bg-haze px-2.5 py-1 text-[11.5px] font-bold text-brand">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            w.availabilityTone === "open"
                              ? "bg-[#12b48a] pulse-dot"
                              : w.availabilityTone === "weekends"
                                ? "bg-iris"
                                : "bg-[#e0a325]"
                          }`}
                        />
                        {w.availability}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] font-semibold text-quiet">
                      {w.experience}
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                      “{w.intro}”
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {w.skills.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-lav px-2.5 py-1 text-[11.5px] font-semibold text-orchid"
                        >
                          {s}
                        </span>
                      ))}
                      {w.interests.slice(0, 2).map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-mist px-2.5 py-1 text-[11.5px] font-semibold text-[#0b6b73]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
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

      {/* ───────────── 08 · WHY CHOOSE ───────────── */}
      <section className="border-y border-line bg-[#f7fbfe] py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="label text-quiet">05 — Why choose Lean On Us</span>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.1] text-[#16283d]">
                A calmer, more considered way to find support.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CARDS.map((c, i) => {
              const Icon = iconMap[c.icon as keyof typeof iconMap];
              return (
                <Reveal key={c.title} delay={0.05 * i}>
                  <div className="h-full rounded-2xl bg-white p-6 shadow-soft ring-1 ring-line transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-sky text-white">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 font-display text-[16.5px] font-extrabold leading-snug text-navy">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-quiet">
                      {c.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── 09 · LOCATION ───────────── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <div className="relative overflow-hidden rounded-[24px] shadow-lift">
                <img
                  src="/images/place.jpg"
                  alt="The West Sussex coastline near Worthing on a calm morning"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062E63]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5">
                  {SERVICE_AREAS.map((a) => (
                    <span
                      key={a}
                      className="flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-[13.5px] font-bold text-navy backdrop-blur"
                    >
                      <MapPin size={14} className="text-iris" /> {a}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <span className="label text-quiet">06 — Where we work</span>
              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.1] text-[#16283d]">
                Connecting local communities across West Sussex.
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.75] text-quiet">
                Our initial service areas are Worthing and Littlehampton, as
                shown in our current branding. Support connections are built
                within these communities so travel stays sensible for everyone
                involved.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {SERVICE_AREAS.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-line bg-white px-4 py-2 text-[14px] font-bold text-navy shadow-soft"
                  >
                    {a}
                  </span>
                ))}
                <span className="rounded-full border border-dashed border-[#c3d3e4] px-4 py-2 text-[14px] font-semibold text-quiet">
                  Additional areas — to be confirmed
                </span>
              </div>
              <p className="mt-6 rounded-xl border border-line bg-haze/60 px-4 py-3.5 text-[13.5px] leading-relaxed text-quiet">
                <strong className="font-display text-navy">
                  Proposed, subject to confirmation:
                </strong>{" "}
                service coverage will be managed from website settings so new
                areas can be added without a redesign. Wider coverage is not
                publicly claimed until confirmed.
              </p>
              <div className="mt-7">
                <ButtonLink href="/contact">
                  Talk to us <ArrowRight size={16} />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── 10 · CALL TO ACTION ───────────── */}
      <section className="px-5 pb-16 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-6 py-14 text-center sm:px-12 sm:py-20"
          style={{ backgroundImage: "linear-gradient(115deg,#0755A8 0%,#087BD0 42%,#9824B5 100%)" }}
        >
          <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-[#14C6D0]/25 blur-2xl" />
          <div className="relative">
            <Reveal>
              <h2 className="mx-auto max-w-2xl font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.08] text-white">
                Let&apos;s find the right connection.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-[#DCEBF9]">
                Whether you&apos;re looking for support or hoping to join our
                network, we&apos;d love to hear from you.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink
                  href="/register/family"
                  className="w-full bg-white text-brand hover:bg-mist sm:w-auto"
                >
                  Find Support <ArrowRight size={17} />
                </ButtonLink>
                <ButtonLink href="/register/worker" variant="outlineLight" className="w-full sm:w-auto">
                  Join as a Support Worker
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── local pieces ───────────────────────── */

function FloatingCard({
  className = "",
  icon,
  title,
  sub,
}: {
  className?: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div
      className={`absolute z-10 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-lift backdrop-blur sm:flex ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-sky text-white">
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[13.5px] font-extrabold text-navy">
          {title}
        </span>
        <span className="block text-[11.5px] text-quiet">{sub}</span>
      </span>
    </div>
  );
}

function JourneyCard({
  eyebrow,
  title,
  body,
  cta,
  href,
  img,
  alt,
  delay,
  purple,
}: {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  img: string;
  alt: string;
  delay: number;
  purple?: boolean;
}) {
  return (
    <Reveal delay={delay}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
        <div className="relative h-56 overflow-hidden sm:h-64">
          <img
            src={img}
            alt={alt}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: purple
                ? "linear-gradient(180deg, rgba(120,32,165,0.18) 0%, rgba(6,46,99,0.72) 100%)"
                : "linear-gradient(180deg, rgba(7,85,168,0.14) 0%, rgba(6,46,99,0.72) 100%)",
            }}
          />
          <span className="label absolute left-6 top-6 rounded-full bg-white/95 px-3.5 py-1.5 text-brand backdrop-blur">
            {eyebrow}
          </span>
          <h3 className="absolute inset-x-6 bottom-5 font-display text-[clamp(1.35rem,2.4vw,1.85rem)] font-extrabold leading-tight text-white">
            {title}
          </h3>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[15.5px] leading-relaxed text-quiet">{body}</p>
          <div className="mt-6 pt-1">
            <ButtonLink href={href} variant={purple ? "primary" : "primary"}>
              {cta} <ArrowRight size={16} />
            </ButtonLink>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
