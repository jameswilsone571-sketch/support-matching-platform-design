"use client";

import { Check } from "lucide-react";

export function Stepper({
  steps,
  current,
  onJump,
}: {
  steps: string[];
  current: number;
  onJump?: (i: number) => void;
}) {
  const pct = ((current + 1) / steps.length) * 100;
  return (
    <div className="rounded-[20px] border border-line bg-white p-5 shadow-soft sm:p-6">
      {/* mobile */}
      <div className="lg:hidden">
        <div className="flex items-baseline justify-between">
          <span className="label text-brand">
            Step {current + 1} of {steps.length}
          </span>
          <span className="font-display text-[15px] font-extrabold text-navy">
            {steps[current]}
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#e9f1f9]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              backgroundImage: "linear-gradient(90deg,#14C6D0,#087BD0 55%,#9824B5)",
            }}
          />
        </div>
      </div>

      {/* desktop */}
      <ol className="hidden lg:flex lg:items-start lg:justify-between">
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s} className="relative flex flex-1 flex-col items-center text-center">
              <div className="flex w-full items-center">
                <span
                  className={`absolute left-[-50%] top-[17px] h-[2px] w-full ${i === 0 ? "hidden" : done || active ? "bg-gradient-to-r from-sky to-aqua" : "bg-line"}`}
                />
                <button
                  type="button"
                  disabled={!done && !active}
                  onClick={() => done && onJump?.(i)}
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 font-display text-[13px] font-extrabold transition ${
                    active
                      ? "border-brand bg-brand text-white shadow-soft"
                      : done
                        ? "border-aqua bg-mist text-[#0b6b73] hover:scale-110"
                        : "border-line bg-white text-quiet"
                  } ${done ? "cursor-pointer" : "cursor-default"}`}
                  aria-current={active ? "step" : undefined}
                >
                  {done ? <Check size={15} strokeWidth={3} /> : i + 1}
                </button>
              </div>
              <span
                className={`mt-2.5 px-1 text-[12.5px] font-semibold leading-tight ${
                  active ? "text-navy" : done ? "text-quiet" : "text-[#a3b3c4]"
                }`}
              >
                {s}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
