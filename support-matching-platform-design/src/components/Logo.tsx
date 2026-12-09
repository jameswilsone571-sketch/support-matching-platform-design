/**
 * Lean On Us brand mark — drawn as vector from the supplied client logo:
 * two abstract figures cradled inside a heart, a supporting hand and a
 * house/window symbol, in the brand's blue → turquoise → purple gradients.
 */
export function LogoMark({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 132 116"
      role="img"
      aria-label="Lean On Us"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="loAqua" x1="8" y1="18" x2="66" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14C6D0" />
          <stop offset="1" stopColor="#087BD0" />
        </linearGradient>
        <linearGradient id="loPurple" x1="124" y1="16" x2="66" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C34BE0" />
          <stop offset="1" stopColor="#7820A5" />
        </linearGradient>
        <linearGradient id="loBlue" x1="34" y1="36" x2="86" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#087BD0" />
          <stop offset="1" stopColor="#0755A8" />
        </linearGradient>
        <linearGradient id="loHand" x1="10" y1="86" x2="126" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0755A8" />
          <stop offset="0.55" stopColor="#087BD0" />
          <stop offset="1" stopColor="#14C6D0" />
        </linearGradient>
      </defs>

      {/* heart outline — left lobe turquoise→blue, right lobe purple */}
      <path
        d="M66 100C24 80 8 56 15 37C22 18 47 15 66 34"
        stroke="url(#loAqua)"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M66 100C108 80 124 56 117 37C110 18 85 15 66 34"
        stroke="url(#loPurple)"
        strokeWidth="13"
        strokeLinecap="round"
      />

      {/* two abstract figures */}
      <circle cx="79" cy="40" r="10.5" fill="#9824B5" />
      <path
        d="M63 66c1.5-13 7-20 16-20s14.5 7 16 20c-6-6-11-8-16-8s-10 2-16 8Z"
        fill="#9824B5"
      />
      <circle cx="48" cy="49" r="10.5" fill="url(#loBlue)" />
      <path
        d="M32 74c1.5-13 7-20 16-20s14.5 7 16 20c-6-6-11-8-16-8s-10 2-16 8Z"
        fill="url(#loBlue)"
      />

      {/* house / window symbol */}
      <rect x="53" y="64" width="27" height="27" rx="7" fill="#fff" />
      <rect x="58" y="69" width="7.5" height="7.5" rx="2" fill="#0755A8" />
      <rect x="67.5" y="69" width="7.5" height="7.5" rx="2" fill="#0755A8" />
      <rect x="58" y="78.5" width="7.5" height="7.5" rx="2" fill="#0755A8" />
      <rect x="67.5" y="78.5" width="7.5" height="7.5" rx="2" fill="#0755A8" />

      {/* supporting hand */}
      <path
        d="M10 90c14 16 44 26 74 22 18-2.4 32-9 42-18-4 15-24 27-52 31C44 128 20 112 10 90Z"
        fill="url(#loHand)"
      />
    </svg>
  );
}

export function Logo({
  className = "",
  markClass = "h-10 w-auto",
  tone = "dark",
}: {
  className?: string;
  markClass?: string;
  tone?: "dark" | "light";
}) {
  const title = tone === "dark" ? "text-navy" : "text-white";
  const sub = tone === "dark" ? "text-iris" : "text-mist";
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`${markClass} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-extrabold tracking-[-0.02em] sm:text-[21px] ${title}`}
        >
          Lean <span className="text-sky">on</span> Us
        </span>
        <span
          className={`label mt-1 text-[9px] leading-none sm:text-[10px] ${sub}`}
          style={{ letterSpacing: "0.16em" }}
        >
          Support Matching Service
        </span>
      </span>
    </span>
  );
}
