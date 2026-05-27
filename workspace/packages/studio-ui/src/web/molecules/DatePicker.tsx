// DatePicker — Field-trigger (date label) + Popover + Calendar.
// Dropdown 의 date 버전 — value 는 Date, options 대신 Calendar.

import { useState, type CSSProperties } from "react";

import type { ShapeSizes } from "../tokens";
import type { LayoutableProps } from "../resolvers/layout";

import { Calendar } from "./Calendar";
import { Dropdown } from "./Dropdown";

export type DatePickerProps = {
  value?: Date | null;
  onValueChange?: (date: Date) => void;
  placeholder?: string;
  size?: ShapeSizes;
  disabled?: boolean;
  weekStartsOn?: 0 | 1;
  // Date → 표시 문자열. default: ISO yyyy-mm-dd.
  formatDate?: (date: Date) => string;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const defaultFormat = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const DatePicker = ({
  value,
  onValueChange,
  placeholder = "Select date…",
  size = "md",
  disabled,
  weekStartsOn = 0,
  formatDate = defaultFormat,
  className,
  style,
  ...layoutRest
}: DatePickerProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dropdown
      trigger={value ? formatDate(value) : placeholder}
      placeholder={!value}
      size={size}
      disabled={disabled}
      open={open}
      onOpenChange={setOpen}
      className={className}
      style={style}
      {...layoutRest}
    >
      <Calendar
        value={value}
        weekStartsOn={weekStartsOn}
        onValueChange={(d) => {
          onValueChange?.(d);
          setOpen(false);
        }}
      />
    </Dropdown>
  );
};
