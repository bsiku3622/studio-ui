// Switch — Form atom. Atom intrinsic 32×18 track.
// LayoutableProps forward — Switch 가 flex item 일 때 self-alignment 등 결정.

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

import { switchInput, switchLabel, switchThumb, switchTrack } from "./Switch.css";

export type SwitchProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  name?: string;
  value?: string;
  "aria-label"?: AriaAttributes["aria-label"];
  "aria-labelledby"?: AriaAttributes["aria-labelledby"];
  "aria-describedby"?: AriaAttributes["aria-describedby"];
  ref?: Ref<HTMLInputElement>;
  children?: ReactNode;
  id?: string;
} & LayoutableProps;

export const Switch = ({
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
}: SwitchProps) => {
  const fallback = useId();
  const switchId = id ?? fallback;
  const layoutCls = resolveLayoutClass(layoutRest);

  return (
    <label htmlFor={switchId} className={joinClass(switchLabel, layoutCls)}>
      <input
        ref={ref}
        id={switchId}
        type="checkbox"
        role="switch"
        className={switchInput}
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
      <span className={switchTrack} aria-hidden="true">
        <span className={switchThumb} />
      </span>
      {children}
    </label>
  );
};
