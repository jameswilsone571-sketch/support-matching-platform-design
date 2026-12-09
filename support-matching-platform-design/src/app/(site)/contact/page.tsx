"use client";

import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Button, Field, Input, Select, Textarea, Reveal } from "@/components/ui";
import { MapPin, Mail, Clock, Check, Loader2, ArrowRight } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/data";

const TYPES = [
  "Looking for Support",
  "Interested in Becoming a Support Worker",
  "General Enquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: TYPES[0],
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Please tell us a little more (at least 10 characters).";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("request failed");
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            We&apos;d love to <span className="brand-grad-text">hear from you.</span>
          </>
        }
        lead="Whether you are looking for support, thinking about joining as a support worker, or just have a question — send us a message and we'll come back to you."
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-8">
          <Reveal>
            {state === "sent" ? (
              <div className="flex flex-col items-start rounded-[22px] border border-[#bdeef2] bg-mist/60 p-8 sm:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                  <Check size={26} strokeWidth={3} />
                </span>
                <h2 className="mt-5 font-display text-[24px] font-extrabold text-navy">
                  Thank you — your enquiry has been received.
                </h2>
                <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-quiet">
                  A member of the Lean On Us team will reply to{" "}
                  <strong className="text-ink">{form.email}</strong>. If your
                  matter is urgent, please tell us in your next message.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button onClick={() => { setState("idle"); setForm({ name: "", email: "", phone: "", type: TYPES[0], message: "" }); }}>
                    Send another message
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                className="rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" required htmlFor="c-name" error={errors.name}>
                    <Input id="c-name" value={form.name} onChange={set("name")} placeholder="Sarah Whitlock" autoComplete="name" />
                  </Field>
                  <Field label="Email address" required htmlFor="c-email" error={errors.email}>
                    <Input id="c-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.co.uk" autoComplete="email" />
                  </Field>
                  <Field label="Phone number" hint="Optional" htmlFor="c-phone">
                    <Input id="c-phone" value={form.phone} onChange={set("phone")} placeholder="07xxx xxxxxx" autoComplete="tel" />
                  </Field>
                  <Field label="Enquiry type" required htmlFor="c-type">
                    <Select id="c-type" value={form.type} onChange={set("type")}>
                      {TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </Select>
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="Message" required htmlFor="c-msg" error={errors.message}>
                    <Textarea
                      id="c-msg"
                      value={form.message}
                      onChange={set("message")}
                      placeholder="Tell us a little about what you're looking for…"
                    />
                  </Field>
                </div>

                {state === "error" && (
                  <p role="alert" className="mt-4 rounded-xl border border-[#f6cfcf] bg-[#fdecec] px-4 py-3 text-[14px] font-semibold text-[#a43232]">
                    Something went wrong sending your message. Please try again.
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[13px] leading-relaxed text-quiet">
                    Your details are used only to respond to this enquiry, in
                    line with our <a href="/privacy" className="font-semibold text-brand underline underline-offset-2">privacy policy</a>.
                  </p>
                  <Button type="submit" disabled={state === "sending"}>
                    {state === "sending" ? (
                      <>
                        <Loader2 size={17} className="spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send enquiry <ArrowRight size={16} />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-5">
              <div className="rounded-[22px] bg-navy p-6 text-white sm:p-7">
                <h3 className="font-display text-[17px] font-extrabold">Service areas</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SERVICE_AREAS.map((a) => (
                    <span
                      key={a}
                      className="flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-[14px] font-bold text-mist"
                    >
                      <MapPin size={14} className="text-aqua" /> {a}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-[#C4DAF0]">
                  West Sussex, United Kingdom. No public office address is
                  published — enquiries are handled remotely by the team.
                </p>
              </div>

              <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft">
                <h3 className="font-display text-[17px] font-extrabold text-navy">What to expect</h3>
                <ul className="mt-4 space-y-3.5 text-[14.5px] text-quiet">
                  <li className="flex gap-3">
                    <Mail size={17} className="mt-0.5 shrink-0 text-brand" />
                    We reply by email in the first instance.
                  </li>
                  <li className="flex gap-3">
                    <Clock size={17} className="mt-0.5 shrink-0 text-brand" />
                    Typical response: within two working days.
                  </li>
                  <li className="flex gap-3">
                    <Check size={17} className="mt-0.5 shrink-0 text-brand" />
                    No obligation — asking a question commits you to nothing.
                  </li>
                </ul>
              </div>

              <div className="rounded-[22px] border border-dashed border-[#c3d3e4] bg-[#f9fcfe] p-6">
                <span className="label text-quiet">Proposed — pending confirmation</span>
                <p className="mt-2.5 text-[14px] leading-relaxed text-quiet">
                  A business telephone number and postal address have not been
                  supplied, so none is shown here. Both slots are ready to be
                  filled in once confirmed.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
