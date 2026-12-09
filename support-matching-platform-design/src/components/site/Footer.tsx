import Link from "next/link";
import { Logo, LogoMark } from "@/components/Logo";
import { SERVICE_AREAS } from "@/lib/data";

const cols = [
  {
    title: "Platform",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Matching approach", href: "/how-it-works#matching" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "For Families",
    links: [
      { label: "Find support", href: "/for-families" },
      { label: "Register", href: "/register/family" },
      { label: "Family portal", href: "/login" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
  {
    title: "For Support Workers",
    links: [
      { label: "Join the network", href: "/for-support-workers" },
      { label: "Register", href: "/register/worker" },
      { label: "Worker portal", href: "/login" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#062E63] text-white">
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{
          backgroundImage:
            "linear-gradient(90deg,#14C6D0 0%,#087BD0 45%,#9824B5 100%)",
        }}
      />
      <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" markClass="h-12 w-auto" />
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-[#BBD3EC]">
              Lean On Us is a person-centred support matching service connecting
              families and individuals with self-employed support workers across
              West Sussex.
            </p>
            <p className="mt-4 font-display text-[15px] font-bold italic text-mist">
              “Local support connections, matched around real people – not just
              availability.”
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SERVICE_AREAS.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold text-mist"
                >
                  {a}
                </span>
              ))}
              <span className="rounded-full border border-white/15 px-3 py-1.5 text-[12.5px] font-semibold text-[#9DBBD9]">
                West Sussex
              </span>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="label text-aqua">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[14.5px] text-[#CFE0F2] transition hover:text-white hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] text-[#9DBBD9]">
            © {new Date().getFullYear()} Lean On Us — Support Matching Service,
            West Sussex, United Kingdom. Demonstration prototype: profiles,
            figures and transactions shown are sample data.
          </p>
          <div className="flex items-center gap-2.5" aria-label="Social media (placeholders)">
            {["Facebook", "Instagram", "LinkedIn"].map((s) => (
              <span
                key={s}
                title={`${s} — placeholder until official profiles are supplied`}
                className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-white/25 text-[11px] font-bold text-[#9DBBD9]"
              >
                {s[0]}
              </span>
            ))}
            <LogoMark className="ml-2 h-8 w-auto opacity-90" />
          </div>
        </div>
      </div>
    </footer>
  );
}
