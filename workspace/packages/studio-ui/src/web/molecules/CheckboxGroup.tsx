// CheckboxGroup — Checkbox (atom) 들의 다중선택 그룹. controlled / uncontrolled.
// options 데이터 기반 (Select 와 같은 정당 — 그룹은 데이터, 개별은 atom).
// orientation = vertical (default) | horizontal. LayoutableProps 는 wrapper.
//
// 사용:
//   <CheckboxGroup label="알림" value={v} onValueChange={setV} options={[
//     { value: "digest", label: "주간 다이제스트" },
//     { value: "mentions", label: "멘션" },
//   ]} />

import {
  useId,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { Inline, Stack } from "../primitives";
import { Checkbox, Label } from "../atoms";
import { splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

export type CheckboxGroupOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type CheckboxGroupProps = {
  options: ReadonlyArray<CheckboxGroupOption>;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  name?: string;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  required?: boolean;
  label?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const CheckboxGroup = ({
  options,
  value: controlled,
  defaultValue = [],
  onValueChange,
  name,
  orientation = "vertical",
  disabled = false,
  required,
  label,
  id,
  className,
  style,
  ...rest
}: CheckboxGroupProps) => {
  const fallbackId = useId();
  const labelId = useId();
  const groupId = id ?? fallbackId;

  const [internal, setInternal] = useState<string[]>(defaultValue);
  const isControlled = controlled !== undefined;
  const current = isControlled ? controlled : internal;

  const toggle = (v: string) => {
    const next = current.includes(v)
      ? current.filter((x) => x !== v)
      : [...current, v];
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const [layout] = splitLayoutProps(rest);

  const Container = orientation === "horizontal" ? Inline : Stack;

  return (
    <Stack gap="xs" className={className} style={style} {...layout}>
      {label && (
        <Label id={labelId} required={required}>
          {label}
        </Label>
      )}
      <Container
        role="group"
        id={groupId}
        aria-labelledby={label ? labelId : undefined}
        gap={orientation === "horizontal" ? "md" : "sm"}
      >
        {options.map((opt) => (
          <Checkbox
            key={opt.value}
            name={name}
            value={opt.value}
            checked={current.includes(opt.value)}
            disabled={disabled || opt.disabled}
            onChange={() => toggle(opt.value)}
          >
            {opt.label}
          </Checkbox>
        ))}
      </Container>
    </Stack>
  );
};
