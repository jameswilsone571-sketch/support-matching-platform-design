import { Reveal } from "@/components/ui";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  tone = "blue",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  children?: React.ReactNode;
  tone?: "blue" | "purple";
}) {
  return (
    <section
      className="relative overflow-hidden border-b border-line"
      style={{
        backgroundImage:
          tone === "purple"
            ? "radial-gradient(760px 340px at 88% -20%, #F5E6FB 0%, transparent 60%), radial-gradient(680px 320px at 0% 0%, #EFF7FD 0%, transparent 55%)"
            : "radial-gradient(760px 340px at 88% -20%, #DDF8FA 0%, transparent 60%), radial-gradient(680px 320px at 0% 0%, #EFF7FD 0%, transparent 55%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-14 lg:px-8 lg:pb-20 lg:pt-20">
        <Reveal>
          <span className="label text-quiet">{eyebrow}</span>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#12233a]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-quiet">{lead}</p>
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
