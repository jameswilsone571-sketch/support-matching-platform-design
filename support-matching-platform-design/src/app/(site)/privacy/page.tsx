import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/ui";

export const metadata = { title: "Privacy Policy" };

const sections = [
  {
    t: "Who we are",
    b: "Lean On Us is a support matching service operating in West Sussex, United Kingdom. For the purposes of UK data protection law, Lean On Us is the controller of the personal information described on this page.",
  },
  {
    t: "What we collect",
    b: "Account details (name, email address, phone number), information about the person receiving support (age range, town or postcode, preferences and requirements), support worker profile information (experience, qualifications, training, interests, availability, location), and records of enquiries, messages, bookings, agreements and payments.",
  },
  {
    t: "Why we use it",
    b: "To respond to enquiries, create and manage accounts, identify and review potential matches, facilitate communication between families and support workers, manage bookings and payments, and to maintain accurate records of matching decisions.",
  },
  {
    t: "Our lawful bases",
    b: "Consent (where you have given it), performance of a contract, and legitimate interests in operating a safe, well-run matching service. Special category information, where it is genuinely needed for matching, will be processed on the basis of explicit consent.",
  },
  {
    t: "Who sees your information",
    b: "Information is shared only with the parties authorised to see it — for example, a family sees a proposed support worker's professional profile, and a support worker sees the general requirements of an enquiry they are being considered for. Sensitive contact details are not exposed to users who are not authorised to view them.",
  },
  {
    t: "How long we keep it",
    b: "Retention periods are being finalised with the business. Records will be kept only for as long as needed for the purpose they were collected for, and thereafter for any legal or accounting obligation.",
  },
  {
    t: "Your rights",
    b: "Under UK GDPR you may have the right to access, correct, erase, restrict or object to the use of your personal information, and to receive a copy of it in a portable format. You may withdraw consent at any time.",
  },
  {
    t: "Cookies and analytics",
    b: "This prototype does not set advertising cookies. Any analytics or cookie usage on the live service will be described here and, where required, presented for consent before it is set.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        lead="How personal information is handled across the Lean On Us platform. This draft is a proposed starting point for review and approval — it has not been confirmed by the business."
      />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[820px] px-5 lg:px-8">
          <div className="mb-8 rounded-xl border border-dashed border-[#c3d3e4] bg-haze/70 px-5 py-4 text-[14px] leading-relaxed text-quiet">
            <strong className="font-display text-navy">Draft for approval.</strong>{" "}
            Final wording, retention periods and processor details must be
            supplied or approved before this page goes live.
          </div>
          <div className="space-y-8">
            {sections.map((s, i) => (
              <Reveal key={s.t} delay={0.03 * i}>
                <article>
                  <h2 className="flex items-baseline gap-3 font-display text-[19px] font-extrabold text-navy">
                    <span className="label text-aqua">{String(i + 1).padStart(2, "0")}</span>
                    {s.t}
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.75] text-quiet">{s.b}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 border-t border-line pt-6 text-[14px] text-quiet">
            Questions about your information: use the{" "}
            <a href="/contact" className="font-semibold text-brand underline underline-offset-2">
              contact form
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
