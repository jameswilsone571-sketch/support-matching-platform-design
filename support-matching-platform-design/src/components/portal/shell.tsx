"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Bell, Search, LogOut, ChevronRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SampleTag } from "@/components/ui";

export type NavItem = {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number | string; strokeWidth?: number }>;
  badge?: number;
};

export function PortalShell({
  nav,
  active,
  onNav,
  title,
  subtitle,
  accent = "blue",
  user,
  children,
}: {
  nav: NavItem[];
  active: string;
  onNav: (id: string) => void;
  title: string;
  subtitle: string;
  accent?: "blue" | "purple";
  user: { name: string; role: string; initials: string };
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const brand = accent === "purple" ? "bg-iris" : "bg-brand";
  const activeBg = accent === "purple" ? "bg-lav text-orchid" : "bg-haze text-brand";

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <Link href="/" aria-label="Lean On Us home">
          <Logo markClass="h-9 w-auto" />
        </Link>
        <button
          onClick={() => setOpen(false)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-quiet hover:bg-haze xl:hidden"
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="mt-2 flex-1 overflow-y-auto px-3 pb-4 thin-scroll" aria-label="Portal">
        <ul className="space-y-0.5">
          {nav.map((n) => {
            const on = n.id === active;
            return (
              <li key={n.id}>
                <button
                  onClick={() => {
                    onNav(n.id);
                    setOpen(false);
                  }}
                  aria-current={on ? "page" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14px] font-semibold transition ${
                    on ? activeBg : "text-ink/72 hover:bg-[#f4f8fc] hover:text-navy"
                  }`}
                >
                  <n.icon size={17} />
                  <span className="flex-1">{n.label}</span>
                  {n.badge ? (
                    <span
                      className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold ${
                        on ? "bg-white text-brand" : "bg-iris text-white"
                      }`}
                    >
                      {n.badge}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-line p-3">
        <div className="flex items-center gap-3 rounded-xl bg-[#f7fafd] px-3 py-3">
          <span className={`flex h-9 w-9 items-center justify-center rounded-full ${brand} font-display text-[13px] font-extrabold text-white`}>
            {user.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-display text-[13.5px] font-extrabold text-navy">
              {user.name}
            </span>
            <span className="block truncate text-[11.5px] text-quiet">{user.role}</span>
          </span>
          <Link href="/login" aria-label="Log out" className="text-quiet transition hover:text-brand">
            <LogOut size={17} />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f8fc]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] border-r border-line bg-white xl:block">
        {sidebar}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-[#072a55]/45 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-[280px] bg-white shadow-2xl xl:hidden"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="xl:pl-[252px]">
        <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
          <div className="flex h-[68px] items-center gap-3 px-4 sm:px-6">
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy xl:hidden"
              aria-label="Open menu"
            >
              <Menu size={19} />
            </button>
            <div className="min-w-0">
              <h1 className="truncate font-display text-[18px] font-extrabold leading-tight text-navy sm:text-[20px]">
                {title}
              </h1>
              <p className="truncate text-[12.5px] text-quiet">{subtitle}</p>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <div className="relative hidden md:block">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-quiet" />
                <input
                  placeholder="Search…"
                  aria-label="Search the portal"
                  className="h-10 w-52 rounded-full border border-line bg-[#f7fafd] pl-10 pr-4 text-[14px] outline-none transition focus:border-sky focus:bg-white lg:w-64"
                />
              </div>
              <button
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy transition hover:border-sky"
                aria-label="Notifications"
              >
                <Bell size={17} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-iris pulse-dot" />
              </button>
              <span className={`flex h-10 w-10 items-center justify-center rounded-full ${brand} font-display text-[13px] font-extrabold text-white`}>
                {user.initials}
              </span>
            </div>
          </div>
        </header>

        <main id="main" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}

/* ───────────────────────── dashboard primitives ───────────────────────── */

export function StatCard({
  label,
  value,
  hint,
  tone = "blue",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "blue" | "purple" | "aqua";
}) {
  const bar =
    tone === "purple" ? "from-iris to-orchid" : tone === "aqua" ? "from-aqua to-sky" : "from-brand to-sky";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-soft">
      <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${bar}`} />
      <span className="label block text-[9.5px] text-quiet">{label}</span>
      <span className="mt-2.5 block font-display text-[26px] font-extrabold leading-none text-navy">
        {value}
      </span>
      {hint && <span className="mt-2 block text-[12.5px] text-quiet">{hint}</span>}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-line bg-white shadow-soft ${className}`}>
      {children}
    </div>
  );
}

export function CardHead({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
      <div>
        <h2 className="font-display text-[16px] font-extrabold text-navy">{title}</h2>
        {hint && <p className="mt-0.5 text-[12.5px] text-quiet">{hint}</p>}
      </div>
      {action}
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto thin-scroll">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-[#fbfdff]">
            {head.map((h) => (
              <th key={h} className="label px-5 py-3 text-[9.5px] text-quiet">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line/70 transition last:border-0 hover:bg-[#f7fbfe]">
              {r.map((c, j) => (
                <td key={j} className="px-5 py-3.5 text-[14px] text-ink">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NoteBanner({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "warn";
}) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl px-4 py-3.5 text-[13.5px] leading-relaxed ${
        tone === "warn"
          ? "border border-[#f0e0b8] bg-[#fdf8ec] text-[#7a5c1e]"
          : "border border-[#cfe4f7] bg-haze text-quiet"
      }`}
    >
      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
      <span>{children}</span>
    </div>
  );
}

export function Toolbar({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-soft">
      {children}
    </div>
  );
}

export function SelectFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="label text-[9.5px] text-quiet">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-full border border-line bg-white px-3.5 text-[13.5px] font-semibold text-navy outline-none transition focus:border-sky"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-6 right-6 z-[60] flex max-w-sm items-start gap-3 rounded-2xl bg-navy px-5 py-4 text-white shadow-2xl"
          role="status"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua text-navy">
            ✓
          </span>
          <span className="text-[14px] leading-relaxed">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[65] flex items-end justify-center bg-[#072a55]/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-[600px] overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8 thin-scroll"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-[20px] font-extrabold text-navy">{title}</h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-quiet transition hover:bg-haze hover:text-brand"
              >
                <X size={18} />
              </button>
            </div>
            <div className="mt-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function RowLink({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-brand">
      {children} <ChevronRight size={14} />
    </span>
  );
}

export { SampleTag };
