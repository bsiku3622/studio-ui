// Class Explorer — 결정론적 더미 데이터셋 (180개 분반). 백엔드 없이
// 클라이언트에서 필터→집계 재계산하는 데이터 뷰어의 source.

export type Modality = "대면" | "온라인" | "혼합";
export type Section = {
  id: string;
  code: string;
  name: string;
  dept: string;
  level: 100 | 200 | 300 | 400;
  credits: 1 | 2 | 3;
  instructor: string;
  enrolled: number;
  capacity: number;
  rating: number; // 0–5 (소수 1)
  modality: Modality;
  term: "2026 봄" | "2026 여름";
};

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const DEPTS = [
  { key: "CS", name: "컴퓨터과학", titles: ["자료구조", "알고리즘", "운영체제", "데이터베이스", "컴파일러", "분산시스템", "머신러닝", "컴퓨터구조"] },
  { key: "MATH", name: "수학", titles: ["미적분학", "선형대수", "확률론", "해석학", "위상수학", "수치해석"] },
  { key: "PHYS", name: "물리학", titles: ["일반물리", "전자기학", "양자역학", "통계물리", "고전역학"] },
  { key: "ECON", name: "경제학", titles: ["미시경제", "거시경제", "계량경제", "게임이론", "행동경제학"] },
  { key: "DSGN", name: "디자인", titles: ["타이포그래피", "색채론", "인터랙션", "정보설계", "모션그래픽"] },
  { key: "HUM", name: "인문", titles: ["철학개론", "한국사", "글쓰기", "윤리학", "미학"] },
];
const INSTRUCTORS = [
  "박세영", "조한규", "J. Marin", "Maya Kim", "이도현", "S. Reyes",
  "정유진", "L. Carter", "한지우", "N. Bennett", "윤서아", "O. Park",
];
const MODALITIES: Modality[] = ["대면", "대면", "온라인", "혼합"];

export const SECTIONS: Section[] = Array.from({ length: 180 }, (_, i) => {
  const r = rng(i + 1);
  const dept = DEPTS[Math.floor(r() * DEPTS.length)]!;
  const title = dept.titles[Math.floor(r() * dept.titles.length)]!;
  const level = (([100, 200, 300, 400] as const)[Math.floor(r() * 4)])!;
  const capacity = [24, 30, 40, 60, 90][Math.floor(r() * 5)]!;
  const enrolled = Math.min(capacity, Math.floor(capacity * (0.4 + r() * 0.7)));
  return {
    id: `sec_${i + 1}`,
    code: `${dept.key}${level + Math.floor(r() * 90) + 1}`,
    name: title,
    dept: dept.name,
    level,
    credits: (([1, 2, 3, 3, 3] as const)[Math.floor(r() * 5)])!,
    instructor: INSTRUCTORS[Math.floor(r() * INSTRUCTORS.length)]!,
    enrolled,
    capacity,
    rating: Math.round((3.2 + r() * 1.8) * 10) / 10,
    modality: MODALITIES[Math.floor(r() * MODALITIES.length)]!,
    term: r() > 0.8 ? "2026 여름" : "2026 봄",
  };
});

export const DEPT_NAMES = DEPTS.map((d) => d.name);

export type Aggregates = {
  count: number;
  enrolled: number;
  seats: number;
  fillRate: number; // %
  avgRating: number;
  byDept: Array<{ label: string; value: number }>;
  ratingHist: Array<{ label: string; value: number }>;
};

export const aggregate = (rows: ReadonlyArray<Section>): Aggregates => {
  const enrolled = rows.reduce((s, r) => s + r.enrolled, 0);
  const seats = rows.reduce((s, r) => s + r.capacity, 0);
  const byDeptMap = new Map<string, number>();
  rows.forEach((r) => byDeptMap.set(r.dept, (byDeptMap.get(r.dept) ?? 0) + r.enrolled));
  const buckets = [0, 0, 0, 0, 0]; // <3.5, 3.5–4, 4–4.5, 4.5–4.8, 4.8+
  rows.forEach((r) => {
    const idx = r.rating < 3.5 ? 0 : r.rating < 4 ? 1 : r.rating < 4.5 ? 2 : r.rating < 4.8 ? 3 : 4;
    buckets[idx]!++;
  });
  return {
    count: rows.length,
    enrolled,
    seats,
    fillRate: seats ? Math.round((enrolled / seats) * 1000) / 10 : 0,
    avgRating: rows.length
      ? Math.round((rows.reduce((s, r) => s + r.rating, 0) / rows.length) * 100) / 100
      : 0,
    byDept: DEPT_NAMES.map((d) => ({ label: d, value: byDeptMap.get(d) ?? 0 })),
    ratingHist: [
      { label: "< 3.5", value: buckets[0]! },
      { label: "3.5–4", value: buckets[1]! },
      { label: "4–4.5", value: buckets[2]! },
      { label: "4.5–4.8", value: buckets[3]! },
      { label: "4.8 +", value: buckets[4]! },
    ],
  };
};
