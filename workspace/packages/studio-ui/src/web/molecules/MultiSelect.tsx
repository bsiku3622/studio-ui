// MultiSelect — Select + Chip array (Tag 으로 시각 표현, non-interactive).
// value: T[]. Menu.Item 클릭으로 toggle membership.
// Selected tags 는 trigger 안에 표시 (button-in-button 방지 위해 Tag = non-interactive span).

import { useState, type CSSProperties, type ReactNode } from "react";

import type { ShapeSizes } from "../tokens";
import type { LayoutableProps } from "../resolvers/layout";

import { Inline } from "../primitives";
import { Tag } from "../atoms";
import { Dropdown } from "./Dropdown";
import { Menu } from "./Menu";

export type MultiSelectOption<T extends string = string> = {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
};

export type MultiSelectProps<T extends string = string> = {
  value?: ReadonlyArray<T>;
  onValueChange?: (value: T[]) => void;
  options: ReadonlyArray<MultiSelectOption<T>>;
  placeholder?: ReactNode;
  size?: ShapeSizes;
  disabled?: boolean;
  // selected 가 많을 때 "N selected" 로 fallback 할 임계.
  maxTagsBeforeCount?: number;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const MultiSelect = <T extends string = string>({
  value,
  onValueChange,
  options,
  placeholder = "Select…",
  size = "md",
  disabled,
  maxTagsBeforeCount = 3,
  className,
  style,
  ...layoutRest
}: MultiSelectProps<T>) => {
  const [open, setOpen] = useState(false);
  const selected = value ?? [];

  const selectedOptions = options.filter((o) => selected.includes(o.value));

  const toggle = (v: T) => {
    const next = selected.includes(v)
      ? selected.filter((x) => x !== v)
      : [...selected, v];
    onValueChange?.(next);
  };

  const triggerNode: ReactNode =
    selected.length === 0 ? (
      placeholder
    ) : selected.length > maxTagsBeforeCount ? (
      `${selected.length} selected`
    ) : (
      <Inline gap="xs" align="center">
        {selectedOptions.map((o) => (
          <Tag key={o.value} size="xs" variant="plain" color="stone">
            {o.label}
          </Tag>
        ))}
      </Inline>
    );

  return (
    <Dropdown
      trigger={triggerNode}
      placeholder={selected.length === 0}
      size={size}
      disabled={disabled}
      open={open}
      onOpenChange={setOpen}
      className={className}
      style={style}
      {...layoutRest}
    >
      <Menu>
        {options.map((opt) => {
          const isSelected = selected.includes(opt.value);
          return (
            <Menu.Item
              key={opt.value}
              icon={opt.icon}
              disabled={opt.disabled}
              trailing={isSelected ? "✓" : undefined}
              onClick={() => toggle(opt.value)}
            >
              {opt.label}
            </Menu.Item>
          );
        })}
      </Menu>
    </Dropdown>
  );
};
