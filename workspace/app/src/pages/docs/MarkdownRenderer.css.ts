import { globalStyle, style } from "@vanilla-extract/css";

import { tokens } from "@studio-baeks/studio-ui";

// docsProse — 본문 컨테이너. paragraph/list 자리의 *읽기용* font-size 와 줄간격.
// UI body (13px) 과 분리 — long-form 가독성 anchor 15px / 1.7.
// Heading · Code · CodeBlock · Table 은 자기 시각 유지 (자기 className 이 더 specific).
export const docsProse = style({
  fontSize: "0.9375rem", // 15px
  lineHeight: 1.7,
  color: tokens.color.semantic.fg,
});

// paragraph 사이 간격 — 16px (gap.md). Stack gap 과 별도로 paragraph 내부 흐름.
globalStyle(`${docsProse} p`, {
  margin: 0,
});

// editorial measure — 본문 텍스트 블록은 읽기 줄길이(≈70ch)로 가둔다. 표·코드블록은
// full-bleed (도판 자리). 텍스트 컬럼 + 넓은 figure 의 잡지식 대비가 editorial 결.
globalStyle(
  `${docsProse} p, ${docsProse} ul, ${docsProse} ol, ${docsProse} blockquote, ${docsProse} h1, ${docsProse} h3, ${docsProse} h4, ${docsProse} h5, ${docsProse} h6`,
  {
    maxWidth: tokens.shapes.measure.xl,
  },
);

// heading 위쪽 — 섹션 break의 시각 위계.
// Stack의 gap.md (16px) 위에 margin-top이 더해진다.
// h2: 16 + 32 = 48px (큰 섹션), h3: 16 + 24 = 40px, h4+: 16 + 16 = 32px.
// :first-child 에서는 margin-top 0 — 페이지 시작 자리에서는 위 갭이 불필요.
// h2 는 editorial 섹션 rule — 아래 hairline 으로 장(章) 경계를 긋는다 (텍스트 컬럼 폭).
globalStyle(`${docsProse} h2`, {
  marginTop: tokens.shapes.gap.xl,
  maxWidth: tokens.shapes.measure.xl,
  paddingBottom: tokens.shapes.gap.sm,
  borderBottom: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
});
globalStyle(`${docsProse} h3`, {
  marginTop: tokens.shapes.gap.lg,
});
globalStyle(`${docsProse} h4, ${docsProse} h5, ${docsProse} h6`, {
  marginTop: tokens.shapes.gap.md,
});
globalStyle(
  `${docsProse} h2:first-child, ${docsProse} h3:first-child, ${docsProse} h4:first-child, ${docsProse} h5:first-child, ${docsProse} h6:first-child`,
  {
    marginTop: 0,
  },
);

// list — bullet 표시 + indent + item 간 간격
globalStyle(`${docsProse} ul, ${docsProse} ol`, {
  margin: 0,
  paddingLeft: "1.5rem",
});

globalStyle(`${docsProse} li`, {
  marginBottom: "0.375rem",
});

globalStyle(`${docsProse} li:last-child`, {
  marginBottom: 0,
});

// nested list — 들여쓰기 정돈
globalStyle(`${docsProse} li > ul, ${docsProse} li > ol`, {
  marginTop: "0.375rem",
});

// strong / em / del — inherit size, 시각만 차이
globalStyle(`${docsProse} strong`, {
  fontWeight: 700,
});
globalStyle(`${docsProse} em`, {
  fontStyle: "italic",
});
globalStyle(`${docsProse} del`, {
  textDecoration: "line-through",
});

// 문서 표는 *데이터 테이블* 이 아니라 *본문 보조* 자리다. padding(행 높이)은
// 컴포넌트 기본 그대로 두고 (compact 가 과했음), 글자만 prose 스코프에서 caption(13px)
// 으로 줄여 본문(16px) 옆에서 한 호흡 물러나게 한다. 거기에 border + radius 로
// 한 덩어리 surface 처럼 감싼다 (border-collapse separate + overflow hidden 이라
// 헤더 bg·셀 경계가 둥근 모서리에 깨끗이 클립된다).
// (`.docsProse table` (0,1,1) > 컴포넌트 단일 클래스 (0,1,0) — override 안전.)
globalStyle(`${docsProse} table`, {
  fontSize: tokens.text.variant.caption.size,
  lineHeight: tokens.text.variant.caption.lineHeight,
  border: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  borderRadius: tokens.shapes.radius.layout.sm,
  overflow: "hidden",
});

// 셀 안 짧은 단어("core"·"Interaction")가 글자 단위로 끊기던 문제 — 컴포넌트
// tableCell 의 overflow-wrap:anywhere 가 min-content 를 1 글자로 만들어 auto
// table-layout 이 라벨 column 을 붕괴시켰다. prose 표에선 break-word + keep-all 로
// — 라틴 단어·한글 어절은 통째 유지, 진짜 못 들어가는 토큰만 최후에 분해한다.
// 시스템 Table(DataTable fixed-layout 안전망)은 건드리지 않는다.
// (`.docsProse table td` (0,1,2) > tableCell (0,1,0) — override 안전.)
globalStyle(`${docsProse} table td, ${docsProse} table th`, {
  overflowWrap: "break-word",
  wordBreak: "keep-all",
});

// 코드블록(CodeBlock)의 코드 영역 위아래 여백이 long-form 본문 안에서 과하다.
// 컴포넌트 기본은 padding.md.layout(16px) — 데모/데이터 자리 기준. prose 스코프에서만
// 절반(xs.layout=8px)으로. CodeBlock 내부 <pre> 두 개(줄번호·코드)가 같이 줄어
// 정렬 유지. 좌우는 그대로 (`.docsProse pre` (0,1,1) > 컴포넌트 클래스 (0,1,0)).
globalStyle(`${docsProse} pre`, {
  paddingTop: tokens.shapes.padding.xs.layout,
  paddingBottom: tokens.shapes.padding.xs.layout,
});
