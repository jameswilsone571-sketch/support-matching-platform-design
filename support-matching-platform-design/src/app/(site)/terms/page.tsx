import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/ui";

export const metadata = { title: "Terms and Conditions" };

const sections = [
  {
    t: "About these terms",
    b: "These terms describe the proposed basis on which Lean On Us provides a support matching service to families, individuals and self-employed support workers. They are a design draft and have not been confirmed by the business.",
  },
  {
    t: "The service",
    b: "Lean On Us introduces families and individuals to self-employed support workers. Lean On Us does not itself employ support workers, and does not provide care, clinical or medical services. Any support arrangement is agreed directly between the family or individual and the self-employed support worker.",
  },
  {
    t: "Registration",
    b: "You agree to provide accurate, up-to-date information and to keep it current. Support worker accounts are subject to review before any profile is proposed to families, and access may be paused where information is incomplete or requires clarification.",
  },
  {
    t: "Matching and introductions",
    b: "Matches are proposed following human review of the information supplied by both parties. No particular match, outcome, compatibility level or volume of introductions is guaranteed. Either party may decline to proceed.",
  },
  {
    t: "Bookings, payments and commission",
    b: "Bookings, agreements and payments are handled through the platform, subject to the agreed service process. The platform commission rate and payout rules are configurable by the organisation and are not finalised in this draft. Payment processing is expected to be provided by a third-party provider such as Stripe, subject to implementation and client approval.",
  },
  {
    t: "Agreements and documents",
    b: "Contract templates, privacy notices and booking terms shown in this prototype are placeholders. Final legal wording must be supplied or approved separately by the business before any document is issued for signature.",
  },
  {
    t: "Acceptable use",
    b: "Users must treat other people's information confidentially, use the messaging facility appropriately, and not attempt to bypass the platform to avoid the agreed process where that process is a condition of use.",
  },
  {
    t: "Liability and governing law",
    b: "Limitation of liability, complaints handling and governing law (England and Wales) clauses will be finalised with the business's legal advice before launch.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and conditions"
        lead="The proposed terms of use for the Lean On Us platform. This draft is a starting point for review — it requires client approval and legal review before publication."
        tone="purple"
      />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[820px] px-5 lg:px-8">
          <div className="mb-8 rounded-xl border border-dashed border-[#e2cdf2] bg-lav px-5 py-4 text-[14px] leading-relaxed text-quiet">
            <strong className="font-display text-orchid">Draft for approval.</strong>{" "}
            Nothing here is a confirmed business policy. Items requiring a
            decision are marked as proposed.
          </div>
          <div className="space-y-8">
            {sections.map((s, i) => (
              <Reveal key={s.t} delay={0.03 * i}>
                <article>
                  <h2 className="flex items-baseline gap-3 font-display text-[19px] font-extrabold text-navy">
                    <span className="label text-iris">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.75] text-quiet">{s.b}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
