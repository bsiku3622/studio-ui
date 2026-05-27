// Calendar — date grid. 단일 month 표시 + month navigation.
// value=Date | null (controlled). onValueChange(Date).
// weekStartsOn=0(Sun) | 1(Mon). default 0.
// 절대 규칙 3 — molecule. 내부 button 은 Box as="button" (primitive).

import { useMemo, useState, type CSSProperties } from "react";

import { Box, Inline, Text } from "../primitives";
import { IconButton } from "../atoms";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import {
  calendarCell,
  calendarCellOutsideMonth,
  calendarCellPlaceholder,
  calendarCellSelected,
  calendarCellToday,
  calendarGrid,
  calendarHeader,
  calendarRoot,
  calendarWeekday,
} from "./Calendar.css";

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS_EN_SUN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_EN_MON = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export type CalendarProps = {
  value?: Date | null;
  onValueChange?: (date: Date) => void;
  // 표시 month (controlled). 미지정 시 value 의 month 또는 today.
  month?: Date;
  onMonthChange?: (month: Date) => void;
  weekStartsOn?: 0 | 1;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Calendar = ({
  value,
  onValueChange,
  month: controlledMonth,
  onMonthChange,
  weekStartsOn = 0,
  className,
  style,
  ...layoutRest
}: CalendarProps) => {
  const [internalMonth, setInternalMonth] = useState<Date>(() => {
    if (controlledMonth) return controlledMonth;
    if (value) return new Date(value.getFullYear(), value.getMonth(), 1);
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), 1);
  });
  const month = controlledMonth ?? internalMonth;

  const setMonth = (next: Date) => {
    if (!controlledMonth) setInternalMonth(next);
    onMonthChange?.(next);
  };

  const today = new Date();
  const weekdays = weekStartsOn === 1 ? WEEKDAYS_EN_MON : WEEKDAYS_EN_SUN;

  // 6×7 grid days
  const cells = useMemo(() => {
    const year = month.getFullYear();
    const m = month.getMonth();
    const firstDay = new Date(year, m, 1);
    const lastDay = new Date(year, m + 1, 0);

    const firstWeekday = firstDay.getDay(); // 0..6 (Sun-based)
    const leading = (firstWeekday - weekStartsOn + 7) % 7;
    const daysInMonth = lastDay.getDate();
    const totalCells = Math.ceil((leading + daysInMonth) / 7) * 7;

    const out: Array<{ date: Date | null; inMonth: boolean }> = [];
    for (let i = 0; i < totalCells; i++) {
      const dayOffset = i - leading;
      if (dayOffset < 0) {
        // 이전 달 미표시 (placeholder)
        out.push({ date: null, inMonth: false });
      } else if (dayOffset >= daysInMonth) {
        out.push({ date: null, inMonth: false });
      } else {
        out.push({ date: new Date(year, m, dayOffset + 1), inMonth: true });
      }
    }
    return out;
  }, [month, weekStartsOn]);

  const goPrev = () => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1));
  const goNext = () => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1));

  return (
    <Box className={joinClass(calendarRoot, className)} style={style} {...layoutRest}>
      <Inline className={calendarHeader}>
        <IconButton size="sm" variant="ghost" color="stone" aria-label="Previous month" onClick={goPrev}>
          <polyline points="15 18 9 12 15 6" />
        </IconButton>
        <Text variant="h3" as="h3">
          {MONTHS_EN[month.getMonth()]} {month.getFullYear()}
        </Text>
        <IconButton size="sm" variant="ghost" color="stone" aria-label="Next month" onClick={goNext}>
          <polyline points="9 18 15 12 9 6" />
        </IconButton>
      </Inline>

      <Box className={calendarGrid}>
        {weekdays.map((w) => (
          <Box key={w} className={calendarWeekday}>
            {w}
          </Box>
        ))}
        {cells.map((cell, i) => {
          if (!cell.date) {
            return <Box key={i} className={joinClass(calendarCell, calendarCellPlaceholder)} />;
          }
          const selected = value ? isSameDay(cell.date, value) : false;
          const isToday = isSameDay(cell.date, today);
          return (
            <Box
              as="button"
              key={i}
              type="button"
              onClick={() => onValueChange?.(cell.date!)}
              className={joinClass(
                "studio-ui-is-interactive",
                calendarCell,
                !cell.inMonth ? calendarCellOutsideMonth : undefined,
                isToday && !selected ? calendarCellToday : undefined,
                selected ? calendarCellSelected : undefined,
              )}
              aria-pressed={selected}
            >
              {cell.date.getDate()}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
