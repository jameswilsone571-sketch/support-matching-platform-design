"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  User,
  CalendarClock,
  Sparkles,
  Inbox,
  MessageCircle,
  CalendarDays,
  Wallet,
  GraduationCap,
  FileText,
  ShieldCheck,
  Settings,
  MapPin,
  Clock,
  Check,
  Download,
  Plus,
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
  WORKER_SUMMARY,
  WORKER_ENQUIRIES,
  WORKER_EARNINGS,
  TRAINING_MODULES,
  WORKER_CONTRACTS,
  AVAILABILITY_WEEK,
} from "@/lib/data";
import { SampleTag, StatusPill, ProgressBar, Button } from "@/components/ui";

const NAV: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "My Profile", icon: User },
  { id: "availability", label: "My Availability", icon: CalendarClock },
  { id: "matches", label: "Potential Matches", icon: Sparkles, badge: 3 },
  { id: "enquiries", label: "Family Enquiries", icon: Inbox, badge: 3 },
  { id: "messages", label: "Messages", icon: MessageCircle, badge: 2 },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "earnings", label: "Earnings", icon: Wallet },
  { id: "training", label: "Training", icon: GraduationCap },
  { id: "contracts", label: "Contracts", icon: FileText },
  { id: "verification", label: "Verification", icon: ShieldCheck },
  { id: "settings", label: "Settings", icon: Settings },
];

const TITLES: Record<string, [string, string]> = {
  dashboard: ["Dashboard", "Your week at a glance"],
  profile: ["My Profile", "How families see you"],
  availability: ["My Availability", "Set the days and hours you can work"],
  matches: ["Potential Matches", "Opportunities matched to your profile"],
  enquiries: ["Family Enquiries", "Requests to consider"],
  messages: ["Messages", "Conversations with families and our team"],
  bookings: ["Bookings", "Confirmed and pending sessions"],
  earnings: ["Earnings", "Illustrative payments and payouts"],
  training: ["Training", "Modules, progress and certificates"],
  contracts: ["Contracts", "Agreements issued to you"],
  verification: ["Verification", "Document review status"],
  settings: ["Settings", "Account and notification preferences"],
};

export function WorkerPortal() {
  const [active, setActive] = useState("dashboard");
  const [toast, setToast] = useState<string | null>(null);
  const [enquiry, setEnquiry] = useState<(typeof WORKER_ENQUIRIES)[number] | null>(null);

  const notify = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 3200);
  };

  const [title, subtitle] = TITLES[active] ?? TITLES.dashboard;

  return (
    <PortalShell
      nav={NAV}
      active={active}
      onNav={setActive}
      title={title}
      subtitle={subtitle}
      accent="purple"
      user={{ name: "Alex Merrow", role: "Support worker · Worthing", initials: "AM" }}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        {active === "dashboard" && <Dashboard onNav={setActive} notify={notify} onEnquiry={setEnquiry} />}
        {active === "profile" && <Profile notify={notify} />}
        {active === "availability" && <Availability notify={notify} />}
        {active === "matches" && <Matches notify={notify} onEnquiry={setEnquiry} />}
        {active === "enquiries" && <Enquiries notify={notify} onOpen={setEnquiry} />}
        {active === "messages" && <Messages notify={notify} />}
        {active === "bookings" && <Bookings />}
        {active === "earnings" && <Earnings />}
        {active === "training" && <Training notify={notify} />}
        {active === "contracts" && <Contracts notify={notify} />}
        {active === "verification" && <Verification notify={notify} />}
        {active === "settings" && <SettingsSection notify={notify} />}
      </div>

      <Toast message={toast} />

      <Modal
        open={!!enquiry}
        onClose={() => setEnquiry(null)}
        title={enquiry ? `Enquiry ${enquiry.ref}` : "Enquiry"}
      >
        {enquiry && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              <StatusPill status={enquiry.status} />
              <span className="rounded-full bg-haze px-3 py-1.5 text-[12.5px] font-bold text-brand">
                <MapPin size={12} className="mr-1 inline" /> {enquiry.area}
              </span>
            </div>
            <p className="text-[15px] leading-relaxed text-ink">{enquiry.summary}</p>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-[#fbfdff] p-4">
                <dt className="label text-[9.5px] text-quiet">Preferred schedule</dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-ink">{enquiry.schedule}</dd>
              </div>
              <div className="rounded-xl border border-line bg-[#fbfdff] p-4">
                <dt className="label text-[9.5px] text-quiet">Information shared</dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-ink">General requirements only</dd>
              </div>
            </dl>
            <NoteBanner>
              Contact details and personal information are only shared once both
              sides agree to connect.
            </NoteBanner>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  setEnquiry(null);
                  notify("Interest registered — the team will be in touch.");
                }}
              >
                Register interest
              </Button>
              <Button variant="secondary" onClick={() => setEnquiry(null)}>
                Not this time
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </PortalShell>
  );
}

function Dashboard({
  onNav,
  notify,
  onEnquiry,
}: {
  onNav: (id: string) => void;
  notify: (m: string) => void;
  onEnquiry: (e: (typeof WORKER_ENQUIRIES)[number]) => void;
}) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight text-[#12233a]">
            Welcome back, Alex.
          </h2>
          <p className="mt-1.5 text-[15px] text-quiet">
            Your profile is under review and three new enquiries arrived this week.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="secondary" onClick={() => onNav("availability")}>
            Update availability
          </Button>
          <Button onClick={() => onNav("matches")}>
            Review matches <Sparkles size={16} />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {WORKER_SUMMARY.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} hint={s.hint} tone={s.tone as "blue"} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHead
            title="New enquiries"
            hint="General information only — sample data"
            action={
              <button onClick={() => onNav("enquiries")} className="text-[13.5px] font-bold text-brand hover:underline">
                View all
              </button>
            }
          />
          <div className="divide-y divide-line">
            {WORKER_ENQUIRIES.map((e) => (
              <div key={e.ref} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-extrabold text-navy">{e.area}</span>
                    <StatusPill status={e.status} />
                    <SampleTag />
                  </div>
                  <p className="mt-1 text-[14px] text-quiet">{e.summary}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-semibold text-orchid">
                    <Clock size={12} /> {e.schedule}
                  </p>
                </div>
                <Button variant="small" onClick={() => onEnquiry(e)}>
                  Open
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[15.5px] font-extrabold text-navy">Training progress</h3>
              <span className="text-[13px] font-bold text-iris">60%</span>
            </div>
            <div className="mt-3">
              <ProgressBar value={60} tone="purple" />
            </div>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {TRAINING_MODULES.slice(0, 3).map((t) => (
                <li key={t.title} className="flex items-center gap-2.5 text-quiet">
                  <Check size={14} className="text-aqua" strokeWidth={3} /> {t.title}
                </li>
              ))}
            </ul>
            <button onClick={() => onNav("training")} className="mt-4 text-[13.5px] font-bold text-brand hover:underline">
              Continue training →
            </button>
          </Card>

          <Card className="p-5">
            <h3 className="font-display text-[15.5px] font-extrabold text-navy">Next bookings</h3>
            <ul className="mt-3 space-y-3">
              {[
                ["Thu 19 Mar", "14:00 – 17:00", "Worthing"],
                ["Sat 21 Mar", "10:30 – 13:00", "Littlehampton"],
              ].map(([d, t, a]) => (
                <li key={d} className="flex items-center justify-between rounded-xl border border-line px-4 py-3">
                  <span>
                    <span className="block font-display text-[14.5px] font-extrabold text-navy">{d}</span>
                    <span className="block text-[12.5px] text-quiet">
                      {t} · {a}
                    </span>
                  </span>
                  <StatusPill status="Confirmed" />
                </li>
              ))}
            </ul>
            <button onClick={() => onNav("bookings")} className="mt-4 text-[13.5px] font-bold text-brand hover:underline">
              All bookings →
            </button>
          </Card>
        </div>
      </div>

      <NoteBanner>
        All profiles, enquiries, earnings and statistics in this portal are
        demonstration data.
      </NoteBanner>
    </>
  );
}

function Profile({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
      <Card className="overflow-hidden">
        <img src="/images/worker-b.jpg" alt="Profile photograph" className="h-56 w-full object-cover object-top" />
        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[19px] font-extrabold text-navy">Alex Merrow</h3>
            <SampleTag />
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-quiet">
            <MapPin size={14} /> Worthing, West Sussex
          </p>
          <div className="mt-3">
            <StatusPill status="Under Review" />
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["Community outings", "Routine & planning", "Cooking together", "Transport"].map((s) => (
              <span key={s} className="rounded-full bg-haze px-2.5 py-1 text-[11.5px] font-semibold text-brand">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <Button variant="secondary" className="w-full" onClick={() => notify("Photo upload would open here.")}>
              Change photograph
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <CardHead title="Profile content" hint="Visible to families once your profile is approved" />
        <div className="grid gap-5 p-6 pt-5 sm:grid-cols-2">
          {[
            ["Biography", "I enjoy helping people get out and do the things they actually enjoy — coastal walks, matches, and trying new cafés."],
            ["Experience", "4 years supporting adults in community settings"],
            ["Previous roles", "Community mentor, peer support worker"],
            ["Skills", "Community outings, routine & planning, cooking together, transport"],
            ["Qualifications", "Relevant college qualification, first aid at work"],
            ["Relevant training", "Safeguarding awareness, privacy & data protection"],
            ["Interests", "Football, live music, sea swimming"],
            ["Location", "Worthing · travels up to 5 miles"],
          ].map(([k, v]) => (
            <label key={k} className={k === "Biography" ? "sm:col-span-2 block" : "block"}>
              <span className="label block text-[9.5px] text-quiet">{k}</span>
              {k === "Biography" || k === "Skills" ? (
                <textarea
                  defaultValue={v}
                  rows={k === "Biography" ? 3 : 2}
                  className="mt-1.5 w-full resize-none rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none transition focus:border-sky focus:ring-4 focus:ring-[#14c6d0]/15"
                />
              ) : (
                <input
                  defaultValue={v}
                  className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none transition focus:border-sky focus:ring-4 focus:ring-[#14c6d0]/15"
                />
              )}
            </label>
          ))}
        </div>
        <div className="flex gap-3 border-t border-line px-6 py-5">
          <Button onClick={() => notify("Profile updated.")}>Save profile</Button>
          <Button variant="secondary" onClick={() => notify("Preview opened.")}>
            Preview as a family sees it
          </Button>
        </div>
      </Card>
    </div>
  );
}

function Availability({ notify }: { notify: (m: string) => void }) {
  const [week, setWeek] = useState(
    AVAILABILITY_WEEK.map((d) => ({ ...d, on: d.slots.length > 0 })),
  );
  const [unavailable, setUnavailable] = useState<string[]>(["28 Mar 2026"]);

  const toggle = (day: string) =>
    setWeek((w) => w.map((d) => (d.day === day ? { ...d, on: !d.on } : d)));

  return (
    <div className="space-y-5">
      <Toolbar>
        <span className="label text-[9.5px] text-quiet">Week commencing</span>
        <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13.5px] font-bold text-navy">
          16 March 2026
        </span>
        <div className="ml-auto flex gap-2.5">
          <Button variant="secondary" className="px-4 py-2 text-[13px]" onClick={() => notify("Previous week")}>
            ←
          </Button>
          <Button variant="secondary" className="px-4 py-2 text-[13px]" onClick={() => notify("Next week")}>
            →
          </Button>
        </div>
      </Toolbar>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {week.map((d) => (
          <Card key={d.day} className={`p-4 transition ${d.on ? "border-iris/40 shadow-soft" : ""}`}>
            <div className="flex items-center justify-between">
              <span className="font-display text-[15px] font-extrabold text-navy">{d.day}</span>
              <button
                role="switch"
                aria-checked={d.on}
                aria-label={`Available on ${d.day}`}
                onClick={() => toggle(d.day)}
                className={`relative h-6 w-11 rounded-full transition ${d.on ? "bg-iris" : "bg-[#d5e1ee]"}`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${d.on ? "left-[22px]" : "left-0.5"}`}
                />
              </button>
            </div>
            <div className="mt-3 min-h-[86px] space-y-2">
              {d.on ? (
                d.slots.length ? (
                  d.slots.map((s) => (
                    <div
                      key={s}
                      className="rounded-lg border border-[#ecd6f6] bg-lav px-2.5 py-2 text-[12.5px] font-semibold text-orchid"
                    >
                      {s}
                    </div>
                  ))
                ) : (
                  <button
                    onClick={() => notify(`Add a time slot for ${d.day}.`)}
                    className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-[#c3d3e4] px-2 py-3 text-[12.5px] font-semibold text-quiet transition hover:border-iris hover:text-iris"
                  >
                    <Plus size={13} /> Add slot
                  </button>
                )
              ) : (
                <p className="pt-4 text-center text-[12.5px] text-quiet">Unavailable</p>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHead
            title="Unavailable dates"
            hint="Holidays, appointments or days you cannot work"
            action={
              <Button variant="small" onClick={() => notify("Date picker would open here.")}>
                <Plus size={13} /> Add date
              </Button>
            }
          />
          <ul className="divide-y divide-line">
            {unavailable.map((d) => (
              <li key={d} className="flex items-center justify-between px-5 py-3.5">
                <span className="text-[14.5px] font-semibold text-ink">{d}</span>
                <button
                  onClick={() => {
                    setUnavailable((u) => u.filter((x) => x !== d));
                    notify("Date removed from unavailability.");
                  }}
                  className="text-[13px] font-bold text-quiet hover:text-[#a43232]"
                >
                  Remove
                </button>
              </li>
            ))}
            {unavailable.length === 0 && (
              <li className="px-5 py-6 text-center text-[14px] text-quiet">No unavailable dates set.</li>
            )}
          </ul>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-[16px] font-extrabold text-navy">Working preferences</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              ["Travel radius", "Within 5 miles"],
              ["Preferred areas", "Worthing, Littlehampton"],
              ["Typical hours", "13:00 – 18:00"],
              ["Notice period", "48 hours"],
            ].map(([k, v]) => (
              <label key={k} className="block">
                <span className="label block text-[9.5px] text-quiet">{k}</span>
                <input
                  defaultValue={v}
                  className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none transition focus:border-sky"
                />
              </label>
            ))}
          </div>
          <div className="mt-5">
            <Button onClick={() => notify("Availability saved.")}>Save availability</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Matches({ notify, onEnquiry }: { notify: (m: string) => void; onEnquiry: (e: (typeof WORKER_ENQUIRIES)[number]) => void }) {
  const items = [
    { ...WORKER_ENQUIRIES[0], fit: "Strong overlap on schedule and interests" },
    { ...WORKER_ENQUIRIES[1], fit: "Weekend availability matches" },
    { ...WORKER_ENQUIRIES[2], fit: "Evening availability matches" },
  ];
  return (
    <div className="space-y-5">
      <NoteBanner>
        Potential matches show general requirements only. Personal details are
        revealed once both sides agree to connect, and every suggestion is
        reviewed by the Lean On Us team before it is sent.
      </NoteBanner>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((e) => (
          <Card key={e.ref} className="flex flex-col p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[16px] font-extrabold text-navy">{e.area}</span>
              <StatusPill status={e.status} />
            </div>
            <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-quiet">{e.summary}</p>
            <p className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-orchid">
              <Clock size={13} /> {e.schedule}
            </p>
            <div className="mt-3 rounded-xl bg-lav/70 px-3.5 py-2.5 text-[13px] font-semibold text-orchid">
              {e.fit}
            </div>
            <div className="mt-4 flex gap-2.5">
              <Button variant="small" onClick={() => onEnquiry(e)}>
                View details
              </Button>
              <Button variant="secondary" className="px-4 py-2 text-[13px]" onClick={() => notify("Marked as not a fit.")}>
                Not a fit
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Enquiries({ notify, onOpen }: { notify: (m: string) => void; onOpen: (e: (typeof WORKER_ENQUIRIES)[number]) => void }) {
  const [filter, setFilter] = useState("All statuses");
  const rows = WORKER_ENQUIRIES.filter((e) => filter === "All statuses" || e.status === filter);
  return (
    <>
      <Toolbar>
        <SelectFilter label="Status" options={["All statuses", "New", "Under Review", "Replied"]} value={filter} onChange={setFilter} />
        <span className="ml-auto text-[13px] text-quiet">{rows.length} enquir(y/ies)</span>
      </Toolbar>
      <Card>
        <CardHead title="Enquiries received" hint="Only information you are authorised to see is shown" />
        <Table
          head={["Ref", "Area", "Requirements summary", "Preferred schedule", "Status", ""]}
          rows={rows.map((e) => [
            <span key="r" className="font-semibold text-navy">{e.ref}</span>,
            e.area,
            <span key="s" className="text-quiet">{e.summary}</span>,
            e.schedule,
            <StatusPill key="p" status={e.status} />,
            <button key="a" onClick={() => onOpen(e)} className="font-semibold text-brand hover:underline">
              Open
            </button>,
          ])}
        />
      </Card>
    </>
  );
}

function Messages({ notify }: { notify: (m: string) => void }) {
  const [draft, setDraft] = useState("");
  return (
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className="border-r border-line">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-[15.5px] font-extrabold text-navy">Conversations</h2>
          </div>
          <ul>
            {[
              { n: "Sarah W.", m: "Thursday works well — see you at the promenade.", t: "09:41", u: 1, p: "/images/worker-a.jpg" },
              { n: "Lean On Us Team", m: "Your profile has moved to Under Review.", t: "Mon", u: 1, p: null },
              { n: "Priya N.", m: "Thanks for the introduction!", t: "Fri", u: 0, p: "/images/worker-c.jpg" },
            ].map((c) => (
              <li key={c.n}>
                <button className="flex w-full gap-3 border-b border-line/70 px-5 py-4 text-left transition hover:bg-[#f7fbfe]">
                  {c.p ? (
                    <img src={c.p} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-iris text-[12px] font-extrabold text-white">
                      LOU
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-[14.5px] font-extrabold text-navy">{c.n}</span>
                      <span className="text-[11.5px] text-quiet">{c.t}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-quiet">{c.m}</span>
                  </span>
                  {c.u > 0 && <span className="mt-1 h-5 w-5 rounded-full bg-iris text-center text-[11px] font-extrabold leading-5 text-white">1</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex min-h-[520px] flex-col">
          <div className="border-b border-line px-5 py-4">
            <h3 className="font-display text-[15.5px] font-extrabold text-navy">Sarah W.</h3>
            <p className="text-[12.5px] text-quiet">Sample conversation · demonstration data</p>
          </div>
          <div className="flex-1 space-y-4 bg-[#fbfdff] p-5">
            {[
              { f: "them", t: "Hi Alex, thanks for the enquiry response. Thursday afternoons are the priority for us.", time: "09:12" },
              { f: "me", t: "Thursday works for me. Shall I meet you at the promenade at 2pm?", time: "09:35" },
              { f: "them", t: "Thursday works well — see you at the promenade.", time: "09:41" },
            ].map((m, i) => (
              <div key={i} className={`flex ${m.f === "me" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed ${
                    m.f === "me" ? "rounded-br-md bg-iris text-white" : "rounded-bl-md border border-line bg-white text-ink"
                  }`}
                >
                  {m.t}
                  <span className={`mt-1.5 block text-[11px] ${m.f === "me" ? "text-[#ead6f5]" : "text-quiet"}`}>{m.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-line p-4">
            <div className="flex items-end gap-2.5">
              <button
                onClick={() => notify("Attachment picker would open here.")}
                aria-label="Attach a file"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-quiet hover:border-iris hover:text-iris"
              >
                <Download size={16} />
              </button>
              <textarea
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a message…"
                aria-label="Message"
                className="min-h-[44px] flex-1 resize-none rounded-2xl border border-line px-4 py-3 text-[15px] outline-none transition focus:border-iris focus:ring-4 focus:ring-[#9824b5]/15"
              />
              <Button
                variant="aqua"
                className="h-11 w-11 rounded-full px-0 py-0"
                onClick={() => {
                  if (!draft.trim()) return;
                  setDraft("");
                  notify("Message sent.");
                }}
              >
                ↑
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Bookings() {
  const rows = [
    ["LOU-2418", "Sarah W.", "Thu 19 Mar 2026", "14:00 – 17:00", "Worthing", "Confirmed"],
    ["LOU-2431", "Sarah W.", "Sat 21 Mar 2026", "10:30 – 13:00", "Littlehampton", "Pending"],
    ["LOU-2402", "Priya N.", "Fri 20 Mar 2026", "18:00 – 21:00", "Worthing", "Confirmed"],
    ["LOU-2390", "Sarah W.", "Thu 12 Mar 2026", "14:00 – 17:00", "Worthing", "Completed"],
  ];
  return (
    <>
      <Toolbar>
        <SelectFilter label="Status" options={["All statuses", "Confirmed", "Pending", "Completed"]} value="All statuses" onChange={() => {}} />
        <span className="ml-auto text-[13px] text-quiet">Sample schedule</span>
      </Toolbar>
      <Card>
        <CardHead title="Upcoming and recent bookings" />
        <Table
          head={["Ref", "Family", "Date", "Time", "Area", "Status"]}
          rows={rows.map((r) => [
            <span key="0" className="font-semibold text-navy">{r[0]}</span>,
            r[1],
            r[2],
            r[3],
            <span key="4" className="text-quiet">{r[4]}</span>,
            <StatusPill key="5" status={r[5]} />,
          ])}
        />
      </Card>
    </>
  );
}

function Earnings() {
  const total = WORKER_EARNINGS.reduce((s, e) => s + parseFloat(e.net.replace("£", "")), 0);
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total earnings" value={`£${total.toFixed(2)}`} hint="Illustrative" tone="purple" />
        <StatCard label="Pending payments" value="£54.00" hint="Due 21 Mar 2026" tone="blue" />
        <StatCard label="Completed bookings" value="18" hint="Since joining" tone="aqua" />
        <StatCard label="Platform commission" value="10%" hint="Configurable — not finalised" tone="purple" />
      </div>

      <Card>
        <CardHead title="Transaction history" hint="Gross, commission and payout for every booking" action={<SampleTag />} />
        <Table
          head={["Ref", "Date", "Gross", "Commission", "Payout", "Status"]}
          rows={WORKER_EARNINGS.map((e) => [
            <span key="r" className="font-semibold text-navy">{e.ref}</span>,
            e.date,
            e.gross,
            <span key="c" className="text-quiet">{e.commission}</span>,
            <span key="n" className="font-display font-extrabold text-navy">{e.net}</span>,
            <StatusPill key="s" status={e.status} />,
          ])}
        />
      </Card>

      <NoteBanner tone="warn">
        Illustrative breakdown: family payment £100.00 → platform commission
        £10.00 (configurable rate, not confirmed) → worker payout £90.00. Actual
        rates and payout rules are set by the business, and payment processing is
        proposed to be provided by a service such as Stripe, subject to approval.
      </NoteBanner>
    </div>
  );
}

function Training({ notify }: { notify: (m: string) => void }) {
  const [filter, setFilter] = useState("All modules");
  const mods = TRAINING_MODULES.filter((m) => filter === "All modules" || m.status === filter);
  return (
    <div className="space-y-5">
      <Toolbar>
        <SelectFilter
          label="Status"
          options={["All modules", "Completed", "In progress", "Not started"]}
          value={filter}
          onChange={setFilter}
        />
        <span className="ml-auto flex items-center gap-3 text-[13px] text-quiet">
          Overall progress
          <span className="w-32">
            <ProgressBar value={60} tone="purple" />
          </span>
          <strong className="text-navy">60%</strong>
        </span>
      </Toolbar>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {mods.map((m) => (
          <Card key={m.title} className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lav text-iris">
                <GraduationCap size={20} />
              </span>
              <StatusPill status={m.status} />
            </div>
            <h3 className="mt-4 font-display text-[16px] font-extrabold leading-snug text-navy">{m.title}</h3>
            <p className="mt-1 text-[13px] text-quiet">Length · {m.length}</p>
            <div className="mt-4">
              <ProgressBar value={m.progress} tone="purple" />
            </div>
            <div className="mt-4 flex flex-1 items-end gap-2.5">
              <Button
                variant="small"
                onClick={() => notify(m.progress === 100 ? "Certificate opened." : "Module opened.")}
              >
                {m.progress === 100 ? "View certificate" : m.progress > 0 ? "Continue" : "Start module"}
              </Button>
              {m.progress === 100 && (
                <Button variant="secondary" className="px-3 py-2 text-[13px]" onClick={() => notify("Download started.")}>
                  <Download size={14} />
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <NoteBanner>
        Training titles are sample content. No particular programme or
        accreditation is claimed as officially approved.
      </NoteBanner>
    </div>
  );
}

function Contracts({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="space-y-5">
      <Card>
        <CardHead title="Agreements" hint="Issued by Lean On Us — wording subject to client approval" />
        <div className="divide-y divide-line">
          {WORKER_CONTRACTS.map((c) => (
            <div key={c.title} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lav text-iris">
                <FileText size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[15px] font-extrabold text-navy">{c.title}</p>
                <p className="text-[13px] text-quiet">
                  {c.type} · issued {c.issued}
                </p>
              </div>
              <StatusPill status={c.status} />
              <div className="flex gap-2">
                <Button variant="small" onClick={() => notify("Document opened.")}>
                  Review
                </Button>
                {c.status === "Awaiting Signature" && (
                  <Button variant="secondary" className="px-4 py-2 text-[13px]" onClick={() => notify("Signature captured.")}>
                    Sign
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Document history</h3>
        <ul className="mt-4 space-y-3 text-[14px]">
          {[
            ["10 Mar 2026", "Sample Booking Terms issued", "Draft"],
            ["02 Mar 2026", "Data Processing Agreement sent", "Awaiting Signature"],
            ["02 Mar 2026", "Worker Platform Agreement accepted", "Accepted"],
          ].map(([d, t, s]) => (
            <li key={t} className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3">
              <span>
                <span className="block font-semibold text-ink">{t}</span>
                <span className="block text-[12.5px] text-quiet">{d}</span>
              </span>
              <StatusPill status={s} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Verification({ notify }: { notify: (m: string) => void }) {
  const docs = [
    ["Photo ID (passport)", "Under Review", "Submitted 05 Mar 2026"],
    ["Proof of address", "Approved", "Approved 07 Mar 2026"],
    ["Qualification certificate", "Further Information Required", "Legibility issue — please re-upload"],
    ["Training certificate", "Not Submitted", ""],
  ];
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Verification status" value="Under Review" hint="2 of 4 documents approved" tone="purple" />
        <StatCard label="Documents submitted" value="3" hint="1 outstanding" />
        <StatCard label="Last updated" value="07 Mar" hint="By the review team" tone="aqua" />
      </div>

      <Card>
        <CardHead title="Submitted documents" hint="Only authorised reviewers can access these files" />
        <div className="divide-y divide-line">
          {docs.map(([name, status, note]) => (
            <div key={name} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-haze text-brand">
                <FileText size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[15px] font-extrabold text-navy">{name}</p>
                <p className="text-[13px] text-quiet">{note || "—"}</p>
              </div>
              <StatusPill status={status} />
              <Button variant="small" onClick={() => notify("Upload dialog would open here.")}>
                {status === "Not Submitted" || status === "Further Information Required" ? "Upload" : "View"}
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <NoteBanner tone="warn">
        Your profile is not presented to families as verified until every
        required check has actually been completed by the Lean On Us team.
      </NoteBanner>
    </div>
  );
}

function SettingsSection({ notify }: { notify: (m: string) => void }) {
  const [prefs, setPrefs] = useState({ enquiries: true, bookings: true, training: true, news: false });
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Notifications</h3>
        <ul className="mt-4 space-y-3">
          {(
            [
              ["enquiries", "New enquiries and potential matches"],
              ["bookings", "Booking confirmations and changes"],
              ["training", "Training reminders and new modules"],
              ["news", "Occasional news from Lean On Us"],
            ] as [keyof typeof prefs, string][]
          ).map(([k, label]) => (
            <li key={k} className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3">
              <span className="text-[14.5px] text-ink">{label}</span>
              <button
                role="switch"
                aria-checked={prefs[k]}
                aria-label={label}
                onClick={() => setPrefs((p) => ({ ...p, [k]: !p[k] }))}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${prefs[k] ? "bg-iris" : "bg-[#d5e1ee]"}`}
              >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${prefs[k] ? "left-[22px]" : "left-0.5"}`} />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Button onClick={() => notify("Preferences saved.")}>Save preferences</Button>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Account</h3>
        <div className="mt-4 grid gap-4">
          {[
            ["Email", "alex.merrow@example.co.uk"],
            ["Phone", "07700 900841"],
            ["Postcode", "BN11 2QR"],
          ].map(([k, v]) => (
            <label key={k} className="block">
              <span className="label block text-[9.5px] text-quiet">{k}</span>
              <input
                defaultValue={v}
                className="mt-1.5 w-full rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink outline-none transition focus:border-iris"
              />
            </label>
          ))}
        </div>
        <div className="mt-5 flex gap-3">
          <Button onClick={() => notify("Account details saved.")}>Save</Button>
          <Button variant="secondary" onClick={() => notify("A password reset link would be emailed to you.")}>
            Change password
          </Button>
        </div>
      </Card>
    </div>
  );
}
