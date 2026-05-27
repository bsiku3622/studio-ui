// Studio Press — 문서 저장소. localStorage 영속 (백엔드 없음).
// try/catch 로 quota/SSR 안전. 첫 진입 시 샘플 문서 seed.

export type Doc = {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
};

const KEY = "studio-press:docs:v1";

const SEED: Doc[] = [
  {
    id: "welcome",
    title: "Studio Press 에 오신 걸 환영합니다",
    updatedAt: Date.now(),
    body: `# Studio Press

**마크다운**으로 쓰고, 오른쪽에서 *실시간*으로 봅니다.

## 이 에디터가 하는 것

- 굵게 · 기울임 · 인라인 \`코드\`
- 제목 · 목록 · 인용
- 링크와 구분선

> 모든 변경은 브라우저 localStorage 에 자동 저장됩니다. 새로고침해도 남아 있습니다.

---

### 코드 블록

\`\`\`ts
const greet = (name: string) => \`Hello, \${name}\`;
\`\`\`

[디자인 시스템 문서](https://example.com) 처럼 링크도 됩니다.`,
  },
  {
    id: "draft",
    title: "초안 — 5월 회고",
    updatedAt: Date.now() - 86400000,
    body: `# 5월 회고

## 잘된 것

1. 데모를 실제 앱 수준으로 끌어올림
2. 밀도 높은 SaaS 패턴 확립

## 다음

- [ ] 더 많은 hero variant
- [ ] 접근성 점검`,
  },
];

export const loadDocs = (): Doc[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(SEED));
      return [...SEED];
    }
    const parsed = JSON.parse(raw) as Doc[];
    return Array.isArray(parsed) && parsed.length ? parsed : [...SEED];
  } catch {
    return [...SEED];
  }
};

export const saveDocs = (docs: Doc[]): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify(docs));
  } catch {
    /* quota 초과 등 — 데모이므로 무시 */
  }
};

export const newDoc = (): Doc => ({
  id: `doc_${Date.now().toString(36)}`,
  title: "제목 없음",
  body: "# 제목 없음\n\n",
  updatedAt: Date.now(),
});
