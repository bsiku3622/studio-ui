// Form — multi-field orchestrator. 얇은 자리:
//   - <Form onSubmit={(values) => …}> — native <form> 위 wrapper. FormData → values map 자동 추출.
//   - <Form.Field label helper status> — Label + control + HelperText 묶음 (generic — TextField 보다 자유).
//     control 은 children 으로 임의 atom (Field/Checkbox/Switch/Select/Slider 등).
//
// 상태/검증 엔진은 의도적 제외 (최소 선택). 검증은 호출자가 status="error" + helper 로 표현.

import {
  useId,
  type CSSProperties,
  type FormEvent,
  type FormHTMLAttributes,
  type ReactNode,
} from "react";

import { Box, Stack } from "../primitives";
import { HelperText, Label } from "../atoms";
import type { StatusTypes } from "../../core";
import type { LayoutableProps } from "../resolvers/layout";

export type FormValues = Record<string, string | string[]>;

export type FormProps = {
  onSubmit?: (values: FormValues, e: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "children" | "className" | "style" | "color">;

const extractValues = (form: HTMLFormElement): FormValues => {
  const data = new FormData(form);
  const out: FormValues = {};
  for (const [k, v] of data.entries()) {
    const value = typeof v === "string" ? v : v.name;
    if (k in out) {
      const existing = out[k];
      out[k] = Array.isArray(existing) ? [...existing, value] : [existing as string, value];
    } else {
      out[k] = value;
    }
  }
  return out;
};

const FormRoot = ({
  onSubmit,
  children,
  className,
  style,
  ...rest
}: FormProps) => (
  <Box
    as="form"
    onSubmit={(e: FormEvent<HTMLFormElement>) => {
      if (onSubmit) {
        e.preventDefault();
        onSubmit(extractValues(e.currentTarget), e);
      }
    }}
    className={className}
    style={style}
    {...rest}
  >
    {children}
  </Box>
);

export type FormFieldProps = {
  label?: ReactNode;
  helper?: ReactNode;
  status?: StatusTypes;
  required?: boolean;
  // children 은 단일 control. id 가 필요하면 호출자가 직접 부여.
  htmlFor?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const FormField = ({
  label,
  helper,
  status,
  required,
  htmlFor,
  children,
  className,
  style,
  ...layoutRest
}: FormFieldProps) => {
  const fallback = useId();
  const id = htmlFor ?? fallback;
  return (
    <Stack gap="xs" className={className} style={style} {...layoutRest}>
      {label && (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      )}
      {children}
      {helper && <HelperText status={status}>{helper}</HelperText>}
    </Stack>
  );
};

export const Form = Object.assign(FormRoot, {
  Field: FormField,
});
