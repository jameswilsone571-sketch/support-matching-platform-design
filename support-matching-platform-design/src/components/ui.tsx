"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

/* ───────────────────────── Motion ───────────────────────── */

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────── Buttons ───────────────────────── */

const base =
  "inline-flex items-center justify-center gap-2 font-display font-bold tracking-[-0.01em] transition-all duration-200 disabled:opacity-60 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-brand text-white rounded-full px-6 py-3.5 text-[15px] shadow-[0_10px_24px_-12px_rgba(7,85,168,0.9)] hover:bg-navy hover:-translate-y-0.5 hover:shadow-[0_18px_30px_-14px_rgba(7,85,168,0.85)] active:translate-y-0",
  secondary:
    "bg-white text-navy rounded-full px-6 py-3.5 text-[15px] border border-line hover:border-sky hover:text-brand hover:-translate-y-0.5",
  ghost:
    "text-ink/75 hover:text-brand rounded-full px-4 py-2 text-[14px]",
  aqua: "bg-aqua text-navy rounded-full px-6 py-3.5 text-[15px] hover:bg-[#0fb4be] hover:-translate-y-0.5",
  outlineLight:
    "bg-white/10 text-white rounded-full px-6 py-3.5 text-[15px] border border-white/35 hover:bg-white/20",
  small: "bg-brand text-white rounded-full px-4 py-2 text-[13px] hover:bg-navy",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  onClick,
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/* ───────────────────────── Section furniture ───────────────────────── */

export function SectionLabel({
  children,
  tone = "brand",
  className = "",
}: {
  children: ReactNode;
  tone?: "brand" | "purple" | "light";
  className?: string;
}) {
  const colors =
    tone === "purple"
      ? "text-iris bg-lav border-lav"
      : tone === "light"
        ? "text-mist bg-white/10 border-white/25"
        : "text-brand bg-haze border-haze";
  return (
    <span
      className={`label inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 ${colors} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Confirmed: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Paid: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Settled: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Accepted: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Approved: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Active: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Completed: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    New: "bg-haze text-brand border-[#cfe4f7]",
    Replied: "bg-haze text-brand border-[#cfe4f7]",
    Pending: "bg-lav text-orchid border-[#ecd6f6]",
    "Under Review": "bg-lav text-orchid border-[#ecd6f6]",
    Reviewing: "bg-lav text-orchid border-[#ecd6f6]",
    "Awaiting Signature": "bg-lav text-orchid border-[#ecd6f6]",
    "Awaiting review": "bg-lav text-orchid border-[#ecd6f6]",
    "Recommended sent": "bg-lav text-orchid border-[#ecd6f6]",
    Draft: "bg-[#f1f4f8] text-quiet border-line",
    Available: "bg-mist text-[#0b6b73] border-[#bdeef2]",
    Limited: "bg-[#fdf8ec] text-[#7a5c1e] border-[#f0e0b8]",
    Cancelled: "bg-[#fdecec] text-[#a43232] border-[#f6cfcf]",
    Failed: "bg-[#fdecec] text-[#a43232] border-[#f6cfcf]",
    "Further Information Required": "bg-[#fdecec] text-[#a43232] border-[#f6cfcf]",
    "Refund requested": "bg-[#fdecec] text-[#a43232] border-[#f6cfcf]",
    Paused: "bg-[#f1f4f8] text-quiet border-line",
    "Not Submitted": "bg-[#f1f4f8] text-quiet border-line",
    "Not started": "bg-[#f1f4f8] text-quiet border-line",
    "In progress": "bg-haze text-brand border-[#cfe4f7]",
    "Decision recorded": "bg-mist text-[#0b6b73] border-[#bdeef2]",
  };
  const cls = map[status] ?? "bg-haze text-brand border-[#cfe4f7]";
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11.5px] font-semibold ${cls}`}
    >
      {status}
    </span>
  );
}

export function SampleTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`label rounded border border-dashed border-[#c3d3e4] bg-[#f7fafd] px-2 py-1 text-[9px] tracking-[0.14em] text-quiet ${className}`}
    >
      Sample data
    </span>
  );
}

/* ───────────────────────── Form fields ───────────────────────── */

export function Field({
  label,
  hint,
  required,
  error,
  children,
  htmlFor,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  htmlFor?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="font-display text-[13px] font-bold text-[#1d3350]"
      >
        {label}
        {required && <span className="ml-1 text-iris">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-[12px] text-quiet">{hint}</p>}
      {error && (
        <p role="alert" className="text-[12px] font-semibold text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-[#9fb0c2] transition focus:border-sky focus:outline-none focus:ring-4 focus:ring-[#14c6d0]/20";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return <input {...rest} className={`${inputCls} ${className}`} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className = "", ...rest } = props;
  return <textarea {...rest} className={`${inputCls} min-h-[120px] resize-y ${className}`} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const { className = "", children, ...rest } = props;
  return (
    <div className="relative">
      <select
        {...rest}
        className={`${inputCls} appearance-none pr-10 ${className}`}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-quiet"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
      >
        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function CheckRow({
  children,
  checked,
  onChange,
  id,
}: {
  children: ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
  id?: string;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[14px] leading-relaxed text-ink transition hover:border-sky"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#0755A8]"
      />
      <span>{children}</span>
    </label>
  );
}

/* ───────────────────────── Panels ───────────────────────── */

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card-soft ${className}`}>{children}</div>;
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cadcec] bg-[#f9fcfe] px-6 py-14 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-haze">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand" fill="none" aria-hidden>
          <path
            d="M4 7h16M4 12h10M4 17h7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h4 className="font-display text-[16px] font-bold">{title}</h4>
      <p className="mt-1.5 max-w-sm text-[14px] leading-relaxed text-quiet">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ProgressBar({
  value,
  tone = "brand",
}: {
  value: number;
  tone?: "brand" | "aqua" | "purple";
}) {
  const bg =
    tone === "aqua" ? "bg-aqua" : tone === "purple" ? "bg-iris" : "bg-brand";
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#e9f1f9]">
      <div
        className={`h-full rounded-full ${bg} transition-all duration-700`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
