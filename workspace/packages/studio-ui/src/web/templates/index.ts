// 템플릿 레이어 — *Frame 아키타입 패밀리 (App · Page · Focus) + Section 컨텐츠 단위.
//
// *Frame 3 아키타입은 *nav chrome 의 종류* 로 가른다 :
//   AppFrame   — 지속 nav chrome (sidebar/brandmenu · dock/drawer). 앱.
//   PageFrame  — marketing topbar. 문서 스크롤. <Section> 시퀀스의 부모.
//   FocusFrame — nav 없는 단일 작업 한 칸 (auth · 404 · paywall).
//
// Section 은 PageFrame 의 *컨텐츠 단위* — 한 호흡 자리 (full-bleed bg + container).

export { Section, type SectionProps } from "./Section";

export { type FrameNavItem } from "./frame";
export {
  AppFrame,
  type AppFrameProps,
  type AppFrameNavItem,
  type AppFrameAccount,
  type NavKind,
  type ChromeFlag,
  type FrameNavGroup,
} from "./AppFrame";
export {
  PageFrame,
  type PageFrameProps,
} from "./PageFrame";
export {
  FocusFrame,
  type FocusFrameProps,
  type FocusFrameWidth,
} from "./FocusFrame";
