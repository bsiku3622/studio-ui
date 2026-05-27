// Checkbox — Form atom. Atom intrinsic 16px (5단 ladder 예외).
// LayoutableProps forward — Checkbox 가 flex item 일 때 self-alignment 등 결정.

import {
  useId,
  type AriaAttributes,
  type ChangeEventHandler,
  type ReactNode,
  type Ref,
} from "react";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { checkboxBox, checkboxInput, checkboxLabel } from "./Checkbox.css";

export type CheckboxProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  name?: string;
  value?: string;
  // 외부 라벨 사용 시 ariaProps 로 accessible name · 연결 명시.
  "aria-label"?: AriaAttributes["aria-label"];
  "aria-labelledby"?: AriaAttributes["aria-labelledby"];
  "aria-describedby"?: AriaAttributes["aria-describedby"];
  ref?: Ref<HTMLInputElement>;
  children?: ReactNode;
  id?: string;
} & LayoutableProps;

export const Checkbox = ({
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  value,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ref,
  children,
  id,
  ...layoutRest
}: CheckboxProps) => {
  const fallback = useId();
  const checkboxId = id ?? fallback;
  const layoutCls = resolveLayoutClass(layoutRest);

  return (
    <label htmlFor={checkboxId} className={joinClass(checkboxLabel, layoutCls)}>
      <input
        ref={ref}
        id={checkboxId}
        type="checkbox"
        className={checkboxInput}
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        name={name}
        value={value}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
      />
      <span className={joinClass(checkboxBox)} aria-hidden="true">
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      {children}
    </label>
  );
};
