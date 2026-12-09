/**
 * Demonstration data for the Lean On Us prototype.
 * Every profile, figure and transaction below is FICTIONAL sample data
 * used for design demonstration only.
 */

export const SERVICE_AREAS = ["Worthing", "Littlehampton"];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "For Families", href: "/for-families" },
  { label: "For Support Workers", href: "/for-support-workers" },
  { label: "Contact", href: "/contact" },
];

export type SampleWorker = {
  id: string;
  name: string;
  town: string;
  photo: string;
  experience: string;
  skills: string[];
  interests: string[];
  availability: string;
  availabilityTone: "open" | "limited" | "weekends";
  intro: string;
  sample: true;
};

export const SAMPLE_WORKERS: SampleWorker[] = [
  {
    id: "w-alex",
    name: "Alex",
    town: "Worthing",
    photo: "/images/worker-b.jpg",
    experience: "4 years supporting adults in community settings",
    skills: ["Community outings", "Routine & planning", "Cooking together", "Transport"],
    interests: ["Football", "Live music", "Sea swimming"],
    availability: "Weekday afternoons",
    availabilityTone: "open",
    intro:
      "I enjoy helping people get out and do the things they actually enjoy — coastal walks, matches, and trying new cafés.",
    sample: true,
  },
  {
    id: "w-emily",
    name: "Emily",
    town: "Littlehampton",
    photo: "/images/worker-a.jpg",
    experience: "6 years supporting adults aged 18–40",
    skills: ["Arts & crafts", "Accompanying appointments", "Meal planning", "Budgeting support"],
    interests: ["Gardening", "Craft fairs", "Cinema"],
    availability: "Weekends & evenings",
    availabilityTone: "weekends",
    intro:
      "Person-centred to my core. I build support around someone's interests first, and work out the rest together.",
    sample: true,
  },
  {
    id: "w-daniel",
    name: "Daniel",
    town: "Worthing",
    photo: "/images/worker-c.jpg",
    experience: "3 years supporting adults with community access",
    skills: ["Community access", "Hobby support", "Gentle prompting", "Note taking"],
    interests: ["Hiking", "Photography", "Board games"],
    availability: "Limited — Tue & Thu",
    availabilityTone: "limited",
    intro:
      "I like the small stuff: finding the right group, the right route, the right pace for each person.",
    sample: true,
  },
];

export const MATCH_FACTORS = [
  { key: "location", label: "Location", note: "Worthing · 2.4 miles" },
  { key: "availability", label: "Availability", note: "Tue & Thu afternoons" },
  { key: "interests", label: "Personal interests", note: "Live music, football, coast" },
  { key: "preferences", label: "Support preferences", note: "Outings & community access" },
  { key: "experience", label: "Relevant experience", note: "4 years, adults 18–40" },
  { key: "requirements", label: "Individual requirements", note: "Reviewed by coordinator" },
];

export const FAMILY_STEPS = [
  {
    n: "01",
    title: "Tell Us About Your Needs",
    body: "Families share their requirements, preferences and desired support arrangements through a short, guided form.",
  },
  {
    n: "02",
    title: "Explore Suitable Matches",
    body: "Relevant worker profiles are identified using the information provided, then reviewed by our team.",
  },
  {
    n: "03",
    title: "Connect",
    body: "Families and suitable support workers can move forward with enquiries and communication.",
  },
  {
    n: "04",
    title: "Arrange Support",
    body: "Bookings, agreements and payment arrangements can be managed through the platform, subject to the agreed service process.",
  },
];

export const WHY_CARDS = [
  {
    title: "Person-Centred Approach",
    body: "Matching begins with the person — their interests, preferences and day-to-day life, not a rota.",
    icon: "heart",
  },
  {
    title: "Local Connections",
    body: "Focused on West Sussex communities around Worthing and Littlehampton, so support stays close to home.",
    icon: "pin",
  },
  {
    title: "Independent Support Workers",
    body: "Connect with self-employed support workers who choose this work because they care about doing it well.",
    icon: "user",
  },
  {
    title: "Organised Matching Process",
    body: "A structured, human-reviewed process with clear records of every matching decision.",
    icon: "clipboard",
  },
];

/* ─────────────── Family portal (sample data) ─────────────── */

export const FAMILY_SUMMARY = [
  { label: "My Support Requirements", value: "Submitted", hint: "Reviewed 12 March", tone: "blue" },
  { label: "Suggested Matches", value: "3", hint: "Awaiting your review", tone: "purple" },
  { label: "Upcoming Bookings", value: "2", hint: "Next: Thu 19 Mar, 14:00", tone: "aqua" },
  { label: "Unread Messages", value: "4", hint: "From 2 conversations", tone: "blue" },
];

export const FAMILY_BOOKINGS = [
  {
    ref: "LOU-2418",
    worker: "Alex",
    date: "Thu 19 Mar 2026",
    time: "14:00 – 17:00",
    status: "Confirmed",
    notes: "Coastal walk + café, pick-up from home",
  },
  {
    ref: "LOU-2431",
    worker: "Emily",
    date: "Sat 21 Mar 2026",
    time: "10:30 – 13:00",
    status: "Pending",
    notes: "Craft group at community centre",
  },
  {
    ref: "LOU-2390",
    worker: "Alex",
    date: "Thu 12 Mar 2026",
    time: "14:00 – 17:00",
    status: "Completed",
    notes: "Grocery shopping + lunch",
  },
];

export const FAMILY_PAYMENTS = [
  { ref: "PAY-90412", date: "12 Mar 2026", description: "Support session · 3 hrs", amount: "£72.00", status: "Paid" },
  { ref: "PAY-90388", date: "05 Mar 2026", description: "Support session · 3 hrs", amount: "£72.00", status: "Paid" },
  { ref: "PAY-90455", date: "21 Mar 2026", description: "Support session · 2.5 hrs", amount: "£60.00", status: "Pending" },
  { ref: "PAY-90301", date: "26 Feb 2026", description: "Support session · 3 hrs", amount: "£72.00", status: "Failed" },
];

export const FAMILY_CONTRACTS = [
  { title: "Support Agreement — Introduction", type: "Service agreement", issued: "06 Mar 2026", status: "Accepted" },
  { title: "Privacy & Data Sharing Notice", type: "Privacy notice", issued: "06 Mar 2026", status: "Accepted" },
  { title: "Booking Terms (Proposed)", type: "Terms", issued: "10 Mar 2026", status: "Awaiting Signature" },
];

export const MESSAGES = [
  {
    id: "m1",
    name: "Alex",
    photo: "/images/worker-b.jpg",
    last: "Thursday works well for me — shall I meet you at the promenade?",
    time: "09:41",
    unread: 2,
    sample: true,
    thread: [
      { from: "them", text: "Hi Sarah, thanks for the enquiry. I've read through the requirements you shared.", time: "09:12" },
      { from: "me", text: "Lovely, thank you. Thursday afternoons are the priority for us.", time: "09:28" },
      { from: "them", text: "Thursday works well for me — shall I meet you at the promenade?", time: "09:41" },
    ],
  },
  {
    id: "m2",
    name: "Emily",
    photo: "/images/worker-a.jpg",
    last: "I've attached my availability for the next fortnight.",
    time: "Yesterday",
    unread: 1,
    sample: true,
    thread: [
      { from: "them", text: "Hello! Weekend mornings are free for the next fortnight.", time: "16:02" },
      { from: "them", text: "I've attached my availability for the next fortnight.", time: "16:03" },
    ],
  },
  {
    id: "m3",
    name: "Lean On Us Team",
    photo: null,
    last: "Your requirements have been reviewed — three suggestions are ready.",
    time: "Mon",
    unread: 1,
    sample: true,
    thread: [
      {
        from: "them",
        text: "Your requirements have been reviewed — three suggestions are ready in Suggested Matches.",
        time: "11:20",
      },
    ],
  },
];

/* ─────────────── Worker portal (sample data) ─────────────── */

export const WORKER_SUMMARY = [
  { label: "Profile Status", value: "Under Review", hint: "Documents submitted", tone: "purple" },
  { label: "New Enquiries", value: "3", hint: "1 new today", tone: "blue" },
  { label: "Upcoming Bookings", value: "4", hint: "This fortnight", tone: "aqua" },
  { label: "Training Progress", value: "60%", hint: "3 of 5 modules", tone: "blue" },
];

export const WORKER_ENQUIRIES = [
  {
    ref: "ENQ-118",
    area: "Worthing",
    summary: "Adult, mid-20s · community outings and hobby support",
    schedule: "Tuesday & Thursday afternoons",
    status: "New",
  },
  {
    ref: "ENQ-114",
    area: "Littlehampton",
    summary: "Adult, early-20s · accompanied appointments and meal planning",
    schedule: "Weekend mornings",
    status: "Under Review",
  },
  {
    ref: "ENQ-109",
    area: "Worthing",
    summary: "Adult, 30s · creative activities and community groups",
    schedule: "Flexible weekday evenings",
    status: "Replied",
  },
];

export const WORKER_EARNINGS = [
  { ref: "PAY-90412", date: "12 Mar 2026", gross: "£72.00", commission: "£7.20", net: "£64.80", status: "Paid" },
  { ref: "PAY-90388", date: "05 Mar 2026", gross: "£72.00", commission: "£7.20", net: "£64.80", status: "Paid" },
  { ref: "PAY-90455", date: "21 Mar 2026", gross: "£60.00", commission: "£6.00", net: "£54.00", status: "Pending" },
];

export const TRAINING_MODULES = [
  { title: "Introduction to Person-Centred Support", length: "45 min", progress: 100, status: "Completed" },
  { title: "Keeping Records Clear and Accurate", length: "30 min", progress: 100, status: "Completed" },
  { title: "Privacy and Data Protection Essentials", length: "40 min", progress: 100, status: "Completed" },
  { title: "Boundaries and Professional Conduct", length: "35 min", progress: 45, status: "In progress" },
  { title: "Safeguarding Awareness (Proposed)", length: "50 min", progress: 0, status: "Not started" },
];

export const WORKER_CONTRACTS = [
  { title: "Worker Platform Agreement", type: "Agreement", issued: "02 Mar 2026", status: "Accepted" },
  { title: "Data Processing Agreement", type: "Privacy", issued: "02 Mar 2026", status: "Awaiting Signature" },
  { title: "Sample Booking Terms", type: "Terms", issued: "08 Mar 2026", status: "Draft" },
];

export const AVAILABILITY_WEEK = [
  { day: "Mon", slots: [] as string[] },
  { day: "Tue", slots: ["13:00 – 17:00"] },
  { day: "Wed", slots: [] as string[] },
  { day: "Thu", slots: ["13:00 – 18:00"] },
  { day: "Fri", slots: ["09:00 – 12:00"] },
  { day: "Sat", slots: ["10:00 – 14:00"] },
  { day: "Sun", slots: [] as string[] },
];

/* ─────────────── Admin portal (demonstration data) ─────────────── */

export const ADMIN_SUMMARY = [
  { label: "Total Families", value: "48", delta: "+6 this month", tone: "blue" },
  { label: "Registered Workers", value: "112", delta: "+14 this month", tone: "purple" },
  { label: "Pending Applications", value: "9", delta: "3 need review", tone: "aqua" },
  { label: "Active Matches", value: "27", delta: "5 proposed", tone: "blue" },
  { label: "Upcoming Bookings", value: "63", delta: "Next 14 days", tone: "purple" },
  { label: "Monthly Revenue", value: "£8,420", delta: "Illustrative", tone: "aqua" },
];

export const ADMIN_FAMILIES = [
  { name: "Sarah Whitlock", area: "Worthing", requirements: "Community outings, weekday afternoons", status: "Active", matches: 3, updated: "12 Mar 2026" },
  { name: "Michael Doyle", area: "Littlehampton", requirements: "Accompanied appointments, weekend mornings", status: "Reviewing", matches: 1, updated: "11 Mar 2026" },
  { name: "Priya Nandra", area: "Worthing", requirements: "Hobby support, flexible evenings", status: "Active", matches: 4, updated: "09 Mar 2026" },
  { name: "Grace Ellery", area: "Goring-by-Sea", requirements: "Community access, weekday mornings", status: "New", matches: 0, updated: "08 Mar 2026" },
  { name: "Tom Baker", area: "Littlehampton", requirements: "Social activities, weekends", status: "Paused", matches: 2, updated: "02 Mar 2026" },
];

export const ADMIN_WORKERS = [
  { name: "Alex Merrow", area: "Worthing", verification: "Approved", experience: "4 yrs", availability: "Tue & Thu", applied: "02 Mar 2026" },
  { name: "Emily Hart", area: "Littlehampton", verification: "Under Review", experience: "6 yrs", availability: "Weekends", applied: "05 Mar 2026" },
  { name: "Daniel Okafor", area: "Worthing", verification: "Further Information Required", experience: "3 yrs", availability: "Tue & Thu", applied: "06 Mar 2026" },
  { name: "Nadia Rahman", area: "Worthing", verification: "Not Submitted", experience: "2 yrs", availability: "Flexible", applied: "10 Mar 2026" },
  { name: "Chris Bell", area: "Littlehampton", verification: "Under Review", experience: "5 yrs", availability: "Weekday evenings", applied: "11 Mar 2026" },
];

export const ADMIN_BOOKINGS = [
  { ref: "LOU-2418", family: "S. Whitlock", worker: "Alex M.", date: "19 Mar 2026", time: "14:00", status: "Confirmed" },
  { ref: "LOU-2431", family: "S. Whitlock", worker: "Emily H.", date: "21 Mar 2026", time: "10:30", status: "Pending" },
  { ref: "LOU-2402", family: "P. Nandra", worker: "Daniel O.", date: "20 Mar 2026", time: "18:00", status: "Confirmed" },
  { ref: "LOU-2377", family: "M. Doyle", worker: "Chris B.", date: "22 Mar 2026", time: "09:00", status: "Cancelled" },
];

export const ADMIN_PAYMENTS = [
  { ref: "PAY-90455", family: "S. Whitlock", gross: "£60.00", commission: "£6.00", payout: "£54.00", status: "Pending" },
  { ref: "PAY-90412", family: "S. Whitlock", gross: "£72.00", commission: "£7.20", payout: "£64.80", status: "Settled" },
  { ref: "PAY-90401", family: "P. Nandra", gross: "£96.00", commission: "£9.60", payout: "£86.40", status: "Settled" },
  { ref: "PAY-90301", family: "M. Doyle", gross: "£72.00", commission: "£7.20", payout: "£64.80", status: "Refund requested" },
];

export const MATCH_QUEUE = [
  {
    id: "M-042",
    family: "Sarah W. · Worthing",
    requirement: "Adult, mid-20s · community outings, weekday afternoons",
    candidates: ["Alex", "Emily", "Daniel"],
    status: "Awaiting review",
  },
  {
    id: "M-041",
    family: "Priya N. · Worthing",
    requirement: "Adult, early-30s · hobby support, flexible evenings",
    candidates: ["Daniel", "Alex"],
    status: "Recommended sent",
  },
  {
    id: "M-039",
    family: "Michael D. · Littlehampton",
    requirement: "Adult, 20s · accompanied appointments, weekends",
    candidates: ["Emily"],
    status: "Decision recorded",
  },
];

export const REPORT_SERIES = {
  registrations: [
    { m: "Oct", families: 8, workers: 12 },
    { m: "Nov", families: 11, workers: 18 },
    { m: "Dec", families: 9, workers: 14 },
    { m: "Jan", families: 16, workers: 24 },
    { m: "Feb", families: 21, workers: 31 },
    { m: "Mar", families: 26, workers: 38 },
  ],
  matching: [
    { m: "Oct", reviews: 12, sent: 7, agreed: 4 },
    { m: "Nov", reviews: 18, sent: 11, agreed: 8 },
    { m: "Dec", reviews: 15, sent: 9, agreed: 6 },
    { m: "Jan", reviews: 26, sent: 17, agreed: 12 },
    { m: "Feb", reviews: 34, sent: 23, agreed: 16 },
    { m: "Mar", reviews: 41, sent: 28, agreed: 19 },
  ],
};

export const COMMISSION_CONFIG = {
  rate: 10,
  note: "Commission rate is configurable per organisation — not finalised. Placeholder value for design demonstration only.",
};
