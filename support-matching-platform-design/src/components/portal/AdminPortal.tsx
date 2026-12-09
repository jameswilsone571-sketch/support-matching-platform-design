"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  HardHat,
  GitCompareArrows,
  CalendarDays,
  Wallet,
  Percent,
  GraduationCap,
  FileText,
  MessageCircle,
  ShieldCheck,
  BarChart3,
  Globe,
  Settings,
  MapPin,
  Check,
  X,
  Download,
  Plus,
  ArrowRight,
} from "lucide-react";
import {
  PortalShell,
  StatCard,
  Card,
  CardHead,
  Table,
  NoteBanner,
  Toolbar,
  SelectFilter,
  Toast,
  Modal,
  type NavItem,
} from "@/components/portal/shell";
import {
  ADMIN_SUMMARY,
  ADMIN_FAMILIES,
  ADMIN_WORKERS,
  ADMIN_BOOKINGS,
  ADMIN_PAYMENTS,
  MATCH_QUEUE,
  REPORT_SERIES,
  COMMISSION_CONFIG,
  MATCH_FACTORS,
  SAMPLE_WORKERS,
  SERVICE_AREAS,
} from "@/lib/data";
import { SampleTag, StatusPill, ProgressBar, Button, SectionLabel } from "@/components/ui";

const NAV: NavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "families", label: "Families", icon: Users },
  { id: "workers", label: "Support Workers", icon: HardHat },
  { id: "matching", label: "Matching Management", icon: GitCompareArrows, badge: 3 },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "payments", label: "Payments", icon: Wallet },
  { id: "commission", label: "Commission", icon: Percent },
  { id: "training", label: "Training Management", icon: GraduationCap },
  { id: "contracts", label: "Contracts", icon: FileText },
  { id: "messages", label: "Messages", icon: MessageCircle },
  { id: "verification", label: "Verification", icon: ShieldCheck, badge: 3 },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "content", label: "Website Content", icon: Globe },
  { id: "settings", label: "Settings", icon: Settings },
];

const TITLES: Record<string, [string, string]> = {
  overview: ["Administration overview", "Platform activity across families, workers and matches"],
  families: ["Family management", "Accounts, requirements and enquiries"],
  workers: ["Support worker management", "Applications, documents and verification"],
  matching: ["Matching management", "Review, compare and decide on proposed connections"],
  bookings: ["Booking management", "All bookings across the platform"],
  payments: ["Payment management", "Transactions, payouts and refunds"],
  commission: ["Commission management", "Configurable rates and payout rules"],
  training: ["Training management", "Modules, assignments and completion records"],
  contracts: ["Contract management", "Templates, issue dates and signing status"],
  messages: ["Messages", "Platform conversations"],
  verification: ["Verification queue", "Documents awaiting review"],
  reports: ["Reports", "Registration, matching, booking and payment activity"],
  content: ["Website content", "Proposed content management"],
  settings: ["Settings", "Organisation, service areas and access"],
};

type Live = {
  families: { id: number; reference: string; fullName: string; email: string; createdAt: string }[];
  workers: { id: number; reference: string; fullName: string; email: string; verification: string; createdAt: string }[];
  enquiries: { id: number; name: string; email: string; type: string; message: string; createdAt: string }[];
  totals: { families: number; workers: number; enquiries: number };
};

export function AdminPortal() {
  const [active, setActive] = useState("overview");
  const [toast, setToast] = useState<string | null>(null);
  const [live, setLive] = useState<Live | null>(null);

  const notify = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 3400);
  };

  useEffect(() => {
    fetch("/api/applications")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setLive(d as Live))
      .catch(() => undefined);
  }, []);

  const [title, subtitle] = TITLES[active] ?? TITLES.overview;

  return (
    <PortalShell
      nav={NAV}
      active={active}
      onNav={setActive}
      title={title}
      subtitle={subtitle}
      user={{ name: "Kelly Willard", role: "Administrator", initials: "KW" }}
    >
      <div className="mx-auto max-w-[1240px] space-y-6">
        {active === "overview" && <Overview onNav={setActive} />}
        {active === "families" && <Families live={live} notify={notify} />}
        {active === "workers" && <Workers live={live} notify={notify} />}
        {active === "matching" && <Matching notify={notify} />}
        {active === "bookings" && <Bookings />}
        {active === "payments" && <Payments />}
        {active === "commission" && <Commission notify={notify} />}
        {active === "training" && <TrainingMgmt notify={notify} />}
        {active === "contracts" && <ContractsMgmt notify={notify} />}
        {active === "messages" && <MessagesMgmt live={live} />}
        {active === "verification" && <VerificationMgmt notify={notify} />}
        {active === "reports" && <Reports />}
        {active === "content" && <ContentMgmt notify={notify} />}
        {active === "settings" && <SettingsMgmt notify={notify} />}
      </div>
      <Toast message={toast} />
    </PortalShell>
  );
}

/* ───────────────────────── overview ───────────────────────── */

function Overview({ onNav }: { onNav: (id: string) => void }) {
  const max = Math.max(...REPORT_SERIES.registrations.map((r) => r.workers));
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight text-[#12233a]">
            Platform overview
          </h2>
          <p className="mt-1.5 text-[15px] text-quiet">
            Demonstration data — live submissions appear on the Families and
            Support Workers screens.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="secondary" onClick={() => onNav("reports")}>
            View reports
          </Button>
          <Button onClick={() => onNav("matching")}>
            Open matching queue <ArrowRight size={16} />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_SUMMARY.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} hint={s.delta} tone={s.tone as "blue"} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHead
            title="Registration trend"
            hint="Families and workers registered per month"
            action={
              <div className="flex items-center gap-3 text-[12.5px] font-semibold text-quiet">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand" /> Families</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-iris" /> Workers</span>
              </div>
            }
          />
          <div className="p-6">
            <div className="flex h-56 items-end gap-3 sm:gap-5">
              {REPORT_SERIES.registrations.map((r) => (
                <div key={r.m} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-full w-full items-end justify-center gap-1.5">
                    <div
                      className="w-1/2 rounded-t-md bg-gradient-to-t from-brand to-sky transition-all"
                      style={{ height: `${(r.families / max) * 100}%` }}
                      title={`${r.families} families`}
                    />
                    <div
                      className="w-1/2 rounded-t-md bg-gradient-to-t from-orchid to-iris transition-all"
                      style={{ height: `${(r.workers / max) * 100}%` }}
                      title={`${r.workers} workers`}
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-quiet">{r.m}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHead title="Pending actions" hint="Requires an administrator" />
            <ul className="divide-y divide-line">
              {[
                ["3 worker applications need review", "verification"],
                ["3 match proposals awaiting decision", "matching"],
                ["1 refund request to process", "payments"],
                ["2 contracts awaiting signature", "contracts"],
              ].map(([t, id]) => (
                <li key={t}>
                  <button
                    onClick={() => onNav(id)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-[#f7fbfe]"
                  >
                    <span className="text-[14.5px] font-semibold text-ink">{t}</span>
                    <ArrowRight size={16} className="text-brand" />
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[15.5px] font-extrabold text-navy">Matching activity</h3>
              <SampleTag />
            </div>
            <ul className="mt-4 space-y-3 text-[14px]">
              {[
                ["Reviews this month", "41"],
                ["Recommendations sent", "28"],
                ["Connections agreed", "19"],
                ["Declined / not a fit", "6"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between border-b border-line pb-2.5">
                  <span className="text-quiet">{k}</span>
                  <span className="font-display font-extrabold text-navy">{v}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <NoteBanner>
        All figures, families, workers and transactions on this screen are
        demonstration data unless labelled as a live submission.
      </NoteBanner>
    </>
  );
}

/* ───────────────────────── families & workers ───────────────────────── */

function Families({ live, notify }: { live: Live | null; notify: (m: string) => void }) {
  const [filter, setFilter] = useState("All statuses");
  const rows = ADMIN_FAMILIES.filter((f) => filter === "All statuses" || f.status === filter);

  return (
    <div className="space-y-5">
      <Toolbar>
        <SelectFilter label="Status" options={["All statuses", "Active", "Reviewing", "New", "Paused"]} value={filter} onChange={setFilter} />
        <SelectFilter label="Area" options={["All areas", "Worthing", "Littlehampton"]} value="All areas" onChange={() => {}} />
        <span className="ml-auto flex items-center gap-2.5">
          <SampleTag />
          <Button variant="small" onClick={() => notify("Export prepared as CSV.")}>
            <Download size={13} /> Export
          </Button>
        </span>
      </Toolbar>

      <Card>
        <CardHead title="Family accounts" hint="Demonstration records" />
        <Table
          head={["Name", "Area", "Requirements", "Matches", "Status", "Updated", ""]}
          rows={rows.map((f) => [
            <span key="n" className="font-semibold text-navy">{f.name}</span>,
            <span key="a" className="flex items-center gap-1.5 text-quiet"><MapPin size={13} /> {f.area}</span>,
            <span key="r" className="text-quiet">{f.requirements}</span>,
            f.matches,
            <StatusPill key="s" status={f.status} />,
            <span key="u" className="text-quiet">{f.updated}</span>,
            <button key="o" onClick={() => notify(`Opening ${f.name}'s record.`)} className="font-semibold text-brand hover:underline">
              Open
            </button>,
          ])}
        />
      </Card>

      <Card>
        <CardHead
          title="Live submissions"
          hint="Stored in the platform database from the website"
          action={<span className="rounded-full bg-mist px-3 py-1.5 text-[12.5px] font-bold text-[#0b6b73]">{live ? `${live.totals.families} record(s)` : "Loading…"}</span>}
        />
        <div className="p-5">
          {live && live.families.length ? (
            <Table
              head={["Reference", "Name", "Email", "Submitted", "Status"]}
              rows={live.families.map((f) => [
                <span key="r" className="font-semibold text-navy">{f.reference}</span>,
                f.fullName,
                <span key="e" className="text-quiet">{f.email}</span>,
                new Date(f.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
                <StatusPill key="s" status="New" />,
              ])}
            />
          ) : (
            <NoteBanner>
              No registrations have been submitted yet. Complete the family
              registration journey to see a live record appear here.
            </NoteBanner>
          )}
        </div>
      </Card>
    </div>
  );
}

function Workers({ live, notify }: { live: Live | null; notify: (m: string) => void }) {
  const [filter, setFilter] = useState("All statuses");
  const rows = ADMIN_WORKERS.filter((w) => filter === "All statuses" || w.verification === filter);

  return (
    <div className="space-y-5">
      <Toolbar>
        <SelectFilter
          label="Verification"
          options={["All statuses", "Approved", "Under Review", "Further Information Required", "Not Submitted"]}
          value={filter}
          onChange={setFilter}
        />
        <SelectFilter label="Area" options={["All areas", "Worthing", "Littlehampton"]} value="All areas" onChange={() => {}} />
        <span className="ml-auto text-[13px] text-quiet">{rows.length} record(s)</span>
      </Toolbar>

      <Card>
        <CardHead title="Support worker applications" hint="Demonstration records" />
        <Table
          head={["Name", "Area", "Experience", "Availability", "Applied", "Verification", "Actions"]}
          rows={rows.map((w) => [
            <span key="n" className="font-semibold text-navy">{w.name}</span>,
            w.area,
            w.experience,
            <span key="a" className="text-quiet">{w.availability}</span>,
            <span key="d" className="text-quiet">{w.applied}</span>,
            <StatusPill key="v" status={w.verification} />,
            <span key="act" className="flex gap-2">
              <button onClick={() => notify(`${w.name} approved — profile unlocked for matching.`)} className="font-semibold text-brand hover:underline">
                Approve
              </button>
              <span className="text-line">|</span>
              <button onClick={() => notify(`${w.name} — further information requested.`)} className="font-semibold text-quiet hover:text-[#a43232]">
                Request info
              </button>
            </span>,
          ])}
        />
      </Card>

      <Card>
        <CardHead
          title="Live submissions"
          hint="Stored in the platform database from the website"
          action={<span className="rounded-full bg-lav px-3 py-1.5 text-[12.5px] font-bold text-orchid">{live ? `${live.totals.workers} record(s)` : "Loading…"}</span>}
        />
        <div className="p-5">
          {live && live.workers.length ? (
            <Table
              head={["Reference", "Name", "Email", "Submitted", "Verification"]}
              rows={live.workers.map((w) => [
                <span key="r" className="font-semibold text-navy">{w.reference}</span>,
                w.fullName,
                <span key="e" className="text-quiet">{w.email}</span>,
                new Date(w.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
                <StatusPill key="v" status={w.verification} />,
              ])}
            />
          ) : (
            <NoteBanner>
              No worker registrations have been submitted yet. Complete the
              support worker registration journey to see a live record here.
            </NoteBanner>
          )}
        </div>
      </Card>
    </div>
  );
}

/* ───────────────────────── matching engine ───────────────────────── */

type Decision = { id: string; action: string; note: string; at: string };

function Matching({ notify }: { notify: (m: string) => void }) {
  const [selected, setSelected] = useState(MATCH_QUEUE[0].id);
  const [candidate, setCandidate] = useState(0);
  const [confirm, setConfirm] = useState<null | "approve" | "reject">(null);
  const [reason, setReason] = useState("Schedule does not align");
  const [log, setLog] = useState<Decision[]>([
    { id: "M-039", action: "Recommendation sent", note: "Weekend availability matched", at: "11 Mar 2026 · 14:02" },
    { id: "M-037", action: "Declined", note: "Family withdrew the enquiry", at: "09 Mar 2026 · 10:47" },
  ]);

  const queue = MATCH_QUEUE.find((q) => q.id === selected) ?? MATCH_QUEUE[0];
  const worker = SAMPLE_WORKERS[candidate % SAMPLE_WORKERS.length];

  const factorStatus = [
    { s: "aligned", label: "Aligned" },
    { s: "aligned", label: "Aligned" },
    { s: "partial", label: "Partial" },
    { s: "aligned", label: "Aligned" },
    { s: "aligned", label: "Aligned" },
    { s: "review", label: "Needs review" },
  ];

  function record(action: string) {
    setLog((l) => [
      {
        id: queue.id,
        action,
        note: action === "Approved & recommended" ? `Profile: ${worker.name} · ${worker.town}` : reason,
        at: new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
      },
      ...l,
    ]);
    setConfirm(null);
    notify(
      action === "Approved & recommended"
        ? `Decision recorded — ${worker.name}'s profile recommended to the family.`
        : `Decision recorded — candidate declined: ${reason}.`,
    );
  }

  return (
    <div className="space-y-5">
      <NoteBanner tone="warn">
        Human-reviewed matching. No compatibility percentage, AI score or
        accuracy claim is displayed — each factor is assessed by a person and
        the decision is recorded against the enquiry.
      </NoteBanner>

      <div className="grid gap-5 xl:grid-cols-[300px_1fr]">
        {/* queue */}
        <div className="space-y-5">
          <Card>
            <CardHead title="Review queue" hint={`${MATCH_QUEUE.length} proposals`} />
            <ul className="divide-y divide-line">
              {MATCH_QUEUE.map((q) => (
                <li key={q.id}>
                  <button
                    onClick={() => {
                      setSelected(q.id);
                      setCandidate(0);
                    }}
                    className={`w-full px-4 py-4 text-left transition ${selected === q.id ? "bg-haze/70" : "hover:bg-[#f7fbfe]"}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[14px] font-extrabold text-navy">{q.id}</span>
                      <StatusPill status={q.status} />
                    </div>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-ink">{q.family}</p>
                    <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-quiet">{q.requirement}</p>
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <h3 className="font-display text-[15.5px] font-extrabold text-navy">Decision log</h3>
            <ul className="mt-3.5 space-y-3">
              {log.map((d, i) => (
                <li key={i} className="rounded-xl border border-line bg-[#fbfdff] px-3.5 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[13px] font-extrabold text-navy">{d.id}</span>
                    <span className="text-[11.5px] text-quiet">{d.at}</span>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-ink">{d.action}</p>
                  <p className="text-[12.5px] text-quiet">{d.note}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* workspace */}
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
            {/* family side */}
            <Card className="overflow-hidden">
              <div className="border-b border-line bg-gradient-to-r from-haze to-white px-5 py-4">
                <span className="label text-brand">Family requirements</span>
                <h3 className="mt-1.5 font-display text-[17px] font-extrabold text-navy">{queue.family}</h3>
                <p className="mt-1 text-[13.5px] text-quiet">{queue.requirement}</p>
              </div>
              <ul className="divide-y divide-line">
                {MATCH_FACTORS.map((f, i) => (
                  <li key={f.key} className="flex items-center justify-between gap-3 px-5 py-3">
                    <span className="text-[14px] font-semibold text-ink">{f.label}</span>
                    <span className="text-right text-[13px] text-quiet">{f.note}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* centre */}
            <div className="relative flex flex-col items-center justify-center gap-3 px-1">
              <svg viewBox="0 0 60 200" className="hidden h-40 w-14 lg:block" aria-hidden>
                <path d="M4 20 C 50 70, 10 130, 56 180" stroke="#087BD0" strokeWidth="3" fill="none" strokeDasharray="9 8" opacity="0.7" />
                <circle cx="30" cy="100" r="8" fill="#0755A8" />
              </svg>
              <span className="rounded-full bg-navy px-4 py-2 text-center font-display text-[12px] font-extrabold leading-tight text-white">
                Compare
                <br />
                factors
              </span>
            </div>

            {/* worker side */}
            <Card className="overflow-hidden">
              <div className="border-b border-line bg-gradient-to-r from-lav to-white px-5 py-4">
                <span className="label text-iris">Candidate profile</span>
                <div className="mt-1.5 flex items-center gap-3">
                  <img src={worker.photo} alt="" className="h-12 w-12 rounded-xl object-cover" />
                  <div>
                    <h3 className="font-display text-[17px] font-extrabold text-navy">{worker.name}</h3>
                    <p className="text-[13px] text-quiet">
                      {worker.town} · {worker.availability}
                    </p>
                  </div>
                  <span className="ml-auto"><SampleTag /></span>
                </div>
              </div>
              <ul className="divide-y divide-line">
                {MATCH_FACTORS.map((f, i) => {
                  const st = factorStatus[i];
                  const tone =
                    st.s === "aligned"
                      ? "bg-mist text-[#0b6b73]"
                      : st.s === "partial"
                        ? "bg-lav text-orchid"
                        : "bg-[#fdf8ec] text-[#7a5c1e]";
                  return (
                    <li key={f.key} className="flex items-center justify-between gap-3 px-5 py-3">
                      <span className="text-[14px] font-semibold text-ink">{f.label}</span>
                      <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold ${tone}`}>{st.label}</span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>

          {/* candidate switcher + decision */}
          <Card className="p-5">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-[15.5px] font-extrabold text-navy">Compare candidates</h3>
              <div className="flex flex-wrap gap-2">
                {queue.candidates.map((c, i) => (
                  <button
                    key={c}
                    onClick={() => setCandidate(i)}
                    className={`rounded-full border px-4 py-2 text-[13.5px] font-bold transition ${
                      candidate === i ? "border-navy bg-navy text-white" : "border-line bg-white text-quiet hover:border-sky"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <span className="ml-auto flex items-center gap-2 text-[13px] text-quiet">
                <SampleTag /> Sample profiles
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ["Location compatibility", `${worker.town} · within requested radius`],
                ["Availability overlap", worker.availability],
                ["Shared interests", worker.interests.slice(0, 2).join(", ")],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-[#fbfdff] p-4">
                  <span className="label block text-[9.5px] text-quiet">{k}</span>
                  <span className="mt-1.5 block text-[14px] font-semibold text-ink">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <Button
                onClick={() => setConfirm("approve")}
              >
                <Check size={16} strokeWidth={3} /> Approve &amp; send recommendation
              </Button>
              <Button variant="secondary" onClick={() => setConfirm("reject")}>
                <X size={16} /> Decline candidate
              </Button>
              <Button variant="ghost" onClick={() => notify("A note has been added to this proposal.")}>
                Add note
              </Button>
              <span className="ml-auto text-[13px] text-quiet">
                Every decision is recorded with a timestamp and reason.
              </span>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title={confirm === "approve" ? "Approve and recommend this connection?" : "Decline this candidate?"}
      >
        <div className="space-y-4">
          <p className="text-[15px] leading-relaxed text-quiet">
            {confirm === "approve" ? (
              <>
                <strong className="text-ink">{worker.name}</strong> ({worker.town}) will be
                recommended to <strong className="text-ink">{queue.family}</strong>. The family
                will see the profile and can choose to start an enquiry.
              </>
            ) : (
              <>
                This candidate will be removed from proposal{" "}
                <strong className="text-ink">{queue.id}</strong>. A reason is required so the
                decision can be recorded accurately.
              </>
            )}
          </p>

          {confirm === "reject" && (
            <label className="block">
              <span className="label block text-[9.5px] text-quiet">Reason</span>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-line px-4 py-3 text-[15px] outline-none focus:border-sky"
              >
                <option>Schedule does not align</option>
                <option>Location / travel not suitable</option>
                <option>Experience does not meet the requirement</option>
                <option>Family chose to pause the enquiry</option>
                <option>Other — see note</option>
              </select>
            </label>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button onClick={() => record(confirm === "approve" ? "Approved & recommended" : "Declined")}>
              {confirm === "approve" ? "Approve and send" : "Record decline"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

/* ───────────────────────── bookings, payments, commission ───────────────────────── */

function Bookings() {
  return (
    <div className="space-y-5">
      <Toolbar>
        <SelectFilter label="Status" options={["All statuses", "Confirmed", "Pending", "Cancelled"]} value="All statuses" onChange={() => {}} />
        <SelectFilter label="Period" options={["Next 14 days", "This week", "All"]} value="Next 14 days" onChange={() => {}} />
        <span className="ml-auto flex items-center gap-2.5">
          <SampleTag />
          <Button variant="small" onClick={() => undefined}><Download size={13} /> Export</Button>
        </span>
      </Toolbar>
      <Card>
        <CardHead title="All bookings" hint="Demonstration data" />
        <Table
          head={["Ref", "Family", "Worker", "Date", "Time", "Status", ""]}
          rows={ADMIN_BOOKINGS.map((b) => [
            <span key="r" className="font-semibold text-navy">{b.ref}</span>,
            b.family,
            b.worker,
            b.date,
            b.time,
            <StatusPill key="s" status={b.status} />,
            <button key="o" className="font-semibold text-brand hover:underline">Open</button>,
          ])}
        />
      </Card>
    </div>
  );
}

function Payments() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Gross volume (month)" value="£8,420" hint="Illustrative" />
        <StatCard label="Platform commission" value="£842" hint="At configured rate" tone="purple" />
        <StatCard label="Worker payouts" value="£7,578" hint="Settled & pending" tone="aqua" />
        <StatCard label="Refund requests" value="1" hint="Awaiting review" tone="purple" />
      </div>

      <Card>
        <CardHead title="Transactions" hint="Gross, commission and payout per booking" action={<SampleTag />} />
        <Table
          head={["Ref", "Family", "Gross", "Commission", "Payout", "Status", ""]}
          rows={ADMIN_PAYMENTS.map((p) => [
            <span key="r" className="font-semibold text-navy">{p.ref}</span>,
            p.family,
            p.gross,
            <span key="c" className="text-quiet">{p.commission}</span>,
            <span key="p" className="font-display font-extrabold text-navy">{p.payout}</span>,
            <StatusPill key="s" status={p.status} />,
            <button key="a" className="font-semibold text-brand hover:underline">Receipt</button>,
          ])}
        />
      </Card>

      <NoteBanner tone="warn">
        Payment processing is proposed to be provided by a service such as
        Stripe, subject to implementation and client approval. All amounts shown
        are illustrative.
      </NoteBanner>
    </div>
  );
}

function Commission({ notify }: { notify: (m: string) => void }) {
  const [rate, setRate] = useState(COMMISSION_CONFIG.rate);
  const gross = 100;
  const commission = (gross * rate) / 100;

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-[16px] font-extrabold text-navy">Commission rate</h3>
            <span className="rounded-full bg-lav px-3 py-1.5 text-[12.5px] font-bold text-orchid">Configurable</span>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-quiet">
            {COMMISSION_CONFIG.note}
          </p>

          <label className="mt-5 block">
            <span className="label block text-[9.5px] text-quiet">Rate (%)</span>
            <input
              type="number"
              min={0}
              max={50}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-1.5 w-32 rounded-xl border border-line px-4 py-3 font-display text-[20px] font-extrabold text-navy outline-none focus:border-sky"
            />
          </label>

          <div className="mt-5 flex gap-3">
            <Button onClick={() => notify(`Commission rate saved at ${rate}% (demonstration only).`)}>
              Save rate
            </Button>
            <Button variant="secondary" onClick={() => setRate(COMMISSION_CONFIG.rate)}>
              Reset
            </Button>
          </div>

          <div className="mt-6 space-y-3 border-t border-line pt-5">
            {[
              ["Payout schedule", "Proposed — weekly, subject to approval"],
              ["Minimum payout", "Proposed — £25.00"],
              ["Refund policy", "Not confirmed — client decision required"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-[#c3d3e4] px-4 py-3">
                <span className="text-[14px] font-semibold text-ink">{k}</span>
                <span className="text-right text-[13.5px] text-quiet">{v}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-[16px] font-extrabold text-navy">Illustrative breakdown</h3>
          <p className="mt-1.5 text-[14px] text-quiet">Updates live with the rate above</p>

          <div className="mt-5 space-y-3">
            <div className="rounded-xl border border-line bg-[#fbfdff] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[14.5px] font-semibold text-ink">Family payment</span>
                <span className="font-display text-[22px] font-extrabold text-navy">£{gross.toFixed(2)}</span>
              </div>
            </div>
            <div className="rounded-xl border border-line bg-lav/60 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[14.5px] font-semibold text-orchid">Platform commission ({rate}%)</span>
                <span className="font-display text-[22px] font-extrabold text-orchid">£{commission.toFixed(2)}</span>
              </div>
              <div className="mt-3">
                <ProgressBar value={rate * 4} tone="purple" />
              </div>
            </div>
            <div className="rounded-xl border border-line bg-mist/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[14.5px] font-semibold text-[#0b6b73]">Worker payout</span>
                <span className="font-display text-[22px] font-extrabold text-[#0b6b73]">
                  £{(gross - commission).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <NoteBanner>
            Breakdown shown for design demonstration. Final rates, payout rules
            and refund handling require client confirmation.
          </NoteBanner>
        </Card>
      </div>
    </div>
  );
}

/* ───────────────────────── training, contracts, messages, verification ───────────────────────── */

function TrainingMgmt({ notify }: { notify: (m: string) => void }) {
  const modules = [
    ["Introduction to Person-Centred Support", "45 min", "112", "96", "Published"],
    ["Keeping Records Clear and Accurate", "30 min", "104", "88", "Published"],
    ["Privacy and Data Protection Essentials", "40 min", "98", "71", "Published"],
    ["Boundaries and Professional Conduct", "35 min", "64", "22", "Published"],
    ["Safeguarding Awareness (Proposed)", "50 min", "0", "0", "Draft"],
  ];
  return (
    <div className="space-y-5">
      <Toolbar>
        <SelectFilter label="Status" options={["All", "Published", "Draft"]} value="All" onChange={() => {}} />
        <span className="ml-auto">
          <Button variant="small" onClick={() => notify("New module form would open here.")}>
            <Plus size={13} /> Add module
          </Button>
        </span>
      </Toolbar>

      <Card>
        <CardHead title="Training library" hint="Sample titles — no accreditation is claimed" action={<SampleTag />} />
        <Table
          head={["Module", "Length", "Assigned", "Completed", "Status", ""]}
          rows={modules.map((m) => [
            <span key="0" className="font-semibold text-navy">{m[0]}</span>,
            m[1],
            m[2],
            m[3],
            <StatusPill key="4" status={m[4] === "Published" ? "Approved" : "Draft"} />,
            <button key="5" onClick={() => notify(`Editing ${m[0]}`)} className="font-semibold text-brand hover:underline">
              Manage
            </button>,
          ])}
        />
      </Card>

      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Assignment</h3>
        <p className="mt-1.5 text-[14px] text-quiet">Assign modules to individual workers or the whole network.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={() => notify("Module assigned to 112 workers (demonstration).")}>
            Assign to all workers
          </Button>
          <Button variant="secondary" onClick={() => notify("Assignment dialog would open here.")}>
            Assign to selected worker
          </Button>
        </div>
      </Card>
    </div>
  );
}

function ContractsMgmt({ notify }: { notify: (m: string) => void }) {
  const templates = [
    ["Support Agreement (Family)", "Service agreement", "Draft", "Updated 10 Mar 2026"],
    ["Worker Platform Agreement", "Agreement", "Approved", "Updated 02 Mar 2026"],
    ["Data Processing Agreement", "Privacy", "Approved", "Updated 02 Mar 2026"],
    ["Booking Terms", "Terms", "Draft", "Awaiting client wording"],
  ];
  const issued = [
    ["CTR-0412", "Support Agreement — Whitlock", "S. Whitlock", "A. Merrow", "06 Mar 2026", "Accepted"],
    ["CTR-0413", "Worker Platform Agreement", "—", "A. Merrow", "02 Mar 2026", "Awaiting Signature"],
    ["CTR-0414", "Booking Terms (Proposed)", "S. Whitlock", "—", "10 Mar 2026", "Sent"],
  ];
  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <Card>
          <CardHead
            title="Templates"
            hint="Legal wording must be supplied or approved separately"
            action={
              <Button variant="small" onClick={() => notify("Template editor would open here.")}>
                <Plus size={13} /> New
              </Button>
            }
          />
          <ul className="divide-y divide-line">
            {templates.map(([t, type, status, updated]) => (
              <li key={t} className="flex flex-wrap items-center gap-3 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[14.5px] font-extrabold text-navy">{t}</p>
                  <p className="text-[12.5px] text-quiet">
                    {type} · {updated}
                  </p>
                </div>
                <StatusPill status={status === "Approved" ? "Accepted" : "Draft"} />
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHead title="Issued agreements" hint="Signing status tracked per document" />
          <Table
            head={["Ref", "Agreement", "Family", "Worker", "Issued", "Status"]}
            rows={issued.map((r) => [
              <span key="0" className="font-semibold text-navy">{r[0]}</span>,
              r[1],
              r[2],
              r[3],
              <span key="4" className="text-quiet">{r[4]}</span>,
              <StatusPill key="5" status={r[5]} />,
            ])}
          />
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-[16px] font-extrabold text-navy">Secure document store</h3>
            <p className="mt-1 text-[14px] text-quiet">
              Completed agreements are stored against both parties with a full
              document history, download and permission controls.
            </p>
          </div>
          <Button variant="secondary" onClick={() => notify("Document upload would open here.")}>
            Upload signed copy
          </Button>
        </div>
      </Card>
    </div>
  );
}

function MessagesMgmt({ live }: { live: Live | null }) {
  const threads = [
    ["Sarah W. ↔ Alex M.", "Thursday works well — see you at the promenade.", "09:41", 0],
    ["Priya N. ↔ Daniel O.", "Thanks for the introduction!", "Yesterday", 0],
    ["Michael D. ↔ Lean On Us", "Could we discuss weekend availability?", "Mon", 1],
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
      <Card>
        <CardHead title="Platform conversations" hint="Administrators can view where permitted" />
        <ul className="divide-y divide-line">
          {threads.map(([n, m, t]) => (
            <li key={n as string}>
              <button className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-[#f7fbfe]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-haze text-brand">
                  <MessageCircle size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[14.5px] font-extrabold text-navy">{n}</span>
                  <span className="block truncate text-[13px] text-quiet">{m}</span>
                </span>
                <span className="text-[11.5px] text-quiet">{t}</span>
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="flex flex-col">
        <CardHead title="Sarah W. ↔ Alex M." hint="Demonstration data" />
        <div className="flex-1 space-y-4 bg-[#fbfdff] p-5">
          {[
            ["them", "Hi Alex, thanks for the enquiry response. Thursday afternoons are the priority for us."],
            ["me", "Thursday works for me. Shall I meet at the promenade at 2pm?"],
            ["them", "Thursday works well — see you at the promenade."],
          ].map(([f, t], i) => (
            <div key={i} className={`flex ${f === "me" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed ${
                  f === "me" ? "rounded-br-md bg-brand text-white" : "rounded-bl-md border border-line bg-white text-ink"
                }`}
              >
                {t}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-line p-4">
          <NoteBanner>
            Administrative access to message content should be scoped by
            permission — proposed, subject to policy confirmation.
          </NoteBanner>
        </div>
      </Card>
    </div>
  );
}

function VerificationMgmt({ notify }: { notify: (m: string) => void }) {
  const queue = [
    ["Daniel Okafor", "Qualification certificate", "Further Information Required", "10 Mar 2026"],
    ["Emily Hart", "Photo ID, proof of address", "Under Review", "11 Mar 2026"],
    ["Chris Bell", "Photo ID, training certificate", "Under Review", "11 Mar 2026"],
    ["Nadia Rahman", "No documents yet", "Not Submitted", "10 Mar 2026"],
  ];
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Awaiting review" value="2" hint="Oldest: 2 days" tone="purple" />
        <StatCard label="Information requested" value="1" hint="Awaiting worker" />
        <StatCard label="Approved this month" value="14" hint="Profiles unlocked" tone="aqua" />
      </div>

      <Card>
        <CardHead title="Document review queue" hint="Only authorised reviewers can open files" />
        <Table
          head={["Worker", "Documents", "Status", "Submitted", "Actions"]}
          rows={queue.map((q) => [
            <span key="0" className="font-semibold text-navy">{q[0]}</span>,
            <span key="1" className="text-quiet">{q[1]}</span>,
            <StatusPill key="2" status={q[2]} />,
            <span key="3" className="text-quiet">{q[3]}</span>,
            <span key="4" className="flex gap-2.5">
              <button onClick={() => notify(`${q[0]} approved.`)} className="font-semibold text-brand hover:underline">
                Approve
              </button>
              <button onClick={() => notify(`Further information requested from ${q[0]}.`)} className="font-semibold text-quiet hover:text-ink">
                Request info
              </button>
            </span>,
          ])}
        />
      </Card>

      <NoteBanner tone="warn">
        Workers must never be presented as verified before the relevant checks
        have actually been completed. The specific checks to be run will be
        confirmed with the business before launch.
      </NoteBanner>
    </div>
  );
}

/* ───────────────────────── reports, content, settings ───────────────────────── */

function Reports() {
  const [metric, setMetric] = useState("Registrations");
  const maxMatch = Math.max(...REPORT_SERIES.matching.map((m) => m.reviews));
  return (
    <div className="space-y-5">
      <Toolbar>
        <SelectFilter label="Report" options={["Registrations", "Matching activity", "Booking activity", "Payments"]} value={metric} onChange={setMetric} />
        <SelectFilter label="Period" options={["Last 6 months", "Last 12 months", "Year to date"]} value="Last 6 months" onChange={() => {}} />
        <span className="ml-auto flex items-center gap-2.5">
          <SampleTag />
          <Button variant="small" onClick={() => undefined}><Download size={13} /> Export</Button>
        </span>
      </Toolbar>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHead title="Registration trends" hint="Families vs workers per month" />
          <div className="p-6">
            <div className="flex h-52 items-end gap-4">
              {REPORT_SERIES.registrations.map((r) => (
                <div key={r.m} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-full w-full items-end justify-center gap-1.5">
                    <div className="w-1/2 rounded-t-md bg-gradient-to-t from-brand to-sky" style={{ height: `${(r.families / 30) * 100}%` }} />
                    <div className="w-1/2 rounded-t-md bg-gradient-to-t from-orchid to-iris" style={{ height: `${(r.workers / 40) * 100}%` }} />
                  </div>
                  <span className="text-[12px] font-semibold text-quiet">{r.m}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHead title="Matching activity" hint="Reviews, recommendations and agreed connections" />
          <div className="p-6 space-y-4">
            {REPORT_SERIES.matching.map((m) => (
              <div key={m.m} className="flex items-center gap-4">
                <span className="w-10 text-[12.5px] font-semibold text-quiet">{m.m}</span>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="h-3 rounded-full bg-brand" style={{ width: `${(m.reviews / maxMatch) * 100}%` }} />
                    <span className="text-[11.5px] text-quiet">{m.reviews} reviews</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 rounded-full bg-iris" style={{ width: `${(m.sent / maxMatch) * 100}%` }} />
                    <span className="text-[11.5px] text-quiet">{m.sent} sent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 rounded-full bg-aqua" style={{ width: `${(m.agreed / maxMatch) * 100}%` }} />
                    <span className="text-[11.5px] text-quiet">{m.agreed} agreed</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHead title="Worker registration statistics" />
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            {[
              ["Applications received", "112"],
              ["Approved", "94"],
              ["Under review", "9"],
              ["Information requested", "6"],
              ["Declined", "3"],
              ["Average review time", "1.8 days"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-line bg-[#fbfdff] p-4">
                <span className="label block text-[9.5px] text-quiet">{k}</span>
                <span className="mt-1.5 block font-display text-[20px] font-extrabold text-navy">{v}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHead title="Payment report" hint="Illustrative figures" action={<SampleTag />} />
          <div className="p-6 space-y-4">
            {[
              ["Gross volume", 8420, "£8,420"],
              ["Commission", 842, "£842"],
              ["Worker payouts", 7578, "£7,578"],
              ["Refunds", 72, "£72"],
            ].map(([k, v, label]) => (
              <div key={k as string}>
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-quiet">{k}</span>
                  <span className="font-display font-extrabold text-navy">{label}</span>
                </div>
                <div className="mt-1.5">
                  <ProgressBar value={((v as number) / 8420) * 100} tone="aqua" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function ContentMgmt({ notify }: { notify: (m: string) => void }) {
  const blocks = [
    ["Homepage hero heading", "Finding the right support starts with the right connection.", "Published"],
    ["Service areas", SERVICE_AREAS.join(" · "), "Published"],
    ["Nationwide coverage statement", "Not published — awaiting confirmation", "Draft"],
    ["Contact telephone number", "Not supplied by client", "Draft"],
    ["Testimonials", "None — no real testimonials available", "Draft"],
  ];
  return (
    <div className="space-y-5">
      <NoteBanner tone="warn">
        Proposed feature. Content editing is shown as a designed placeholder —
        implementation scope to be confirmed.
      </NoteBanner>
      <Card>
        <CardHead
          title="Editable content blocks"
          hint="Keep the website flexible as the business grows"
          action={
            <Button variant="small" onClick={() => notify("Content editor would open here.")}>
              <Plus size={13} /> Add block
            </Button>
          }
        />
        <div className="divide-y divide-line">
          {blocks.map(([k, v, s]) => (
            <div key={k} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="font-display text-[14.5px] font-extrabold text-navy">{k}</p>
                <p className="mt-0.5 text-[13.5px] text-quiet">{v}</p>
              </div>
              <StatusPill status={s === "Published" ? "Approved" : "Draft"} />
              <Button variant="secondary" className="px-4 py-2 text-[13px]" onClick={() => notify(`Editing “${k}”.`)}>
                Edit
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SettingsMgmt({ notify }: { notify: (m: string) => void }) {
  const [areas, setAreas] = useState(SERVICE_AREAS);
  const [newArea, setNewArea] = useState("");
  const [rate, setRate] = useState(COMMISSION_CONFIG.rate);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Organisation</h3>
        <div className="mt-4 grid gap-4">
          {[
            ["Trading name", "Lean On Us — Support Matching Service"],
            ["Region", "West Sussex, United Kingdom"],
            ["Primary contact email", "Not supplied by client"],
            ["Telephone", "Not supplied by client"],
            ["Postal address", "Not supplied by client"],
          ].map(([k, v]) => (
            <label key={k} className="block">
              <span className="label block text-[9.5px] text-quiet">{k}</span>
              <input
                defaultValue={v}
                placeholder={v.includes("Not supplied") ? "Placeholder — awaiting client" : ""}
                className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none transition focus:border-sky"
              />
            </label>
          ))}
        </div>
        <div className="mt-5">
          <Button onClick={() => notify("Organisation settings saved.")}>Save settings</Button>
        </div>
      </Card>

      <div className="space-y-5">
        <Card className="p-6">
          <h3 className="font-display text-[16px] font-extrabold text-navy">Service areas</h3>
          <p className="mt-1.5 text-[14px] text-quiet">
            Published on the website and used to scope matching. Add an area
            without a redesign.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {areas.map((a) => (
              <span key={a} className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[13.5px] font-bold text-navy">
                <MapPin size={14} className="text-iris" /> {a}
                <button
                  onClick={() => setAreas((x) => x.filter((y) => y !== a))}
                  aria-label={`Remove ${a}`}
                  className="text-quiet transition hover:text-[#a43232]"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-4 flex gap-2.5">
            <input
              value={newArea}
              onChange={(e) => setNewArea(e.target.value)}
              placeholder="Add a town…"
              aria-label="New service area"
              className="flex-1 rounded-xl border border-line px-4 py-2.5 text-[15px] outline-none focus:border-sky"
            />
            <Button
              onClick={() => {
                if (!newArea.trim()) return;
                setAreas((x) => [...x, newArea.trim()]);
                setNewArea("");
                notify("Service area added.");
              }}
            >
              Add
            </Button>
          </div>
          <p className="mt-4 rounded-xl border border-dashed border-[#c3d3e4] bg-[#f9fcfe] px-4 py-3 text-[13px] text-quiet">
            Wider or nationwide coverage is deliberately not claimed publicly
            until confirmed by the business.
          </p>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-[16px] font-extrabold text-navy">Platform</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="label block text-[9.5px] text-quiet">Commission rate (%)</span>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] font-bold text-navy outline-none focus:border-sky"
              />
            </label>
            <label className="block">
              <span className="label block text-[9.5px] text-quiet">Currency</span>
              <input
                defaultValue="GBP (£)"
                className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none focus:border-sky"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="label block text-[9.5px] text-quiet">Payment provider</span>
              <input
                defaultValue="Stripe — proposed, subject to approval"
                className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none focus:border-sky"
              />
            </label>
          </div>
          <div className="mt-5 flex gap-3">
            <Button onClick={() => notify("Platform settings saved.")}>Save</Button>
            <Button variant="secondary" onClick={() => notify("Role permissions screen would open here.")}>
              Manage roles &amp; permissions
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
