// PropsInspector — entry.controls 를 풍부한 인터랙티브 컨트롤로. controlled.
//   color  → 색 swatch 그리드
//   enum   → Chip 세그먼트 (variant · status · size · 짧은 enum), 길면 Select
//   boolean→ Switch
//   number → Slider + 값
//   text   → Field
// 모든 컨트롤이 동작 → 어떤 형태의 컴포넌트든 즉석 구성.

import type { ReactNode } from "react";

import {
  Box,
  Chip,
  DotButton,
  Field,
  Inline,
  Select,
  Slider,
  Stack,
  Switch,
  Text,
  tokens,
} from "@studio-baeks/studio-ui";
import type { AccentColors, SurfaceColors } from "@studio-baeks/studio-ui";

import type { ControlSpec } from "../registry/types";

export const initControls = (
  controls: ReadonlyArray<ControlSpec> | undefined,
): Record<string, unknown> => {
  const out: Record<string, unknown> = {};
  for (const c of controls ?? []) {
    if (c.type === "boolean") out[c.prop] = c.default ?? false;
    else if (c.type === "enum") out[c.prop] = c.default ?? c.options[0]?.value;
    else if (c.type === "number") out[c.prop] = c.default ?? c.min ?? 0;
    else out[c.prop] = c.default ?? "";
  }
  return out;
};

const Row = ({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children: ReactNode;
}) => (
  <Stack gap="xs">
    <Inline gap="sm" align="baseline">
      <Text variant="caption" weight="semibold">
        {label}
      </Text>
      {value !== undefined && (
        <Text variant="caption" muted style={{ fontFamily: tokens.font.mono }}>
          {value}
        </Text>
      )}
    </Inline>
    {children}
  </Stack>
);

export const PropsInspector = ({
  controls,
  value,
  onChange,
}: {
  controls: ReadonlyArray<ControlSpec>;
  value: Record<string, unknown>;
  onChange: (next: Record<string, unknown>) => void;
}) => {
  const set = (prop: string, v: unknown) => onChange({ ...value, [prop]: v });

  return (
    <Stack gap="md">
      {controls.map((c) => {
        const label = c.label ?? c.prop;

        if (c.type === "boolean") {
          return (
            <Inline key={c.prop} gap="sm" align="center" justify="between">
              <Text variant="caption" weight="semibold">
                {label}
              </Text>
              <Switch
                checked={Boolean(value[c.prop])}
                onChange={(e) =>
                  set(c.prop, (e.target as HTMLInputElement).checked)
                }
              />
            </Inline>
          );
        }

        if (c.type === "number") {
          const v = Number(value[c.prop] ?? c.min ?? 0);
          return (
            <Row key={c.prop} label={label} value={String(v)}>
              <Box maxWidth="xl">
                <Slider
                  min={c.min ?? 0}
                  max={c.max ?? 100}
                  step={c.step ?? 1}
                  value={v}
                  onChange={(e) =>
                    set(c.prop, Number((e.target as HTMLInputElement).value))
                  }
                />
              </Box>
            </Row>
          );
        }

        if (c.type === "text") {
          return (
            <Row key={c.prop} label={label}>
              <Box maxWidth="xl">
                <Field
                  value={String(value[c.prop] ?? "")}
                  placeholder={c.prop}
                  onChange={(e) =>
                    set(c.prop, (e.target as HTMLInputElement).value)
                  }
                />
              </Box>
            </Row>
          );
        }

        // enum
        const cur = String(value[c.prop] ?? "");

        if (c.prop === "color") {
          return (
            <Row key={c.prop} label={label} value={cur}>
              <Inline gap="xs" wrap align="center">
                {c.options.map((o) => {
                  const name = String(o.value);
                  return (
                    <DotButton
                      key={name}
                      color={o.value as AccentColors | SurfaceColors}
                      selected={name === cur}
                      size="xs"
                      aria-label={name}
                      onClick={() => set(c.prop, o.value)}
                    />
                  );
                })}
              </Inline>
            </Row>
          );
        }

        if (c.options.length <= 6) {
          return (
            <Row key={c.prop} label={label} value={cur}>
              <Inline gap="xs" wrap>
                {c.options.map((o) => (
                  <Chip
                    key={String(o.value)}
                    active={String(o.value) === cur}
                    onClick={() => set(c.prop, o.value)}
                  >
                    {o.label}
                  </Chip>
                ))}
              </Inline>
            </Row>
          );
        }

        return (
          <Row key={c.prop} label={label}>
            <Select
              value={cur}
              onValueChange={(v) => set(c.prop, v)}
              options={c.options.map((o) => ({
                value: String(o.value),
                label: o.label,
              }))}
            />
          </Row>
        );
      })}
    </Stack>
  );
};
