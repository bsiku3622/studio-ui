// Explorer — 현재 prop state → 복사용 JSX 문자열 생성.

import type { ComponentEntry } from "./registry/types";

// prop 별 default — 생성 코드에서 noise 제거 (variant="solid" 등 안 적음).
const DEFAULTS: Record<string, unknown> = {
  variant: "solid",
  color: "primary",
  status: "default",
  size: "md",
};

export const isDefault = (prop: string, value: unknown): boolean =>
  DEFAULTS[prop] === value;

// entry + 현재 prop state → import 한 줄 + JSX.
export const generateJsx = (
  entry: ComponentEntry,
  props: Record<string, unknown>,
): string => {
  const name = entry.importName ?? entry.name;
  const attrs = Object.entries(props)
    .filter(([k]) => k !== "children")
    .filter(
      ([k, v]) => v !== undefined && v !== false && !isDefault(k, v),
    )
    .map(([k, v]) =>
      v === true
        ? k
        : typeof v === "string"
          ? `${k}="${v}"`
          : `${k}={${JSON.stringify(v)}}`,
    )
    .join(" ");
  const children =
    entry.codeChildren ??
    (typeof props.children === "string" ? props.children : undefined);
  const open = attrs ? `<${name} ${attrs}` : `<${name}`;
  const jsx = children
    ? `${open}>${children}</${name}>`
    : `${open} />`;
  return `import { ${name} } from "@studio-baeks/studio-ui";\n\n${jsx}`;
};
