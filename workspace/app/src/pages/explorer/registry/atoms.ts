// Atoms registry entries (29).

import { createElement as h, type ComponentType } from "react";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Checkbox,
  Chip,
  Code,
  Divider,
  Dot,
  Field,
  HelperText,
  Icon,
  IconBox,
  IconButton,
  Inline,
  Kbd,
  Label,
  Link,
  NavItem,
  ProgressBar,
  ProgressRing,
  Radio,
  Rating,
  Skeleton,
  Slider,
  Spacer,
  Spinner,
  StatusIcon,
  Switch,
  Tag,
  Text,
  Textarea,
} from "@studio-baeks/studio-ui";

import {
  COLOR_AXIS,
  VARIANT_AXIS,
  colorComponent,
  colorControl,
  variantControl,
} from "./presets";
import type { AxisSpec, ComponentEntry } from "./types";

// render fn 안에서 느슨한 props 를 컴포넌트에 전달하기 위한 캐스트.
const C = (c: unknown) => c as ComponentType<Record<string, unknown>>;

// 데모용 SVG path (Icon 자식). 검색 아이콘.
const SEARCH_ICON = h(
  "g",
  null,
  h("circle", { cx: 11, cy: 11, r: 7 }),
  h("line", { x1: 20, y1: 20, x2: "16.65", y2: "16.65" }),
);

const STATUS_AXIS_4: AxisSpec = {
  prop: "status",
  values: (["error", "warning", "success", "info"] as const).map((s) => ({
    value: s,
    label: s,
  })),
};

export const atomEntries: ComponentEntry[] = [
  // ── color × variant 팩토리 ──
  colorComponent({
    id: "button",
    name: "Button",
    layer: "Atoms",
    component: Button,
    children: "Button",
    blurb: "단일 액션. color × variant × status, loading · disabled.",
  }),
  colorComponent({
    id: "badge",
    name: "Badge",
    layer: "Atoms",
    component: Badge,
    children: "Badge",
    blurb: "정적 마커 라벨. dot 옵션.",
  }),
  colorComponent({
    id: "tag",
    name: "Tag",
    layer: "Atoms",
    component: Tag,
    children: "Tag",
    blurb: "정적 라벨 태그.",
  }),
  colorComponent({
    id: "chip",
    name: "Chip",
    layer: "Atoms",
    component: Chip,
    children: "Chip",
    blurb: "선택 가능한 chip. active 상태.",
  }),

  // ── 손수 작성 ──
  {
    kind: "component",
    id: "icon-button",
    name: "IconButton",
    layer: "Atoms",
    component: IconButton,
    blurb: "아이콘 전용 정사각 버튼.",
    baseProps: { "aria-label": "Search", children: SEARCH_ICON },
    axes: [
      {
        prop: "variant",
        values: (["solid", "tonal", "plain", "outline", "ghost"] as const).map((v) => ({
          value: v,
          label: v,
        })),
      },
      {
        prop: "size",
        values: (["sm", "md", "lg"] as const).map((s) => ({
          value: s,
          label: s,
        })),
      },
    ],
    controls: [
      {
        prop: "variant",
        type: "enum",
        options: (["solid", "tonal", "plain", "outline", "ghost"] as const).map((v) => ({
          value: v,
          label: v,
        })),
        default: "ghost",
      },
      { prop: "disabled", type: "boolean", default: false },
    ],
  },
  {
    kind: "component",
    id: "avatar",
    name: "Avatar",
    layer: "Atoms",
    component: Avatar,
    blurb: "유저 식별. size 3 단.",
    baseProps: { children: "SB" },
    axes: [
      {
        prop: "size",
        values: (["sm", "md", "lg"] as const).map((s) => ({
          value: s,
          label: s,
        })),
      },
    ],
  },
  {
    kind: "component",
    id: "icon",
    name: "Icon",
    layer: "Atoms",
    component: Icon,
    blurb: "SVG 래퍼. size 별 stroke.",
    baseProps: { children: SEARCH_ICON },
    axes: [
      {
        prop: "size",
        values: (["sm", "md", "lg"] as const).map((s) => ({
          value: s,
          label: s,
        })),
      },
    ],
  },
  {
    kind: "component",
    id: "spinner",
    name: "Spinner",
    layer: "Atoms",
    component: Spinner,
    blurb: "로딩 인디케이터.",
    axes: [
      {
        prop: "size",
        values: (["sm", "md", "lg"] as const).map((s) => ({
          value: s,
          label: s,
        })),
      },
    ],
  },
  {
    kind: "component",
    id: "progress-bar",
    name: "ProgressBar",
    layer: "Atoms",
    component: ProgressBar,
    blurb: "선형 진행 표시.",
    baseProps: { value: 68 },
    render: (p) =>
      h(
        Box,
        { style: { width: "16rem" } },
        h(C(ProgressBar), p),
      ),
    controls: [{ prop: "value", type: "text", default: "68" }],
  },
  {
    kind: "component",
    id: "progress-ring",
    name: "ProgressRing",
    layer: "Atoms",
    component: ProgressRing,
    blurb: "원형 진행 표시.",
    baseProps: { value: 68 },
    axes: [
      {
        prop: "size",
        values: (["sm", "md", "lg"] as const).map((s) => ({
          value: s,
          label: s,
        })),
      },
    ],
  },
  {
    kind: "component",
    id: "switch",
    name: "Switch",
    layer: "Atoms",
    component: Switch,
    blurb: "토글 스위치.",
    baseProps: { children: "Enable", defaultChecked: true },
    controls: [{ prop: "disabled", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "checkbox",
    name: "Checkbox",
    layer: "Atoms",
    component: Checkbox,
    blurb: "체크박스 폼 컨트롤.",
    baseProps: { children: "Accept", defaultChecked: true },
    controls: [{ prop: "disabled", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "radio",
    name: "Radio",
    layer: "Atoms",
    component: Radio,
    blurb: "라디오 폼 컨트롤.",
    baseProps: { value: "a", children: "Option A", defaultChecked: true },
    controls: [{ prop: "disabled", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "slider",
    name: "Slider",
    layer: "Atoms",
    component: Slider,
    blurb: "범위 입력.",
    baseProps: { defaultValue: 50 },
    render: (p) =>
      h(
        Box,
        { style: { width: "16rem" } },
        h(C(Slider), p),
      ),
  },
  {
    kind: "component",
    id: "field",
    name: "Field",
    layer: "Atoms",
    component: Field,
    blurb: "raw 입력 필드 (TextField 의 속).",
    baseProps: { placeholder: "Type here…" },
    render: (p) =>
      h(
        Box,
        { style: { width: "18rem" } },
        h(C(Field), p),
      ),
    controls: [{ prop: "disabled", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "link",
    name: "Link",
    layer: "Atoms",
    component: Link,
    blurb: "하이퍼링크. underline hover/always.",
    baseProps: { href: "#", children: "Read the docs" },
    controls: [
      {
        prop: "underline",
        type: "enum",
        options: [
          { value: "hover", label: "hover" },
          { value: "always", label: "always" },
        ],
        default: "hover",
      },
    ],
  },
  {
    kind: "component",
    id: "code",
    name: "Code",
    layer: "Atoms",
    component: Code,
    blurb: "인라인 코드.",
    baseProps: { children: "tokens.color.semantic.fg" },
  },
  {
    kind: "component",
    id: "kbd",
    name: "Kbd",
    layer: "Atoms",
    component: Kbd,
    blurb: "키보드 키 표시.",
    baseProps: { children: "⌘ K" },
  },
  {
    kind: "component",
    id: "divider",
    name: "Divider",
    layer: "Atoms",
    component: Divider,
    blurb: "시각 구분선. 가로/세로.",
    render: () =>
      h(Box, { style: { width: "16rem" } }, h(Divider, null)),
  },
  {
    kind: "component",
    id: "label",
    name: "Label",
    layer: "Atoms",
    component: Label,
    blurb: "폼 라벨. required 마커.",
    baseProps: { children: "Email" },
    controls: [{ prop: "required", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "helper-text",
    name: "HelperText",
    layer: "Atoms",
    component: HelperText,
    blurb: "폼 보조 텍스트. status 색.",
    baseProps: { children: "We never share your email." },
    axes: [STATUS_AXIS_4],
  },
  {
    kind: "component",
    id: "status-icon",
    name: "StatusIcon",
    layer: "Atoms",
    component: StatusIcon,
    blurb: "status 별 아이콘.",
    baseProps: { status: "success" },
    axes: [
      {
        prop: "status",
        values: (["error", "warning", "success", "info"] as const).map(
          (s) => ({ value: s, label: s }),
        ),
      },
    ],
  },
  {
    kind: "component",
    id: "skeleton",
    name: "Skeleton",
    layer: "Atoms",
    component: Skeleton,
    blurb: "로딩 스켈레톤.",
    render: () =>
      h(Skeleton, {
        width: "lg",
        height: "md",
      } as Record<string, unknown>),
  },
  {
    kind: "component",
    id: "dot",
    name: "Dot",
    layer: "Atoms",
    component: Dot,
    blurb: "작은 상태 점.",
    axes: [
      {
        prop: "size",
        values: (["xs", "sm", "md"] as const).map((s) => ({
          value: s,
          label: s,
        })),
      },
    ],
  },
  {
    kind: "component",
    id: "nav-item",
    name: "NavItem",
    layer: "Atoms",
    component: NavItem,
    blurb: "내비게이션 항목. sidebar/inline variant.",
    baseProps: { children: "Overview" },
    controls: [
      { prop: "active", type: "boolean", default: false },
      {
        prop: "variant",
        type: "enum",
        options: [
          { value: "sidebar", label: "sidebar" },
          { value: "inline", label: "inline" },
        ],
        default: "sidebar",
      },
    ],
  },
  {
    kind: "component",
    id: "spacer",
    name: "Spacer",
    layer: "Atoms",
    component: Spacer,
    blurb: "빈 공간 채우기 (margin 부재의 짝).",
    render: () =>
      h(
        Inline,
        { style: { width: "16rem" } },
        h(Text, { variant: "body" }, "A"),
        h(Spacer, null),
        h(Text, { variant: "body" }, "B"),
      ),
  },
  {
    kind: "component",
    id: "textarea",
    name: "Textarea",
    layer: "Atoms",
    component: Textarea,
    blurb: "multiline 입력 (Field 의 자매). autoResize.",
    baseProps: { placeholder: "Write…", rows: 3 },
    render: (p) => h(Box, { style: { width: "22rem" } }, h(C(Textarea), p)),
    controls: [{ prop: "disabled", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "rating",
    name: "Rating",
    layer: "Atoms",
    component: Rating,
    blurb: "별점. controlled/uncontrolled · readOnly 표시 전용.",
    baseProps: { defaultValue: 3 },
    controls: [{ prop: "readOnly", type: "boolean", default: false }],
  },
  {
    kind: "component",
    id: "icon-box",
    name: "IconBox",
    layer: "Atoms",
    component: IconBox,
    blurb: "아이콘 감싼 정사각 마커 (Avatar 의 사각 자매).",
    baseProps: {
      children: h(Icon, {
        size: "sm",
        children: h("path", { d: "M4 7h16M4 12h16M4 17h10" }),
      }),
    },
    axes: [COLOR_AXIS, VARIANT_AXIS],
    controls: [colorControl(), variantControl()],
  },
];
