// Dropdown — Field-trigger + Popover. Compound 의 generic 자리.
// children 은 popover content 그대로 (Menu wrapping 안 함). Select/MultiSelect 가 Menu 를 owner.
// 사용:
//   <Dropdown trigger="Actions" size="md">
//     <Menu>
//       <Menu.Item onClick={...}>Edit</Menu.Item>
//     </Menu>
//   </Dropdown>

import {
  useState,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from "react";

import {
  resolveInteractionClass,
} from "../../core";

import type { ShapeSizes } from "../tokens";
import { Box } from "../primitives";
import { Icon } from "../atoms";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { Popover, type PopoverAlign, type PopoverSide } from "./Popover";
import {
  dropdownTrigger,
  dropdownTriggerCaret,
  dropdownTriggerPlaceholder,
  dropdownTriggerSize,
} from "./Dropdown.css";

export type DropdownProps = {
  trigger: ReactNode;
  // trigger 가 placeholder (값 없음) 인지 — muted 색 적용.
  placeholder?: boolean;
  size?: ShapeSizes;
  disabled?: boolean;
  side?: PopoverSide;
  align?: PopoverAlign;
  // controlled — 외부에서 owner. 미지정 시 내부 state.
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Dropdown = ({
  trigger,
  placeholder = false,
  size = "md",
  disabled,
  side = "bottom",
  align = "start",
  open: controlledOpen,
  onOpenChange,
  ref,
  children,
  className,
  style,
  ...rest
}: DropdownProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const interactionCls = resolveInteractionClass({ disabled });

  return (
    <Popover.Root
      open={open}
      onOpenChange={setOpen}
      side={side}
      align={align}
      className={joinClass(layoutCls, className)}
      style={style}
    >
      <Popover.Trigger>
        <Box
          as="button"
          ref={ref}
          type="button"
          disabled={disabled}
          aria-haspopup="menu"
          className={joinClass(
            "studio-ui-is-interactive",
            dropdownTrigger,
            dropdownTriggerSize[size],
            interactionCls,
          )}
        >
          <Box as="span" className={placeholder ? dropdownTriggerPlaceholder : undefined}>
            {trigger}
          </Box>
          <Icon size="sm" aria-hidden="true" className={dropdownTriggerCaret}>
            <polyline points="6 9 12 15 18 9" />
          </Icon>
        </Box>
      </Popover.Trigger>
      <Popover.Content>{children}</Popover.Content>
    </Popover.Root>
  );
};
