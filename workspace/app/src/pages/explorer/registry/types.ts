// Explorer registry — entry 메타 타입.
// 한 배열에 component entry 와 foundation entry 가 discriminated union 으로 공존.

import type { ComponentType, ReactNode } from "react";

// sidebar group = layer.
export type Layer =
  | "Foundations"
  | "Primitives"
  | "Atoms"
  | "Molecules"
  | "Components"
  | "Templates";

// VariantMatrix 의 한 축 — 한 prop 을 여러 값으로.
export type AxisSpec = {
  prop: string;
  label?: string;
  values: ReadonlyArray<{ value: unknown; label: string }>;
};

// PropsInspector 의 한 컨트롤.
export type ControlSpec =
  | { prop: string; type: "boolean"; label?: string; default?: boolean }
  | {
      prop: string;
      type: "enum";
      label?: string;
      options: ReadonlyArray<{ value: unknown; label: string }>;
      default?: unknown;
    }
  | { prop: string; type: "text"; label?: string; default?: string }
  | {
      prop: string;
      type: "number";
      label?: string;
      min?: number;
      max?: number;
      step?: number;
      default?: number;
    };

type EntryBase = {
  id: string; // slug → /explorer/:id
  name: string; // 표시명
  layer: Layer;
  blurb?: string; // 한 줄 설명
};

// 컴포넌트 entry — VariantMatrix + PropsInspector + CodePreview.
// component 는 registry 가 이질적 컴포넌트를 담으므로 느슨한 타입.
export type ComponentEntry = EntryBase & {
  kind: "component";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: ComponentType<any>;
  // VariantMatrix 가 iterate 할 축. 없으면 단일 default 렌더.
  axes?: AxisSpec[];
  // PropsInspector 컨트롤.
  controls?: ControlSpec[];
  // 항상 적용되는 base props (children 텍스트 등).
  baseProps?: Record<string, unknown>;
  // 커스텀 렌더 — 래핑/state 가 필요한 컴포넌트의 escape hatch.
  render?: (props: Record<string, unknown>) => ReactNode;
  // matrix 생략, live preview 만 (Modal · Drawer 등 stateful/compound).
  interactiveOnly?: boolean;
  // 생성 코드의 import 이름 (기본 name).
  importName?: string;
  // 생성 코드의 children 리터럴.
  codeChildren?: string;
};

// foundation entry — 토큰 시각화. axes/controls 없음.
export type FoundationEntry = EntryBase & {
  kind: "foundation";
  layer: "Foundations";
  render: () => ReactNode;
};

export type Entry = ComponentEntry | FoundationEntry;
