"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight, HeartHandshake, HardHat, Check } from "lucide-react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/lib/data";
import { Button } from "@/components/ui";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [roles, setRoles] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setRoles(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open || roles ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, roles]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-white/92 shadow-[0_8px_24px_-20px_rgba(7,61,128,0.6)] backdrop-blur-md"
            : "border-b border-transparent bg-white"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-6 px-5 lg:px-8">
          <Link href="/" aria-label="Lean On Us home" className="shrink-0">
            <Logo />
          </Link>

          <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition ${
                    active
                      ? "text-brand"
                      : "text-ink/72 hover:bg-haze hover:text-brand"
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  {l.label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-sky to-aqua" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-4">
            <Link
              href="/login"
              className="hidden rounded-full px-4 py-2.5 text-[14px] font-bold text-ink/75 transition hover:text-brand sm:block"
            >
              Login
            </Link>
            <button
              onClick={() => setRoles(true)}
              className="hidden rounded-full bg-brand px-5 py-3 font-display text-[14px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(7,85,168,0.9)] transition hover:-translate-y-0.5 hover:bg-navy sm:block"
            >
              Get Started
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy transition hover:border-sky xl:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-line bg-white xl:hidden"
            >
              <nav className="mx-auto max-w-[1240px] px-5 py-4 lg:px-8" aria-label="Mobile">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={`block border-b border-line/70 py-3.5 font-display text-[16px] font-bold ${
                          pathname === l.href ? "text-brand" : "text-ink"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex gap-3 pb-3">
                  <Link
                    href="/login"
                    className="flex-1 rounded-full border border-line px-5 py-3.5 text-center font-display text-[15px] font-bold text-navy"
                  >
                    Login
                  </Link>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setRoles(true);
                    }}
                    className="flex-1 rounded-full bg-brand px-5 py-3.5 font-display text-[15px] font-bold text-white"
                  >
                    Get Started
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {roles && <RoleModal onClose={() => setRoles(false)} />}
      </AnimatePresence>
    </>
  );
}

function RoleModal({ onClose }: { onClose: () => void }) {
  const [chosen, setChosen] = useState<"family" | "worker" | null>(null);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#072a55]/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Get started with Lean On Us"
    >
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[720px] overflow-hidden rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-9"
      >
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#14C6D0 0%,#087BD0 40%,#9824B5 100%)",
          }}
        />
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-quiet transition hover:bg-haze hover:text-brand"
        >
          <X size={18} />
        </button>

        <span className="label text-brand">Get started</span>
        <h2 className="mt-2 max-w-md font-display text-[26px] font-extrabold leading-[1.15] sm:text-[30px]">
          How would you like to use Lean On Us?
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-quiet">
          Choose the journey that fits you. You can always contact us first if
          you would rather talk it through.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <RoleCard
            active={chosen === "family"}
            onSelect={() => setChosen("family")}
            icon={<HeartHandshake size={22} />}
            title="I am looking for support"
            body="Share your needs, preferences and interests so we can explore suitable support worker connections."
            tone="blue"
          />
          <RoleCard
            active={chosen === "worker"}
            onSelect={() => setChosen("worker")}
            icon={<HardHat size={22} />}
            title="I am a self-employed support worker"
            body="Create a professional profile, set your availability and connect with families looking for support."
            tone="purple"
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/contact"
            className="text-[14px] font-semibold text-quiet underline decoration-line underline-offset-4 hover:text-brand"
          >
            I have a question first
          </Link>
          <Link
            href={chosen === "worker" ? "/register/worker" : "/register/family"}
            onClick={onClose}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-[15px] font-bold transition ${
              chosen
                ? "bg-brand text-white hover:bg-navy"
                : "pointer-events-none bg-[#e9eff6] text-[#93a4b6]"
            }`}
            aria-disabled={!chosen}
          >
            {chosen === "worker" ? "Start worker registration" : "Start registration"}
            <ArrowRight size={17} />
          </Link>
        </div>
        {!chosen && (
          <p className="mt-3 text-right text-[12.5px] text-quiet">
            Select an option above to continue.
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

function RoleCard({
  active,
  onSelect,
  icon,
  title,
  body,
  tone,
}: {
  active: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  body: string;
  tone: "blue" | "purple";
}) {
  const ring = tone === "blue" ? "border-sky bg-haze/60" : "border-iris bg-lav/60";
  const iconBg = tone === "blue" ? "bg-brand text-white" : "bg-iris text-white";
  return (
    <button
      onClick={onSelect}
      aria-pressed={active}
      className={`group rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
        active ? `${ring} shadow-soft` : "border-line bg-white hover:-translate-y-1 hover:border-[#bcd6ef]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}
        >
          {icon}
        </span>
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition ${
            active ? "border-brand bg-brand text-white" : "border-line text-transparent"
          }`}
        >
          <Check size={13} strokeWidth={3} />
        </span>
      </div>
      <h3 className="mt-4 font-display text-[17px] font-extrabold leading-snug">{title}</h3>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-quiet">{body}</p>
    </button>
  );
}
