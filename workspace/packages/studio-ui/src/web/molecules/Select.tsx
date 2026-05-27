// Select — single-select listbox (ARIA 1.2 combobox button + listbox popup).
// data-driven: options 배열 + value/onValueChange. selected option label 이
// trigger 에 표시되고, value 가 비면 placeholder.
//
// a11y 의미론:
//   - trigger button → role=combobox · aria-haspopup=listbox · aria-expanded ·
//     aria-controls=listboxId · aria-activedescendant=optionId(active)
//   - popover content → role=listbox · id=listboxId
//   - 각 옵션 → role=option · aria-selected · aria-disabled
//   - 키보드(button focus 유지, active-descendant 패턴): Arrow↑↓ 이동,
//     Enter/Space 선택, Esc 닫기, Home/End 양끝, Tab 닫고 다음 focus.
//
// 시각: Dropdown.css 의 trigger style (chevron 포함) 을 재사용해 외형 일치.
// Menu (action menu) 와 의미론이 다르므로 컨텐츠는 자체 listbox 렌더를 가진다.

import {
  useId,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";

import { resolveInteractionClass } from "../../core";

import type { ShapeSizes } from "../tokens";
import { Box } from "../primitives";
import { Icon } from "../atoms";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { Popover } from "./Popover";
import {
  dropdownTrigger,
  dropdownTriggerCaret,
  dropdownTriggerPlaceholder,
  dropdownTriggerSize,
} from "./Dropdown.css";
import {
  selectListbox,
  selectOption,
  selectOptionCheck,
  selectOptionIcon,
  selectOptionLabel,
  selectOptionSelected,
} from "./Select.css";

export type SelectOption<T extends string = string> = {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
};

export type SelectProps<T extends string = string> = {
  value?: T;
  onValueChange?: (value: T) => void;
  options: ReadonlyArray<SelectOption<T>>;
  placeholder?: ReactNode;
  size?: ShapeSizes;
  disabled?: boolean;
  // a11y — label association. 시각 라벨이 없는 자리는 aria-label, 시각 라벨이
  // 따로 있으면 aria-labelledby 를 외부에서 연결.
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

// from 에서 step 방향으로 enabled 옵션 index 찾기 (wrap 없음 — APG 권장).
// from 이 enabled 면 from 반환. 끝까지 enabled 없으면 -1.
const findEnabledIndex = <T extends string>(
  options: ReadonlyArray<SelectOption<T>>,
  from: number,
  step: 1 | -1,
): number => {
  let i = from;
  while (i >= 0 && i < options.length) {
    if (!options[i]!.disabled) return i;
    i += step;
  }
  return -1;
};

export const Select = <T extends string = string>({
  value,
  onValueChange,
  options,
  placeholder = "Select…",
  size = "md",
  disabled,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  style,
  ...rest
}: SelectProps<T>) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const reactId = useId();
  const listboxId = `${reactId}-listbox`;
  const optionId = (i: number) => `${reactId}-opt-${i}`;

  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const interactionCls = resolveInteractionClass({ disabled });

  const selectedIndex =
    value !== undefined ? options.findIndex((o) => o.value === value) : -1;
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const hasValue = selected !== undefined;

  const openListbox = (initial?: number) => {
    setOpen(true);
    const start =
      initial !== undefined
        ? initial
        : selectedIndex >= 0 && !options[selectedIndex]!.disabled
          ? selectedIndex
          : findEnabledIndex(options, 0, 1);
    setActiveIndex(start);
  };

  const closeListbox = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleOpenChange = (next: boolean) => {
    if (next) openListbox();
    else closeListbox();
  };

  const commit = (index: number) => {
    const opt = options[index];
    if (!opt || opt.disabled) return;
    onValueChange?.(opt.value);
    closeListbox();
  };

  const moveActive = (step: 1 | -1) => {
    if (activeIndex < 0) {
      const from = step > 0 ? 0 : options.length - 1;
      setActiveIndex(findEnabledIndex(options, from, step));
      return;
    }
    const next = findEnabledIndex(options, activeIndex + step, step);
    if (next >= 0) setActiveIndex(next);
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openListbox();
        else moveActive(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openListbox();
        else moveActive(-1);
        break;
      case "Home":
        if (!open) return;
        e.preventDefault();
        setActiveIndex(findEnabledIndex(options, 0, 1));
        break;
      case "End":
        if (!open) return;
        e.preventDefault();
        setActiveIndex(findEnabledIndex(options, options.length - 1, -1));
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!open) openListbox();
        else if (activeIndex >= 0) commit(activeIndex);
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          closeListbox();
        }
        break;
      case "Tab":
        // 닫기만 — preventDefault 안 하면 Tab 이 자연스럽게 다음 focusable 로.
        if (open) closeListbox();
        break;
      default:
        break;
    }
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={handleOpenChange}
      side="bottom"
      align="start"
      className={joinClass(layoutCls, className)}
      style={style}
    >
      <Popover.Trigger>
        <Box
          as="button"
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-activedescendant={
            open && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          disabled={disabled}
          onKeyDown={handleKeyDown}
          className={joinClass(
            "studio-ui-is-interactive",
            dropdownTrigger,
            dropdownTriggerSize[size],
            interactionCls,
          )}
        >
          <Box
            as="span"
            className={!hasValue ? dropdownTriggerPlaceholder : undefined}
          >
            {hasValue ? selected.label : placeholder}
          </Box>
          <Icon size="sm" aria-hidden="true" className={dropdownTriggerCaret}>
            <polyline points="6 9 12 15 18 9" />
          </Icon>
        </Box>
      </Popover.Trigger>
      <Popover.Content role="listbox" id={listboxId} className={selectListbox}>
        {options.map((opt, i) => {
          const isSelected = i === selectedIndex;
          const isActive = i === activeIndex;
          return (
            <Box
              key={opt.value}
              as="div"
              id={optionId(i)}
              role="option"
              aria-selected={isSelected}
              aria-disabled={opt.disabled || undefined}
              data-active={isActive || undefined}
              className={joinClass(
                selectOption,
                isSelected ? selectOptionSelected : undefined,
              )}
              onMouseEnter={() => {
                if (!opt.disabled) setActiveIndex(i);
              }}
              onMouseDown={(e) => {
                // mousedown 으로 trigger 가 blur → focus 잃지 않게.
                e.preventDefault();
              }}
              onClick={() => commit(i)}
            >
              {opt.icon !== undefined && (
                <Box as="span" className={selectOptionIcon} aria-hidden="true">
                  {opt.icon}
                </Box>
              )}
              <Box as="span" className={selectOptionLabel}>
                {opt.label}
              </Box>
              {isSelected && (
                <Icon
                  size="sm"
                  aria-hidden="true"
                  className={selectOptionCheck}
                >
                  <polyline points="20 6 9 17 4 12" />
                </Icon>
              )}
            </Box>
          );
        })}
      </Popover.Content>
    </Popover.Root>
  );
};
