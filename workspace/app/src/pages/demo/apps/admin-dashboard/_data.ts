// Admin Dashboard — 더미 데이터 (백엔드 없음). 결정론적 seed 로 생성해
// 새로고침해도 통계가 흔들리지 않는다. 모든 view 가 이 모듈을 single source 로 읽음.

export type Plan = "Free" | "Pro" | "Scale" | "Enterprise";
export type CustomerStatus = "active" | "trial" | "past_due" | "churned";

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: Plan;
  status: CustomerStatus;
  mrr: number;
  seats: number;
  country: string;
  joined: string; // ISO date
  lastSeen: string; // ISO date
};

export type OrderStatus = "paid" | "pending" | "refunded" | "failed";
export type Order = {
  id: string;
  customer: string;
  amount: number;
  status: OrderStatus;
  method: "card" | "wire" | "paypal";
  date: string;
};

export type Member = {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  status: "active" | "invited";
  lastActive: string;
};

export type Invoice = {
  id: string;
  date: string;
  amount: number;
  status: "paid" | "open";
};

export type Integration = {
  id: string;
  name: string;
  category: string;
  desc: string;
  connected: boolean;
};

// ── 결정론적 PRNG (mulberry32) ──────────────────────────────────────────────
const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const FIRST = [
  "박세영", "조한규", "Jules Marin", "Maya Kim", "이도현", "Sofia Reyes",
  "정유진", "Liam Carter", "한지우", "Noah Bennett", "윤서아", "Olivia Park",
  "강민준", "Emma Walsh", "서지호", "Lucas Tan", "오하늘", "Mia Fontaine",
  "임채원", "Ethan Cole",
];
const COMPANY = [
  "Verse", "Northwind", "Atlas Co", "Pretendard Inc", "Bricolage", "Studio Baeks",
  "Cobalt", "Meridian", "Lighthouse", "Ferndale", "Quill", "Orchard",
  "Tidewater", "Hangang Labs", "Seorae", "Maru", "Ondol", "Cream",
];
const COUNTRY = ["KR", "US", "JP", "DE", "FR", "GB", "SG", "CA", "AU", "NL"];
const PLANS: Plan[] = ["Free", "Pro", "Scale", "Enterprise"];
const STATUSES: CustomerStatus[] = ["active", "active", "active", "trial", "past_due", "churned"];
const PLAN_MRR: Record<Plan, number> = { Free: 0, Pro: 29, Scale: 99, Enterprise: 480 };

const isoFrom = (daysAgo: number): string => {
  const d = new Date(2026, 4, 18);
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
};

export const CUSTOMERS: Customer[] = Array.from({ length: 214 }, (_, i) => {
  const r = rng(i + 1);
  const name = FIRST[Math.floor(r() * FIRST.length)]!;
  const company = COMPANY[Math.floor(r() * COMPANY.length)]!;
  const plan = PLANS[Math.floor(r() * PLANS.length)]!;
  const status = STATUSES[Math.floor(r() * STATUSES.length)]!;
  const seats = plan === "Free" ? 1 : 1 + Math.floor(r() * 40);
  const handle = `user${i + 1}`;
  return {
    id: `cus_${(1000 + i).toString(36)}`,
    name,
    email: `${handle}@${company.toLowerCase().replace(/[^a-z]/g, "")}.com`,
    company,
    plan,
    status,
    mrr: status === "churned" ? 0 : PLAN_MRR[plan] * seats,
    seats,
    country: COUNTRY[Math.floor(r() * COUNTRY.length)]!,
    joined: isoFrom(Math.floor(r() * 720) + 5),
    lastSeen: isoFrom(Math.floor(r() * 30)),
  };
});

const ORDER_STATUSES: OrderStatus[] = ["paid", "paid", "paid", "pending", "refunded", "failed"];
const METHODS: Order["method"][] = ["card", "card", "wire", "paypal"];

export const ORDERS: Order[] = Array.from({ length: 96 }, (_, i) => {
  const r = rng(i + 5000);
  const cus = CUSTOMERS[Math.floor(r() * CUSTOMERS.length)]!;
  return {
    id: `ord_${(7000 + i).toString(36)}`,
    customer: cus.company,
    amount: [29, 99, 480, 145, 290, 960][Math.floor(r() * 6)]!,
    status: ORDER_STATUSES[Math.floor(r() * ORDER_STATUSES.length)]!,
    method: METHODS[Math.floor(r() * METHODS.length)]!,
    date: isoFrom(Math.floor(r() * 90)),
  };
});

export const MEMBERS: Member[] = [
  { id: "m1", name: "박세영", email: "psy@studio.dev", role: "Owner", status: "active", lastActive: "방금" },
  { id: "m2", name: "Jules Marin", email: "jules@studio.dev", role: "Admin", status: "active", lastActive: "12분 전" },
  { id: "m3", name: "조한규", email: "joh@studio.dev", role: "Editor", status: "active", lastActive: "1시간 전" },
  { id: "m4", name: "Maya Kim", email: "maya@studio.dev", role: "Editor", status: "active", lastActive: "어제" },
  { id: "m5", name: "Liam Carter", email: "liam@studio.dev", role: "Viewer", status: "invited", lastActive: "—" },
];

export const INVOICES: Invoice[] = Array.from({ length: 12 }, (_, i) => ({
  id: `inv_${2026}${(12 - i).toString().padStart(2, "0")}`,
  date: isoFrom(i * 30),
  amount: 1290 + (i % 3) * 120,
  status: i === 0 ? "open" : "paid",
}));

export const INTEGRATIONS: Integration[] = [
  { id: "slack", name: "Slack", category: "Messaging", desc: "이벤트를 채널로 푸시", connected: true },
  { id: "github", name: "GitHub", category: "Dev", desc: "PR · 이슈 동기화", connected: true },
  { id: "stripe", name: "Stripe", category: "Billing", desc: "결제 · 인보이스", connected: true },
  { id: "linear", name: "Linear", category: "Dev", desc: "이슈 양방향 sync", connected: false },
  { id: "notion", name: "Notion", category: "Docs", desc: "문서 임베드", connected: false },
  { id: "segment", name: "Segment", category: "Analytics", desc: "이벤트 스트림", connected: true },
  { id: "zapier", name: "Zapier", category: "Automation", desc: "5,000+ 앱 연결", connected: false },
  { id: "figma", name: "Figma", category: "Design", desc: "디자인 파일 미리보기", connected: false },
];

// ── 파생 집계 ───────────────────────────────────────────────────────────────
export const totals = () => {
  const active = CUSTOMERS.filter((c) => c.status === "active");
  const mrr = CUSTOMERS.reduce((s, c) => s + c.mrr, 0);
  const trials = CUSTOMERS.filter((c) => c.status === "trial").length;
  const churn = CUSTOMERS.filter((c) => c.status === "churned").length;
  return {
    customers: CUSTOMERS.length,
    active: active.length,
    mrr,
    arr: mrr * 12,
    trials,
    churnRate: Math.round((churn / CUSTOMERS.length) * 1000) / 10,
  };
};

// 12주 트렌드 (결정론적). 차트 자리.
export const weeklyTrend = (seed: number, base: number, amp: number): number[] =>
  Array.from({ length: 12 }, (_, i) => {
    const r = rng(seed + i);
    return Math.round(base + Math.sin(i / 2) * amp + r() * amp);
  });
