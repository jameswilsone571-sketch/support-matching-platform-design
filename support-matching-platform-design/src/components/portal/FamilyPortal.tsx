"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  User,
  ClipboardList,
  Sparkles,
  MessageCircle,
  CalendarDays,
  Wallet,
  FileText,
  Bell,
  Settings,
  MapPin,
  Clock,
  Heart,
  Send,
  Paperclip,
  Download,
  ArrowRight,
  Check,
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
  FAMILY_SUMMARY,
  FAMILY_BOOKINGS,
  FAMILY_PAYMENTS,
  FAMILY_CONTRACTS,
  MESSAGES,
  SAMPLE_WORKERS,
} from "@/lib/data";
import { SampleTag, StatusPill, ProgressBar, Button } from "@/components/ui";

const NAV: NavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "My Profile", icon: User },
  { id: "requirements", label: "My Support Requirements", icon: ClipboardList },
  { id: "matches", label: "Suggested Matches", icon: Sparkles, badge: 3 },
  { id: "messages", label: "Messages", icon: MessageCircle, badge: 4 },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "payments", label: "Payments", icon: Wallet },
  { id: "contracts", label: "Contracts", icon: FileText },
  { id: "notifications", label: "Notifications", icon: Bell, badge: 4 },
  { id: "settings", label: "Account Settings", icon: Settings },
];

const TITLES: Record<string, [string, string]> = {
  overview: ["Overview", "Your support matching activity at a glance"],
  profile: ["My Profile", "Your contact details and preferences"],
  requirements: ["My Support Requirements", "What you asked us to find"],
  matches: ["Suggested Matches", "Profiles proposed by the Lean On Us team"],
  messages: ["Messages", "Conversations with support workers and our team"],
  bookings: ["Bookings", "Scheduled sessions and their status"],
  payments: ["Payments", "Illustrative transaction history"],
  contracts: ["Contracts", "Agreements and their signing status"],
  notifications: ["Notifications", "Updates about your account"],
  settings: ["Account Settings", "Security, contact preferences and access"],
};

export function FamilyPortal() {
  const [active, setActive] = useState("overview");
  const [toast, setToast] = useState<string | null>(null);
  const [profile, setProfile] = useState(false);

  const notify = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 3200);
  };

  const [title, subtitle] = TITLES[active] ?? TITLES.overview;

  return (
    <PortalShell
      nav={NAV}
      active={active}
      onNav={setActive}
      title={title}
      subtitle={subtitle}
      user={{ name: "Sarah Whitlock", role: "Family account · Worthing", initials: "SW" }}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        {active === "overview" && <Overview onNav={setActive} notify={notify} />}
        {active === "profile" && <Profile notify={notify} />}
        {active === "requirements" && <Requirements notify={notify} />}
        {active === "matches" && <Matches notify={notify} />}
        {active === "messages" && <Messages notify={notify} />}
        {active === "bookings" && <Bookings />}
        {active === "payments" && <Payments />}
        {active === "contracts" && <Contracts notify={notify} />}
        {active === "notifications" && <Notifications />}
        {active === "settings" && <SettingsSection notify={notify} />}
      </div>

      <Toast message={toast} />
      <Modal open={profile} onClose={() => setProfile(false)} title="Alex — sample profile">
        <ProfileDetail />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            onClick={() => {
              setProfile(false);
              notify("Enquiry sent to Alex. You'll see a reply in Messages.");
            }}
          >
            <Send size={16} /> Send Enquiry
          </Button>
          <Button variant="secondary" onClick={() => setProfile(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </PortalShell>
  );
}

/* ───────────────────────── sections ───────────────────────── */

function Overview({ onNav, notify }: { onNav: (id: string) => void; notify: (m: string) => void }) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight text-[#12233a]">
            Welcome back, Sarah.
          </h2>
          <p className="mt-1.5 text-[15px] text-quiet">
            Three suggestions are ready for your review, and Thursday&apos;s
            session is confirmed.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="secondary" onClick={() => onNav("requirements")}>
            Update preferences
          </Button>
          <Button onClick={() => onNav("matches")}>
            Review matches <ArrowRight size={16} />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {FAMILY_SUMMARY.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} hint={s.hint} tone={s.tone as "blue"} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Card>
          <CardHead
            title="Suggested matches"
            hint="Proposed by the Lean On Us team — sample profiles"
            action={
              <button onClick={() => onNav("matches")} className="text-[13.5px] font-bold text-brand hover:underline">
                View all
              </button>
            }
          />
          <div className="divide-y divide-line">
            {SAMPLE_WORKERS.slice(0, 3).map((w) => (
              <div key={w.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <img src={w.photo} alt="" className="h-12 w-12 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15.5px] font-extrabold text-navy">{w.name}</span>
                    <SampleTag />
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-quiet">
                    <MapPin size={12} /> {w.town} · {w.availability}
                  </p>
                </div>
                <Button variant="small" onClick={() => notify(`Profile opened for ${w.name} (sample).`)}>
                  View Profile
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHead title="Upcoming bookings" />
            <div className="divide-y divide-line">
              {FAMILY_BOOKINGS.filter((b) => b.status !== "Completed").map((b) => (
                <div key={b.ref} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div>
                    <p className="font-display text-[14.5px] font-extrabold text-navy">{b.date}</p>
                    <p className="text-[12.5px] text-quiet">
                      {b.time} · with {b.worker}
                    </p>
                  </div>
                  <StatusPill status={b.status} />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[15.5px] font-extrabold text-navy">Matching progress</h3>
              <span className="text-[13px] font-bold text-brand">Step 3 of 4</span>
            </div>
            <div className="mt-3">
              <ProgressBar value={75} />
            </div>
            <ol className="mt-4 space-y-2 text-[13.5px] text-quiet">
              {["Requirements submitted", "Reviewed by our team", "Suggestions prepared", "Connections arranged"].map(
                (s, i) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                        i < 3 ? "bg-brand text-white" : "bg-[#e9f1f9] text-quiet"
                      }`}
                    >
                      {i < 3 ? <Check size={11} strokeWidth={4} /> : i + 1}
                    </span>
                    <span className={i < 3 ? "text-ink" : ""}>{s}</span>
                  </li>
                ),
              )}
            </ol>
          </Card>
        </div>
      </div>

      <NoteBanner>
        All profiles, bookings, payments and statistics shown in this portal are
        demonstration data for design purposes.
      </NoteBanner>
    </>
  );
}

function Profile({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <Card className="p-6">
        <CardHead title="Account details" hint="Used to contact you about enquiries and bookings" />
        <div className="grid gap-5 p-6 pt-5 sm:grid-cols-2">
          {[
            ["Full name", "Sarah Whitlock"],
            ["Email", "sarah.whitlock@example.co.uk"],
            ["Phone", "07700 900312"],
            ["Preferred contact", "Email"],
            ["Town / postcode", "Worthing, BN11"],
            ["Relationship", "Parent"],
          ].map(([k, v]) => (
            <label key={k} className="block">
              <span className="label block text-[9.5px] text-quiet">{k}</span>
              <input
                defaultValue={v as string}
                className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[15px] text-ink outline-none transition focus:border-sky focus:ring-4 focus:ring-[#14c6d0]/15"
              />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 border-t border-line px-6 py-5">
          <Button onClick={() => notify("Profile details saved.")}>Save changes</Button>
          <Button variant="secondary" onClick={() => notify("A password reset link would be emailed to you.")}>
            Change password
          </Button>
        </div>
      </Card>

      <div className="space-y-5">
        <Card className="p-5">
          <h3 className="font-display text-[15.5px] font-extrabold text-navy">About the person</h3>
          <dl className="mt-4 space-y-3 text-[14px]">
            {[
              ["Name", "Jordan Whitlock"],
              ["Age", "25"],
              ["Town", "Worthing"],
              ["Interests", "Football, live music, crafts"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line pb-2.5">
                <dt className="text-quiet">{k}</dt>
                <dd className="text-right font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <NoteBanner>
          Contact details are only shared with a support worker once a connection
          has been agreed.
        </NoteBanner>
      </div>
    </div>
  );
}

function Requirements({ notify }: { notify: (m: string) => void }) {
  const blocks = [
    {
      t: "Support requirements",
      rows: [
        ["Types", "Getting out locally & community access, Accompanied appointments, Hobby & interest support"],
        ["Description", "Someone to get out with twice a week, visit local groups and keep to a familiar routine."],
        ["Preferred days", "Tue, Thu, Sat"],
        ["Preferred times", "Afternoon"],
        ["Frequency", "Twice weekly"],
        ["Travel radius", "Within 5 miles"],
      ],
    },
    {
      t: "Personal preferences",
      rows: [
        ["Interests", "Football, live music, crafts, cooking"],
        ["Worker characteristics", "Patient, chatty, calm, similar interests"],
        ["Communication", "Text first, then a call"],
        ["Compatibility notes", "Someone comfortable with a quiet pace on low-energy days"],
      ],
    },
  ];

  return (
    <div className="space-y-5">
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[18px] font-extrabold text-navy">
              Requirements submitted 12 March 2026
            </h2>
            <p className="mt-1 text-[14px] text-quiet">
              Reference <strong className="text-ink">LOU-F-482913</strong> · reviewed by the matching team
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="secondary" onClick={() => notify("Opening the preferences editor…")}>
              Update preferences
            </Button>
            <Button onClick={() => notify("Change request sent to the matching team.")}>
              Request changes
            </Button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            ["Matching progress", "3 of 4 steps"],
            ["Suggestions ready", "3 profiles"],
            ["Last reviewed", "12 March 2026"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line bg-[#fbfdff] p-4">
              <span className="label block text-[9.5px] text-quiet">{k}</span>
              <span className="mt-1.5 block font-display text-[17px] font-extrabold text-navy">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <ProgressBar value={75} />
        </div>
      </Card>

      {blocks.map((b) => (
        <Card key={b.t}>
          <CardHead
            title={b.t}
            action={
              <button
                onClick={() => notify(`Editing ${b.t.toLowerCase()}…`)}
                className="rounded-full border border-line px-3.5 py-1.5 text-[13px] font-bold text-brand transition hover:border-sky"
              >
                Edit
              </button>
            }
          />
          <dl className="grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2">
            {b.rows.map(([k, v]) => (
              <div key={k}>
                <dt className="label text-[9.5px] text-quiet">{k}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      ))}
    </div>
  );
}

function Matches({ notify }: { notify: (m: string) => void }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All statuses");
  const statuses = ["All statuses", "Awaiting your review", "Enquiry sent", "Not a fit"];

  return (
    <>
      <Toolbar>
        <SelectFilter label="Status" options={statuses} value={filter} onChange={setFilter} />
        <SelectFilter label="Area" options={["All areas", "Worthing", "Littlehampton"]} value="All areas" onChange={() => {}} />
        <span className="ml-auto flex items-center gap-2 text-[13px] text-quiet">
          <SampleTag /> Illustrative profiles
        </span>
      </Toolbar>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {SAMPLE_WORKERS.map((w) => (
          <Card key={w.id} className="overflow-hidden">
            <div className="flex items-start gap-4 p-5">
              <img src={w.photo} alt="" className="h-16 w-16 rounded-2xl object-cover" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-[17px] font-extrabold text-navy">{w.name}</h3>
                  <SampleTag />
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-quiet">
                  <MapPin size={12} /> {w.town}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0b6b73]">
                  <Clock size={12} /> {w.availability}
                </p>
              </div>
            </div>

            <div className="border-t border-line px-5 py-4">
              <p className="text-[14px] leading-relaxed text-ink/85">{w.experience}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {w.skills.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-full bg-haze px-2.5 py-1 text-[11.5px] font-semibold text-brand">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {w.interests.map((s) => (
                  <span key={s} className="flex items-center gap-1 rounded-full bg-lav px-2.5 py-1 text-[11.5px] font-semibold text-orchid">
                    <Heart size={10} /> {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2.5 border-t border-line bg-[#fbfdff] px-5 py-4">
              <Button variant="small" onClick={() => setOpen(true)}>
                View Profile
              </Button>
              <Button
                variant="secondary"
                className="px-4 py-2 text-[13px]"
                onClick={() => notify(`Enquiry sent to ${w.name}. You'll be notified when they reply.`)}
              >
                <Send size={14} /> Send Enquiry
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <NoteBanner>
        These are example profiles used to demonstrate the matching experience.
        They are not registered or verified support workers, and no compatibility
        score is calculated or implied.
      </NoteBanner>

      <Modal open={open} onClose={() => setOpen(false)} title="Sample support worker profile">
        <ProfileDetail />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            onClick={() => {
              setOpen(false);
              notify("Enquiry sent. You'll see their reply in Messages.");
            }}
          >
            <Send size={16} /> Send Enquiry
          </Button>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </>
  );
}

function ProfileDetail() {
  const w = SAMPLE_WORKERS[0];
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <img src={w.photo} alt="" className="h-20 w-20 rounded-2xl object-cover" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[20px] font-extrabold text-navy">{w.name}</h3>
            <SampleTag />
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-quiet">
            <MapPin size={14} /> {w.town}, West Sussex
          </p>
          <p className="mt-1 text-[13.5px] font-semibold text-[#0b6b73]">{w.availability}</p>
        </div>
      </div>

      <p className="text-[15px] leading-relaxed text-ink/85">{w.intro}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-[#fbfdff] p-4">
          <span className="label text-[9.5px] text-quiet">Experience</span>
          <p className="mt-1.5 text-[14.5px] text-ink">{w.experience}</p>
        </div>
        <div className="rounded-xl border border-line bg-[#fbfdff] p-4">
          <span className="label text-[9.5px] text-quiet">Availability</span>
          <p className="mt-1.5 text-[14.5px] text-ink">{w.availability}</p>
        </div>
      </div>

      <div>
        <span className="label text-[9.5px] text-quiet">Skills</span>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {w.skills.map((s) => (
            <span key={s} className="rounded-full bg-haze px-3 py-1.5 text-[12.5px] font-semibold text-brand">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div>
        <span className="label text-[9.5px] text-quiet">Interests</span>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {w.interests.map((s) => (
            <span key={s} className="rounded-full bg-lav px-3 py-1.5 text-[12.5px] font-semibold text-orchid">
              {s}
            </span>
          ))}
        </div>
      </div>

      <NoteBanner>
        Contact details are withheld until both sides agree to connect.
      </NoteBanner>
    </div>
  );
}

function Messages({ notify }: { notify: (m: string) => void }) {
  const [selected, setSelected] = useState(MESSAGES[0].id);
  const [showThread, setShowThread] = useState(false);
  const [draft, setDraft] = useState("");
  const [extra, setExtra] = useState<Record<string, string[]>>({});

  const thread = useMemo(() => {
    const c = MESSAGES.find((m) => m.id === selected)!;
    const mine = (extra[c.id] ?? []).map((t) => ({ from: "me", text: t, time: "Now" }));
    return [...c.thread, ...mine] as { from: string; text: string; time: string }[];
  }, [selected, extra]);

  const current = MESSAGES.find((m) => m.id === selected)!;

  function send() {
    if (!draft.trim()) return;
    setExtra((e) => ({ ...e, [selected]: [...(e[selected] ?? []), draft.trim()] }));
    setDraft("");
    notify("Message sent.");
  }

  return (
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className={`border-r border-line ${showThread ? "hidden md:block" : "block"}`}>
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-[15.5px] font-extrabold text-navy">Conversations</h2>
          </div>
          <ul className="max-h-[560px] overflow-y-auto thin-scroll">
            {MESSAGES.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => {
                    setSelected(c.id);
                    setShowThread(true);
                  }}
                  className={`flex w-full gap-3 border-b border-line/70 px-5 py-4 text-left transition ${
                    c.id === selected ? "bg-haze/70" : "hover:bg-[#f7fbfe]"
                  }`}
                >
                  {c.photo ? (
                    <img src={c.photo} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-iris font-display text-[13px] font-extrabold text-white">
                      LOU
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-[14.5px] font-extrabold text-navy">{c.name}</span>
                      <span className="shrink-0 text-[11.5px] text-quiet">{c.time}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-quiet">{c.last}</span>
                  </span>
                  {c.unread > 0 && (
                    <span className="mt-1 h-5 min-w-5 shrink-0 rounded-full bg-iris px-1.5 text-center text-[11px] font-extrabold leading-5 text-white">
                      {c.unread}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={`flex min-h-[560px] flex-col ${showThread ? "flex" : "hidden md:flex"}`}>
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <button
              onClick={() => setShowThread(false)}
              className="rounded-full border border-line px-3 py-1.5 text-[13px] font-bold text-navy md:hidden"
            >
              ← Back
            </button>
            <div>
              <h3 className="font-display text-[15.5px] font-extrabold text-navy">{current.name}</h3>
              <p className="text-[12.5px] text-quiet">
                {current.sample ? "Sample conversation · demonstration data" : ""}
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-[#fbfdff] p-5 thin-scroll">
            {thread.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed ${
                    m.from === "me"
                      ? "rounded-br-md bg-brand text-white"
                      : "rounded-bl-md border border-line bg-white text-ink"
                  }`}
                >
                  {m.text}
                  <span className={`mt-1.5 block text-[11px] ${m.from === "me" ? "text-[#cfe4f7]" : "text-quiet"}`}>
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-line p-4">
            <div className="flex items-end gap-2.5">
              <button
                onClick={() => notify("Attachment picker would open here.")}
                aria-label="Attach a file"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-quiet transition hover:border-sky hover:text-brand"
              >
                <Paperclip size={17} />
              </button>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                placeholder="Write a message…"
                aria-label="Message"
                className="min-h-[44px] flex-1 resize-none rounded-2xl border border-line px-4 py-3 text-[15px] outline-none transition focus:border-sky focus:ring-4 focus:ring-[#14c6d0]/15"
              />
              <Button onClick={send} className="h-11 w-11 rounded-full px-0 py-0" aria-label="Send">
                <Send size={17} />
              </Button>
            </div>
            <p className="mt-2 text-[11.5px] text-quiet">
              Press Enter to send · Shift + Enter for a new line
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Bookings() {
  const [filter, setFilter] = useState("All statuses");
  const rows = FAMILY_BOOKINGS.filter((b) => filter === "All statuses" || b.status === filter);
  return (
    <>
      <Toolbar>
        <SelectFilter label="Status" options={["All statuses", "Confirmed", "Pending", "Completed"]} value={filter} onChange={setFilter} />
        <SelectFilter label="Period" options={["Next 30 days", "This week", "All"]} value="Next 30 days" onChange={() => {}} />
        <span className="ml-auto text-[13px] text-quiet">{rows.length} booking(s)</span>
      </Toolbar>

      <Card>
        <CardHead title="Booking schedule" hint="Dates, sessions and status" />
        {rows.length ? (
          <Table
            head={["Ref", "Date", "Time", "Worker", "Notes", "Status"]}
            rows={rows.map((b) => [
              <span key="r" className="font-semibold text-navy">{b.ref}</span>,
              b.date,
              b.time,
              b.worker,
              <span key="n" className="text-quiet">{b.notes}</span>,
              <StatusPill key="s" status={b.status} />,
            ])}
          />
        ) : (
          <div className="p-6">
            <NoteBanner>No bookings match this filter yet.</NoteBanner>
          </div>
        )}
      </Card>
    </>
  );
}

function Payments() {
  const total = FAMILY_PAYMENTS.filter((p) => p.status === "Paid").length * 72;
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Paid to date" value={`£${total.toFixed(2)}`} hint="Illustrative total" tone="blue" />
        <StatCard label="Upcoming" value="£60.00" hint="Due 21 March 2026" tone="purple" />
        <StatCard label="Payment method" value="Card" hint="Managed via payment provider (proposed)" tone="aqua" />
      </div>

      <Card>
        <CardHead
          title="Transaction history"
          hint="All amounts are sample data for design demonstration"
          action={<SampleTag />}
        />
        <Table
          head={["Ref", "Date", "Description", "Amount", "Status", "Receipt"]}
          rows={FAMILY_PAYMENTS.map((p) => [
            <span key="r" className="font-semibold text-navy">{p.ref}</span>,
            p.date,
            p.description,
            <span key="a" className="font-display font-extrabold text-navy">{p.amount}</span>,
            <StatusPill key="s" status={p.status} />,
            <button key="d" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
              <Download size={14} /> PDF
            </button>,
          ])}
        />
      </Card>

      <NoteBanner tone="warn">
        Transaction values, commission and payout figures are illustrative. The
        commission rate is configurable by the business and is not finalised —
        payment processing is proposed to run through a provider such as Stripe,
        subject to implementation and client approval.
      </NoteBanner>
    </div>
  );
}

function Contracts({ notify }: { notify: (m: string) => void }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Documents" value="3" hint="Issued to your account" />
        <StatCard label="Awaiting signature" value="1" hint="Action needed" tone="purple" />
        <StatCard label="Accepted" value="2" hint="Stored securely" tone="aqua" />
      </div>

      <Card>
        <CardHead title="Agreements and notices" hint="Legal wording is subject to client approval" />
        <div className="divide-y divide-line">
          {FAMILY_CONTRACTS.map((c) => (
            <div key={c.title} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-haze text-brand">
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
                <Button variant="small" onClick={() => notify("Document opened in the secure viewer.")}>
                  Review
                </Button>
                <Button variant="secondary" className="px-3.5 py-2 text-[13px]" onClick={() => notify("Download started.")}>
                  <Download size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Digital signature</h3>
        <p className="mt-1.5 text-[14px] text-quiet">
          Placeholder for the signing interface — final document wording must be
          supplied or approved by the business.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="flex h-24 w-full max-w-sm items-center justify-center rounded-xl border-2 border-dashed border-[#c3d3e4] bg-[#f9fcfe] font-display text-[15px] italic text-quiet">
            Sign here
          </div>
          <Button onClick={() => notify("Signature captured — document sent for countersignature.")}>
            Sign document
          </Button>
        </div>
      </Card>
    </div>
  );
}

function Notifications() {
  const items = [
    { t: "Three suggestions are ready for your review", d: "12 Mar 2026 · 09:20", tone: "bg-lav text-iris" },
    { t: "Alex replied to your message", d: "12 Mar 2026 · 09:41", tone: "bg-haze text-brand" },
    { t: "Booking LOU-2418 confirmed for Thursday", d: "11 Mar 2026 · 16:05", tone: "bg-mist text-[#0b6b73]" },
    { t: "Payment of £72.00 received — thank you", d: "12 Mar 2026 · 12:00", tone: "bg-mist text-[#0b6b73]" },
    { t: "Your requirements were reviewed by the team", d: "12 Mar 2026 · 08:30", tone: "bg-lav text-iris" },
  ];
  return (
    <Card>
      <CardHead title="Recent activity" action={<button className="text-[13.5px] font-bold text-brand hover:underline">Mark all as read</button>} />
      <ul className="divide-y divide-line">
        {items.map((n) => (
          <li key={n.t} className="flex items-start gap-4 px-5 py-4 transition hover:bg-[#f7fbfe]">
            <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${n.tone}`}>
              <Bell size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-semibold text-ink">{n.t}</p>
              <p className="mt-0.5 text-[12.5px] text-quiet">{n.d}</p>
            </div>
            <span className="h-2 w-2 shrink-0 rounded-full bg-iris" />
          </li>
        ))}
      </ul>
    </Card>
  );
}

function SettingsSection({ notify }: { notify: (m: string) => void }) {
  const [prefs, setPrefs] = useState({ email: true, sms: true, matches: true, marketing: false });
  const toggle = (k: keyof typeof prefs) => setPrefs((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-6">
        <h3 className="font-display text-[16px] font-extrabold text-navy">Notification preferences</h3>
        <ul className="mt-4 space-y-3">
          {(
            [
              ["email", "Email updates about enquiries and bookings"],
              ["sms", "Text message reminders for sessions"],
              ["matches", "Notify me when new suggestions are ready"],
              ["marketing", "Occasional news from Lean On Us"],
            ] as [keyof typeof prefs, string][]
          ).map(([k, label]) => (
            <li key={k} className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3">
              <span className="text-[14.5px] text-ink">{label}</span>
              <button
                role="switch"
                aria-checked={prefs[k]}
                aria-label={label}
                onClick={() => toggle(k)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${prefs[k] ? "bg-brand" : "bg-[#d5e1ee]"}`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${prefs[k] ? "left-[22px]" : "left-0.5"}`}
                />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Button onClick={() => notify("Preferences saved.")}>Save preferences</Button>
        </div>
      </Card>

      <div className="space-y-5">
        <Card className="p-6">
          <h3 className="font-display text-[16px] font-extrabold text-navy">Security</h3>
          <ul className="mt-4 space-y-3 text-[14.5px]">
            <li className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3">
              Password <Button variant="small" onClick={() => notify("Password reset email sent.")}>Change</Button>
            </li>
            <li className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3">
              Two-step verification
              <span className="rounded-full bg-[#f1f4f8] px-3 py-1 text-[12.5px] font-bold text-quiet">Proposed</span>
            </li>
            <li className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3">
              Active sessions <span className="text-quiet">1 device</span>
            </li>
          </ul>
        </Card>

        <Card className="border-[#f6cfcf] p-6">
          <h3 className="font-display text-[16px] font-extrabold text-[#a43232]">Close account</h3>
          <p className="mt-1.5 text-[14px] text-quiet">
            Closing your account removes your details from matching. Required
            records are retained only as long as necessary.
          </p>
          <div className="mt-4">
            <Button
              variant="secondary"
              className="border-[#f0c4c4] text-[#a43232] hover:border-[#a43232]"
              onClick={() => notify("This is a demonstration — no account was changed.")}
            >
              Request account closure
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
