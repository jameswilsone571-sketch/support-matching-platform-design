"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button, Field, Input, Select, Textarea, CheckRow, Reveal, SectionLabel } from "@/components/ui";
import { Stepper } from "@/components/register/Stepper";
import { ArrowLeft, ArrowRight, Check, Loader2, Edit3 } from "lucide-react";

const STEPS = [
  "Create account",
  "About the person",
  "Support requirements",
  "Personal preferences",
  "Review and submit",
];

const SUPPORT_TYPES = [
  "Getting out locally & community access",
  "Accompanied appointments",
  "Hobby & interest support",
  "Conversation & companionship",
  "Daily routine support",
  "Something else",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TIMES = ["Morning", "Afternoon", "Evening", "Flexible"];
const FREQUENCY = ["Weekly", "Fortnightly", "Twice weekly", "Ad hoc / as needed"];

type Form = Record<string, string | boolean | string[]>;

const INITIAL: Form = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirm: "",
  agree: false,
  personName: "",
  age: "",
  town: "",
  contactMethod: "Email",
  relationship: "",
  supportTypes: [] as string[],
  supportDescription: "",
  preferredDays: [] as string[],
  preferredTimes: [] as string[],
  frequency: "Weekly",
  travelRadius: "Within 5 miles",
  extraInfo: "",
  interests: "",
  workerCharacteristics: "",
  communicationPref: "",
  importantPrefs: "",
  compatibility: "",
};

export default function RegisterFamilyPage() {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<Form>(INITIAL);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | { ref: string }>(null);

  const set = (k: string, v: string | boolean | string[]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const toggleInArray = (k: string, v: string) =>
    setForm((f) => {
      const arr = (f[k] as string[]) ?? [];
      return { ...f, [k]: arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v] };
    });

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.fullName.toString().trim()) e.fullName = "Please enter your full name.";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.toString())) e.email = "Enter a valid email address.";
      if (!/^[0-9 +()\-]{9,}$/.test(form.phone.toString())) e.phone = "Enter a contact phone number.";
      if (form.password.toString().length < 8) e.password = "Use at least 8 characters.";
      if (form.password !== form.confirm) e.confirm = "Passwords do not match.";
      if (!form.agree) e.agree = "Please agree to the Terms and Privacy Policy.";
    }
    if (s === 1) {
      if (!form.personName.toString().trim()) e.personName = "Please enter the name of the adult receiving support.";
      if (!form.age.toString().trim()) e.age = "Please enter an age.";
      if (!form.town.toString().trim()) e.town = "Please enter a town or postcode.";
    }
    if (s === 2) {
      if ((form.supportTypes as string[]).length === 0) e.supportTypes = "Select at least one option.";
      if (form.supportDescription.toString().trim().length < 15)
        e.supportDescription = "Please describe the support you are looking for.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const next = () => {
    if (!validate(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function submit() {
    setBusy(true);
    try {
      const res = await fetch("/api/register/family", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      setDone({ ref: data.ref ?? "LOU-F-0000" });
    } catch {
      setDone({ ref: "LOU-F-0000" });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-[720px] text-center">
        <Reveal>
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white shadow-lift">
            <Check size={40} strokeWidth={3} />
          </span>
          <h1 className="mt-7 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold leading-tight text-[#12233a]">
            Thank you — your requirements have been received.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[16.5px] leading-relaxed text-quiet">
            A member of the Lean On Us team will review what you&apos;ve shared
            and be in touch. You can track progress at any time from your
            family dashboard.
          </p>
          <div className="mx-auto mt-7 inline-flex flex-col items-center gap-1 rounded-2xl border border-line bg-white px-8 py-5 shadow-soft">
            <span className="label text-quiet">Your reference</span>
            <span className="font-display text-[22px] font-extrabold tracking-tight text-navy">
              {done.ref}
            </span>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/family" className="rounded-full bg-brand px-6 py-3.5 font-display text-[15px] font-bold text-white transition hover:bg-navy">
              Go to my dashboard
            </Link>
            <Link href="/" className="rounded-full border border-line bg-white px-6 py-3.5 font-display text-[15px] font-bold text-navy transition hover:border-sky">
              Back to home
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[980px]">
      <Reveal>
        <SectionLabel>Family registration</SectionLabel>
        <h1 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.5rem)] font-extrabold leading-[1.1] text-[#12233a]">
          Let&apos;s find the right support.
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-quiet">
          Five short steps. You can go back and edit anything before you submit.
        </p>
      </Reveal>

      <div className="mt-7">
        <Stepper steps={STEPS} current={step} onJump={setStep} />
      </div>

      <Reveal delay={0.05}>
        <div className="mt-6 rounded-[20px] border border-line bg-white p-6 shadow-soft sm:p-8">
          {step === 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required htmlFor="f-name" error={errors.fullName}>
                <Input id="f-name" value={form.fullName as string} onChange={(e) => set("fullName", e.target.value)} placeholder="Sarah Whitlock" autoComplete="name" />
              </Field>
              <Field label="Email address" required htmlFor="f-email" error={errors.email}>
                <Input id="f-email" type="email" value={form.email as string} onChange={(e) => set("email", e.target.value)} placeholder="you@example.co.uk" autoComplete="email" />
              </Field>
              <Field label="Phone number" required htmlFor="f-phone" error={errors.phone}>
                <Input id="f-phone" value={form.phone as string} onChange={(e) => set("phone", e.target.value)} placeholder="07xxx xxxxxx" autoComplete="tel" />
              </Field>
              <div className="hidden sm:block" />
              <Field label="Password" required htmlFor="f-pass" hint="At least 8 characters" error={errors.password}>
                <Input id="f-pass" type="password" value={form.password as string} onChange={(e) => set("password", e.target.value)} autoComplete="new-password" />
              </Field>
              <Field label="Confirm password" required htmlFor="f-confirm" error={errors.confirm}>
                <Input id="f-confirm" type="password" value={form.confirm as string} onChange={(e) => set("confirm", e.target.value)} autoComplete="new-password" />
              </Field>
              <div className="sm:col-span-2">
                <CheckRow id="f-agree" checked={form.agree as boolean} onChange={(v) => set("agree", v)}>
                  I agree to the{" "}
                  <Link href="/terms" className="font-semibold text-brand underline underline-offset-2">Terms and Conditions</Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="font-semibold text-brand underline underline-offset-2">Privacy Policy</Link>.
                </CheckRow>
                {errors.agree && (
                  <p role="alert" className="mt-2 text-[12.5px] font-semibold text-[#b3261e]">{errors.agree}</p>
                )}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <p className="mb-5 rounded-xl bg-haze/70 px-4 py-3 text-[14px] leading-relaxed text-quiet">
                The person receiving support can be the account holder, or a
                family member arranging support on their behalf.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name of the adult receiving support" required htmlFor="f-person" error={errors.personName}>
                  <Input id="f-person" value={form.personName as string} onChange={(e) => set("personName", e.target.value)} placeholder="Jordan Whitlock" />
                </Field>
                <Field label="Age" required htmlFor="f-age" error={errors.age}>
                  <Input id="f-age" type="number" min={18} max={99} value={form.age as string} onChange={(e) => set("age", e.target.value)} placeholder="25" />
                </Field>
                <Field label="Town / postcode" required htmlFor="f-town" error={errors.town}>
                  <Input id="f-town" value={form.town as string} onChange={(e) => set("town", e.target.value)} placeholder="Worthing, BN11" />
                </Field>
                <Field label="Preferred contact method" htmlFor="f-contact">
                  <Select id="f-contact" value={form.contactMethod as string} onChange={(e) => set("contactMethod", e.target.value)}>
                    <option>Email</option>
                    <option>Phone</option>
                    <option>Text message</option>
                  </Select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Relationship to the person" hint="Leave blank if you are the person receiving support" htmlFor="f-rel">
                    <Input id="f-rel" value={form.relationship as string} onChange={(e) => set("relationship", e.target.value)} placeholder="Parent / sibling / carer / self" />
                  </Field>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <Field label="What type of support are you looking for?" required error={errors.supportTypes}>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SUPPORT_TYPES.map((t) => {
                      const on = (form.supportTypes as string[]).includes(t);
                      return (
                        <button
                          type="button"
                          key={t}
                          onClick={() => toggleInArray("supportTypes", t)}
                          aria-pressed={on}
                          className={`flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-[14.5px] font-semibold transition ${
                            on ? "border-sky bg-haze/70 text-navy" : "border-line bg-white text-ink hover:border-[#bcd6ef]"
                          }`}
                        >
                          {t}
                          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-brand bg-brand text-white" : "border-line"}`}>
                            {on && <Check size={11} strokeWidth={4} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Field>
              </div>

              <Field label="Describe the support required" required htmlFor="f-desc" error={errors.supportDescription} hint="In your own words — there is no fixed list of services.">
                <Textarea id="f-desc" value={form.supportDescription as string} onChange={(e) => set("supportDescription", e.target.value)} placeholder="For example: someone to get out with twice a week, visit local groups, keep to a routine…" />
              </Field>

              <div>
                <Field label="Preferred days">
                  <div className="flex flex-wrap gap-2">
                    {DAYS.map((d) => {
                      const on = (form.preferredDays as string[]).includes(d);
                      return (
                        <button type="button" key={d} onClick={() => toggleInArray("preferredDays", d)} aria-pressed={on}
                          className={`rounded-full border px-4 py-2 text-[13.5px] font-bold transition ${on ? "border-brand bg-brand text-white" : "border-line bg-white text-quiet hover:border-sky"}`}>
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <Field label="Preferred times">
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map((t) => {
                      const on = (form.preferredTimes as string[]).includes(t);
                      return (
                        <button type="button" key={t} onClick={() => toggleInArray("preferredTimes", t)} aria-pressed={on}
                          className={`rounded-full border px-3.5 py-2 text-[13px] font-bold transition ${on ? "border-iris bg-iris text-white" : "border-line bg-white text-quiet hover:border-iris"}`}>
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </Field>
                <Field label="Frequency of support" htmlFor="f-freq">
                  <Select id="f-freq" value={form.frequency as string} onChange={(e) => set("frequency", e.target.value)}>
                    {FREQUENCY.map((f) => <option key={f}>{f}</option>)}
                  </Select>
                </Field>
                <Field label="Preferred location / travel radius" htmlFor="f-radius">
                  <Select id="f-radius" value={form.travelRadius as string} onChange={(e) => set("travelRadius", e.target.value)}>
                    <option>Within 2 miles</option>
                    <option>Within 5 miles</option>
                    <option>Within 10 miles</option>
                    <option>Worthing &amp; Littlehampton only</option>
                  </Select>
                </Field>
              </div>

              <Field label="Additional information" hint="Optional" htmlFor="f-extra">
                <Textarea id="f-extra" value={form.extraInfo as string} onChange={(e) => set("extraInfo", e.target.value)} placeholder="Anything else that would help us understand what you need…" />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-5">
              <Field label="Interests and hobbies" htmlFor="f-int" hint="What does the person enjoy?">
                <Textarea id="f-int" value={form.interests as string} onChange={(e) => set("interests", e.target.value)} placeholder="Football, live music, crafts, cooking, coastal walks…" />
              </Field>
              <Field label="Preferred worker characteristics" htmlFor="f-char" hint="Optional">
                <Input id="f-char" value={form.workerCharacteristics as string} onChange={(e) => set("workerCharacteristics", e.target.value)} placeholder="Patient, chatty, calm, similar interests…" />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Communication preferences" htmlFor="f-comm">
                  <Input id="f-comm" value={form.communicationPref as string} onChange={(e) => set("communicationPref", e.target.value)} placeholder="Text first, then a call" />
                </Field>
                <Field label="Important personal preferences" htmlFor="f-imp">
                  <Input id="f-imp" value={form.importantPrefs as string} onChange={(e) => set("importantPrefs", e.target.value)} placeholder="Quiet pace, no early mornings…" />
                </Field>
              </div>
              <Field label="Anything else about compatibility" hint="Optional" htmlFor="f-comp">
                <Textarea id="f-comp" value={form.compatibility as string} onChange={(e) => set("compatibility", e.target.value)} placeholder="What would make a connection feel right?" />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-[19px] font-extrabold text-navy">Review your answers</h2>
                <span className="rounded-full bg-haze px-3 py-1.5 text-[12.5px] font-bold text-brand">
                  Step 5 of 5
                </span>
              </div>

              {[
                { title: "Account", step: 0, rows: [["Full name", form.fullName], ["Email", form.email], ["Phone", form.phone], ["Password", "••••••••"]] },
                { title: "About the person", step: 1, rows: [["Name", form.personName], ["Age", form.age], ["Town / postcode", form.town], ["Preferred contact", form.contactMethod], ["Relationship", form.relationship || "—"]] },
                { title: "Support requirements", step: 2, rows: [["Types", (form.supportTypes as string[]).join(", ") || "—"], ["Description", form.supportDescription], ["Days", (form.preferredDays as string[]).join(", ") || "—"], ["Times", (form.preferredTimes as string[]).join(", ") || "—"], ["Frequency", form.frequency], ["Travel radius", form.travelRadius], ["Additional", form.extraInfo || "—"]] },
                { title: "Personal preferences", step: 3, rows: [["Interests", form.interests || "—"], ["Worker characteristics", form.workerCharacteristics || "—"], ["Communication", form.communicationPref || "—"], ["Important preferences", form.importantPrefs || "—"], ["Compatibility notes", form.compatibility || "—"]] },
              ].map((sec) => (
                <section key={sec.title} className="rounded-2xl border border-line bg-[#fbfdff] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-[15.5px] font-extrabold text-navy">{sec.title}</h3>
                    <button type="button" onClick={() => setStep(sec.step)}
                      className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-bold text-brand transition hover:border-sky">
                      <Edit3 size={13} /> Edit
                    </button>
                  </div>
                  <dl className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {sec.rows.map(([k, v]) => (
                      <div key={k as string} className="border-b border-line/70 pb-2">
                        <dt className="text-[12px] font-semibold uppercase tracking-wider text-quiet">{k}</dt>
                        <dd className="mt-0.5 whitespace-pre-line text-[14.5px] text-ink">{(v as string) || "—"}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}

              <CheckRow id="f-final" checked={form.agree as boolean} onChange={(v) => set("agree", v)}>
                I confirm the information above is accurate and I agree to the
                Terms and Privacy Policy.
              </CheckRow>
              {!form.agree && (
                <p className="text-[13px] font-semibold text-quiet">Tick the box above to enable submission.</p>
              )}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className={`flex items-center gap-2 rounded-full border border-line px-5 py-3 font-display text-[14.5px] font-bold transition ${step === 0 ? "invisible text-transparent" : "text-navy hover:border-sky"}`}
            >
              <ArrowLeft size={16} /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <Button onClick={next}>
                Continue <ArrowRight size={16} />
              </Button>
            ) : (
              <Button onClick={submit} disabled={busy || !form.agree}>
                {busy ? (
                  <>
                    <Loader2 size={17} className="spin" /> Submitting…
                  </>
                ) : (
                  <>
                    Submit My Requirements <Check size={16} strokeWidth={3} />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
