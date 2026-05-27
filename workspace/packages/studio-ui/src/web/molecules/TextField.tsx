// TextField — Label + Field + HelperText 묶음. multiline=true 면 Field 대신
// Textarea 를 렌더 (라벨 달린 텍스트 입력의 단일 API — 최소 선택 원칙).
// LayoutableProps 는 wrapper Stack 에 적용 (입력이 아닌 group 의 자기 자리).

import { useId, type CSSProperties, type ReactNode } from "react";

import { Stack } from "../primitives";
import {
  Field,
  HelperText,
  Label,
  Textarea,
  type FieldProps,
  type TextareaProps,
} from "../atoms";
import { splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

export type TextFieldProps = {
  label?: ReactNode;
  helper?: ReactNode;
  required?: boolean;
  // multiline=true → Textarea. rows · autoResize 는 multiline 에서만 의미.
  multiline?: boolean;
  rows?: number;
  autoResize?: boolean;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<FieldProps, "className" | "style">;

export const TextField = ({
  label,
  helper,
  required,
  status,
  multiline = false,
  rows,
  autoResize,
  id,
  className,
  style,
  ...rest
}: TextFieldProps) => {
  const fallback = useId();
  const helperFallback = useId();
  const fieldId = id ?? fallback;
  const helperId = helper ? helperFallback : undefined;
  // status=error 일 때 보조기술에 invalid 임을 알린다. 다른 status 는 시각만 — Field 에
  // aria-invalid 를 설정하지 않는다 (success/warning 은 invalid 가 아니다).
  const isInvalid = status === "error";
  const [layout, fieldRest] = splitLayoutProps(rest);

  return (
    <Stack gap="xs" className={className} style={style} {...layout}>
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      {multiline ? (
        <Textarea
          id={fieldId}
          status={status}
          rows={rows}
          autoResize={autoResize}
          aria-invalid={isInvalid || undefined}
          aria-describedby={helperId}
          // Field ↔ Textarea 는 color/variant/status/size + value/onChange 등을
          // 공유한다 (이벤트 target 만 input↔textarea). 단일 API 를 위한 bridge.
          {...(fieldRest as unknown as TextareaProps)}
        />
      ) : (
        <Field
          id={fieldId}
          status={status}
          aria-invalid={isInvalid || undefined}
          aria-describedby={helperId}
          {...fieldRest}
        />
      )}
      {helper && (
        <HelperText id={helperId} status={status}>
          {helper}
        </HelperText>
      )}
    </Stack>
  );
};
