// RadioGroup — Radio (atom) 들의 그룹. controlled / uncontrolled 둘 다.
// orientation = vertical (default) | horizontal — Stack / Inline 합성.
//
// 사용:
//   <RadioGroup name="plan" value={plan} onValueChange={setPlan} label="플랜">
//     <Radio value="free">Free</Radio>
//     <Radio value="pro">Pro</Radio>
//   </RadioGroup>
//
// Radio 자식이 context 로 name · checked · onChange · disabled 받음.
// LayoutableProps 는 wrapper Stack 에 적용.

import {
  useId,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { Inline, Stack } from "../primitives";
import { Label } from "../atoms";
import { RadioGroupContext } from "../internal/radioGroupContext";
import { splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

export type RadioGroupProps = {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  required?: boolean;
  label?: ReactNode;
  id?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const RadioGroup = ({
  name,
  value: controlled,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  disabled = false,
  required,
  label,
  id,
  children,
  className,
  style,
  ...rest
}: RadioGroupProps) => {
  const fallbackName = useId();
  const fallbackId = useId();
  const labelId = useId();
  const groupName = name ?? fallbackName;
  const groupId = id ?? fallbackId;

  const [internal, setInternal] = useState<string | undefined>(defaultValue);
  const isControlled = controlled !== undefined;
  const current = isControlled ? controlled : internal;

  const setValue = (next: string) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const [layout] = splitLayoutProps(rest);

  const radios = (
    <RadioGroupContext.Provider
      value={{ name: groupName, value: current, onChange: setValue, disabled }}
    >
      {orientation === "horizontal" ? (
        <Inline
          role="radiogroup"
          id={groupId}
          aria-orientation="horizontal"
          aria-labelledby={label ? labelId : undefined}
          aria-required={required || undefined}
          gap="md"
        >
          {children}
        </Inline>
      ) : (
        <Stack
          role="radiogroup"
          id={groupId}
          aria-orientation="vertical"
          aria-labelledby={label ? labelId : undefined}
          aria-required={required || undefined}
          gap="sm"
        >
          {children}
        </Stack>
      )}
    </RadioGroupContext.Provider>
  );

  return (
    <Stack gap="xs" className={className} style={style} {...layout}>
      {label && (
        <Label id={labelId} required={required}>
          {label}
        </Label>
      )}
      {radios}
    </Stack>
  );
};
