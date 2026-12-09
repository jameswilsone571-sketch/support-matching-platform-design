"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Field, Input, Select, Textarea, CheckRow, Reveal, SectionLabel, StatusPill } from "@/components/ui";
import { Stepper } from "@/components/register/Stepper";
import { ArrowLeft, ArrowRight, Check, Loader2, Upload, FileText } from "lucide-react";

const STEPS = [
  "Account",
  "Professional profile",
  "Location & availability",
  "Interests & preferences",
  "Verification",
  "Review and submit",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type Form = Record<string, string | boolean | string[]>;

const INITIAL: Form = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  agree: false,
  photo: "",
  intro: "",
  experience: "",
  previousRoles: "",
  skills: "",
  qualifications: "",
  training: "",
  postcode: "",
  areas: [] as string[],
  radius: "Within 5 miles",
  days: [] as string[],
  hours: "",
  interests: "",
  supportType: "Community & social support",
  arrangements: "",
  communication: "",
  documents: [] as string[],
  checksAgreed: false,
};

const AREAS = ["Worthing", "Littlehampton", "Goring-by-Sea", "Ferring", "East Preston", "Lancing"];

export default function RegisterWorkerPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | { ref: string }>(null);

  const set = (k: string, v: string | boolean | string[]) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (k: string, v: string) =>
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
      if (!form.agree) e.agree = "Please agree to the Terms and Privacy Policy.";
    }
    if (s === 1) {
      if (form.intro.toString().trim().length < 20) e.intro = "Write a short introduction (at least 20 characters).";
      if (!form.experience.toString().trim()) e.experience = "Please summarise your experience.";
      if (!form.skills.toString().trim()) e.skills = "Please list your key skills.";
    }
    if (s === 2) {
      if (!form.postcode.toString().trim()) e.postcode = "Enter your home postcode.";
      if ((form.areas as string[]).length === 0) e.areas = "Select at least one working area.";
      if ((form.days as string[]).length === 0) e.days = "Select at least one available day.";
      if (!form.hours.toString().trim()) e.hours = "Tell us the hours you can usually work.";
    }
    if (s === 4) {
      if ((form.documents as string[]).length === 0) e.documents = "Add at least one document to submit for review.";
      if (!form.checksAgreed) e.checksAgreed = "Please confirm you are happy for these documents to be reviewed.";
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
      const res = await fetch("/api/register/worker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      setDone({ ref: data.ref ?? "LOU-W-0000" });
    } catch {
      setDone({ ref: "LOU-W-0000" });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-[720px] text-center">
        <Reveal>
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-iris text-white shadow-lift">
            <Check size={40} strokeWidth={3} />
          </span>
          <h1 className="mt-7 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-extrabold leading-tight text-[#12233a]">
            Thank you for joining Lean On Us.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[16.5px] leading-relaxed text-quiet">
            Your profile has been submitted for review. We&apos;ll be in touch if
            we need anything further — you can track your verification status
            from your dashboard.
          </p>
          <div className="mt-6 flex justify-center">
            <StatusPill status="Under Review" />
          </div>
          <div className="mx-auto mt-6 inline-flex flex-col items-center gap-1 rounded-2xl border border-line bg-white px-8 py-5 shadow-soft">
            <span className="label text-quiet">Your reference</span>
            <span className="font-display text-[22px] font-extrabold tracking-tight text-navy">{done.ref}</span>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/worker" className="rounded-full bg-iris px-6 py-3.5 font-display text-[15px] font-bold text-white transition hover:bg-orchid">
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
        <SectionLabel tone="purple">Support worker registration</SectionLabel>
        <h1 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.5rem)] font-extrabold leading-[1.1] text-[#12233a]">
          Build your professional profile.
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-quiet">
          Six short steps. Your profile is reviewed by our team before it is
          proposed to families.
        </p>
      </Reveal>

      <div className="mt-7">
        <Stepper steps={STEPS} current={step} onJump={(i) => i < step && setStep(i)} />
      </div>

      <Reveal delay={0.05}>
        <div className="mt-6 rounded-[20px] border border-line bg-white p-6 shadow-soft sm:p-8">
          {step === 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required htmlFor="w-name" error={errors.fullName}>
                <Input id="w-name" value={form.fullName as string} onChange={(e) => set("fullName", e.target.value)} placeholder="Alex Merrow" autoComplete="name" />
              </Field>
              <Field label="Email address" required htmlFor="w-email" error={errors.email}>
                <Input id="w-email" type="email" value={form.email as string} onChange={(e) => set("email", e.target.value)} placeholder="you@example.co.uk" autoComplete="email" />
              </Field>
              <Field label="Phone number" required htmlFor="w-phone" error={errors.phone}>
                <Input id="w-phone" value={form.phone as string} onChange={(e) => set("phone", e.target.value)} placeholder="07xxx xxxxxx" autoComplete="tel" />
              </Field>
              <Field label="Password" required hint="At least 8 characters" htmlFor="w-pass" error={errors.password}>
                <Input id="w-pass" type="password" value={form.password as string} onChange={(e) => set("password", e.target.value)} autoComplete="new-password" />
              </Field>
              <div className="sm:col-span-2">
                <CheckRow id="w-agree" checked={form.agree as boolean} onChange={(v) => set("agree", v)}>
                  I agree to the{" "}
                  <Link href="/terms" className="font-semibold text-brand underline underline-offset-2">Terms</Link> and{" "}
                  <Link href="/privacy" className="font-semibold text-brand underline underline-offset-2">Privacy Policy</Link>.
                </CheckRow>
                {errors.agree && <p role="alert" className="mt-2 text-[12.5px] font-semibold text-[#b3261e]">{errors.agree}</p>}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[#c3d3e4] bg-[#f9fcfe] p-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-haze text-brand">
                  {form.photo ? (
                    <img src={form.photo as string} alt="Profile preview" className="h-full w-full object-cover" />
                  ) : (
                    <Upload size={22} />
                  )}
                </div>
                <div>
                  <p className="font-display text-[15px] font-extrabold text-navy">Profile photograph</p>
                  <p className="mt-1 text-[13.5px] text-quiet">JPG or PNG, at least 400×400px, clear and recent.</p>
                  <label className="mt-3 inline-flex cursor-pointer rounded-full bg-brand px-4 py-2 text-[13.5px] font-bold text-white transition hover:bg-navy">
                    Choose file
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) set("photo", URL.createObjectURL(f));
                      }}
                    />
                  </label>
                </div>
              </div>

              <Field label="Short introduction" required htmlFor="w-intro" error={errors.intro} hint="A few sentences about you and why you do this work.">
                <Textarea id="w-intro" value={form.intro as string} onChange={(e) => set("intro", e.target.value)} placeholder="I'm a self-employed support worker based in Worthing…" />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Experience" required htmlFor="w-exp" error={errors.experience}>
                  <Textarea id="w-exp" value={form.experience as string} onChange={(e) => set("experience", e.target.value)} placeholder="4 years supporting adults in community settings…" />
                </Field>
                <Field label="Previous relevant roles" htmlFor="w-roles">
                  <Textarea id="w-roles" value={form.previousRoles as string} onChange={(e) => set("previousRoles", e.target.value)} placeholder="Support worker, community mentor…" />
                </Field>
                <Field label="Skills" required htmlFor="w-skills" error={errors.skills} hint="Comma separated">
                  <Textarea id="w-skills" value={form.skills as string} onChange={(e) => set("skills", e.target.value)} placeholder="Community outings, planning, cooking…" />
                </Field>
                <Field label="Qualifications" htmlFor="w-qual" hint="Comma separated">
                  <Textarea id="w-qual" value={form.qualifications as string} onChange={(e) => set("qualifications", e.target.value)} placeholder="Relevant college qualification, first aid…" />
                </Field>
              </div>
              <Field label="Relevant training" htmlFor="w-train" hint="Courses or training you have completed">
                <Input id="w-train" value={form.training as string} onChange={(e) => set("training", e.target.value)} placeholder="Safeguarding awareness, manual handling…" />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Home postcode" required htmlFor="w-pc" error={errors.postcode}>
                  <Input id="w-pc" value={form.postcode as string} onChange={(e) => set("postcode", e.target.value)} placeholder="BN11 1AA" autoComplete="postal-code" />
                </Field>
                <Field label="Travel radius" htmlFor="w-rad">
                  <Select id="w-rad" value={form.radius as string} onChange={(e) => set("radius", e.target.value)}>
                    <option>Within 2 miles</option>
                    <option>Within 5 miles</option>
                    <option>Within 10 miles</option>
                    <option>Within 15 miles</option>
                  </Select>
                </Field>
              </div>

              <Field label="Preferred working areas" required error={errors.areas}>
                <div className="flex flex-wrap gap-2.5">
                  {AREAS.map((a) => {
                    const on = (form.areas as string[]).includes(a);
                    return (
                      <button type="button" key={a} onClick={() => toggle("areas", a)} aria-pressed={on}
                        className={`rounded-full border px-4 py-2.5 text-[13.5px] font-bold transition ${on ? "border-brand bg-brand text-white" : "border-line bg-white text-quiet hover:border-sky"}`}>
                        {a}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Available days" required error={errors.days}>
                <div className="flex flex-wrap gap-2.5">
                  {DAYS.map((d) => {
                    const on = (form.days as string[]).includes(d);
                    return (
                      <button type="button" key={d} onClick={() => toggle("days", d)} aria-pressed={on}
                        className={`h-12 w-14 rounded-xl border-2 font-display text-[14px] font-extrabold transition ${on ? "border-iris bg-iris text-white" : "border-line bg-white text-quiet hover:border-iris"}`}>
                        {d}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Available hours" required htmlFor="w-hours" error={errors.hours} hint="For example: 9am–1pm weekdays, 10am–4pm weekends">
                <Input id="w-hours" value={form.hours as string} onChange={(e) => set("hours", e.target.value)} placeholder="13:00 – 18:00, Tue & Thu" />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-5">
              <Field label="Personal interests" htmlFor="w-int" hint="Families often connect over shared interests">
                <Textarea id="w-int" value={form.interests as string} onChange={(e) => set("interests", e.target.value)} placeholder="Football, live music, cooking, walking…" />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Preferred type of support work" htmlFor="w-type">
                  <Select id="w-type" value={form.supportType as string} onChange={(e) => set("supportType", e.target.value)}>
                    <option>Community &amp; social support</option>
                    <option>Hobby &amp; interest support</option>
                    <option>Accompanied appointments</option>
                    <option>Daily routine support</option>
                    <option>Open to a range</option>
                  </Select>
                </Field>
                <Field label="Communication preferences" htmlFor="w-comm">
                  <Input id="w-comm" value={form.communication as string} onChange={(e) => set("communication", e.target.value)} placeholder="Email first, then a call" />
                </Field>
              </div>
              <Field label="Preferred working arrangements" htmlFor="w-arr">
                <Textarea id="w-arr" value={form.arrangements as string} onChange={(e) => set("arrangements", e.target.value)} placeholder="Regular weekly slots, short-term projects, one-off outings…" />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-[19px] font-extrabold text-navy">Document submission</h2>
                  <p className="mt-1 text-[14px] text-quiet">
                    Identity and qualification documents are reviewed by our
                    team. Files are handled securely and only seen by authorised
                    reviewers.
                  </p>
                </div>
                <StatusPill status={(form.documents as string[]).length ? "Under Review" : "Not Submitted"} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {["Photo ID (passport or driving licence)", "Proof of address", "Qualification certificate(s)", "Training certificate(s)"].map((d) => {
                  const on = (form.documents as string[]).includes(d);
                  return (
                    <label key={d}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3.5 transition ${on ? "border-sky bg-haze/70" : "border-line bg-white hover:border-[#bcd6ef]"}`}>
                      <input type="checkbox" checked={on} onChange={() => toggle("documents", d)} className="h-[18px] w-[18px] accent-[#0755A8]" />
                      <span className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                        <FileText size={15} className="text-quiet" /> {d}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.documents && <p role="alert" className="text-[13px] font-semibold text-[#b3261e]">{errors.documents}</p>}

              <div className="rounded-xl border border-line bg-[#fbfdff] p-5">
                <span className="label text-quiet">Verification states</span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {["Not Submitted", "Under Review", "Approved", "Further Information Required"].map((s) => (
                    <StatusPill key={s} status={s} />
                  ))}
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-quiet">
                  Your profile will not be shown to families as verified until
                  the relevant checks have actually been completed.
                </p>
              </div>

              <CheckRow id="w-checks" checked={form.checksAgreed as boolean} onChange={(v) => set("checksAgreed", v)}>
                I am happy for these documents to be reviewed by Lean On Us for
                the purpose of assessing my registration.
              </CheckRow>
              {errors.checksAgreed && <p role="alert" className="text-[13px] font-semibold text-[#b3261e]">{errors.checksAgreed}</p>}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-[19px] font-extrabold text-navy">Review your profile</h2>
                <StatusPill status="Draft" />
              </div>

              {[
                { title: "Account", step: 0, rows: [["Full name", form.fullName], ["Email", form.email], ["Phone", form.phone]] },
                { title: "Professional profile", step: 1, rows: [["Introduction", form.intro], ["Experience", form.experience], ["Previous roles", form.previousRoles], ["Skills", form.skills], ["Qualifications", form.qualifications || "—"], ["Training", form.training || "—"]] },
                { title: "Location & availability", step: 2, rows: [["Postcode", form.postcode], ["Areas", (form.areas as string[]).join(", ")], ["Travel radius", form.radius], ["Days", (form.days as string[]).join(", ")], ["Hours", form.hours]] },
                { title: "Interests & preferences", step: 3, rows: [["Interests", form.interests || "—"], ["Support type", form.supportType], ["Arrangements", form.arrangements || "—"], ["Communication", form.communication || "—"]] },
                { title: "Verification", step: 4, rows: [["Documents", (form.documents as string[]).join(", ") || "None added"], ["Status", "Not Submitted — will change on submission"]] },
              ].map((sec) => (
                <section key={sec.title} className="rounded-2xl border border-line bg-[#fbfdff] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-[15.5px] font-extrabold text-navy">{sec.title}</h3>
                    <button type="button" onClick={() => setStep(sec.step)}
                      className="rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-bold text-brand transition hover:border-sky">
                      Edit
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
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
            <button type="button" onClick={back} disabled={step === 0}
              className={`flex items-center gap-2 rounded-full border border-line px-5 py-3 font-display text-[14.5px] font-bold transition ${step === 0 ? "invisible text-transparent" : "text-navy hover:border-sky"}`}>
              <ArrowLeft size={16} /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <Button onClick={next}>Continue <ArrowRight size={16} /></Button>
            ) : (
              <Button onClick={submit} disabled={busy}>
                {busy ? (<><Loader2 size={17} className="spin" /> Submitting…</>) : (<>Submit My Profile <Check size={16} strokeWidth={3} /></>)}
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
