// Radio — Form atom. Atom intrinsic 16px (Checkbox 와 같은 자리, 원형).
// RadioGroup context 안에서는 checked / onChange / name / disabled 가 context 로 덮임.
// 단독 사용도 가능 (legacy form 자리) — native <input type="radio"> 의 name 그룹화 그대로.

import {
  useContext,
  useId,
  type AriaAttributes,
  type ChangeEvent,
  type ChangeEventHandler,
  type ReactNode,
  type Ref,
} from "react";

import { joinClass } from "../internal/joinClass";
import { RadioGroupContext } from "../internal/radioGroupContext";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { radioBox, radioDot, radioInput, radioLabel } from "./Radio.css";

export type RadioProps = {
  value: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  name?: string;
  "aria-label"?: AriaAttributes["aria-label"];
  "aria-labelledby"?: AriaAttributes["aria-labelledby"];
  "aria-describedby"?: AriaAttributes["aria-describedby"];
  ref?: Ref<HTMLInputElement>;
  children?: ReactNode;
  id?: string;
} & LayoutableProps;

export const Radio = ({
  value,
  checked,
  defaultChecked,
  onChange,
  disabled,
  name,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ref,
  children,
  id,
  ...layoutRest
}: RadioProps) => {
  const fallback = useId();
  const radioId = id ?? fallback;
  const layoutCls = resolveLayoutClass(layoutRest);
  const group = useContext(RadioGroupContext);

  // Group 안 — context 가 checked · onChange · name · disabled 결정.
  // Group 밖 — props 그대로.
  const inGroup = group !== null;
  const resolvedName = inGroup ? group.name : name;
  const resolvedChecked = inGroup ? group.value === value : checked;
  const resolvedDefaultChecked = inGroup ? undefined : defaultChecked;
  const resolvedDisabled = inGroup ? group.disabled || !!disabled : disabled;
  const handleChange = inGroup
    ? (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) group.onChange(value);
        onChange?.(e);
      }
    : onChange;

  return (
    <label htmlFor={radioId} className={joinClass(radioLabel, layoutCls)}>
      <input
        ref={ref}
        id={radioId}
        type="radio"
        className={radioInput}
        checked={resolvedChecked}
        defaultChecked={resolvedDefaultChecked}
        onChange={handleChange}
        disabled={resolvedDisabled}
        name={resolvedName}
        value={value}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
      />
      <span className={radioBox} aria-hidden="true">
        <span className={radioDot} />
      </span>
      {children}
    </label>
  );
};
