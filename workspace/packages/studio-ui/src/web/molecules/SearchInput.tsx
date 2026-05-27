// SearchInput — Field + leading search Icon + clear button.
// 절대 규칙 3 — molecule 은 raw HTML 직접 렌더 금지. 내부 input 은 Box as="input" (primitive).
// 시각 owner: Inline wrapper (border/bg/radius/height ladder). 내부 input 은 transparent.
// LayoutableProps forward — wrapper 가 자기 자리 결정.

import type { CSSProperties, InputHTMLAttributes, Ref } from "react";

import type { ShapeSizes } from "../tokens";
import { Box, Inline } from "../primitives";
import { Icon, IconButton } from "../atoms";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import {
  searchIcon,
  searchInput,
  searchRoot,
  searchSize,
} from "./SearchInput.css";

export type SearchInputProps = {
  value?: string;
  onValueChange?: (value: string) => void;
  size?: ShapeSizes;
  clearable?: boolean;
  ref?: Ref<HTMLInputElement>;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange" | "size" | "type" | "className" | "style" | "color"
  >;

export const SearchInput = ({
  value = "",
  onValueChange,
  size = "md",
  clearable = true,
  disabled,
  placeholder = "Search…",
  ref,
  className,
  style,
  ...rest
}: SearchInputProps) => {
  const [layout, inputRest] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);

  return (
    <Inline
      gap="sm"
      align="center"
      className={joinClass(searchRoot, searchSize[size], layoutCls, className)}
      style={style}
    >
      <Icon size="sm" className={searchIcon}>
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.65" y2="16.65" />
      </Icon>
      <Box
        as="input"
        ref={ref}
        type="search"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onValueChange?.(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className={searchInput}
        grow
        {...inputRest}
      />
      {clearable && value.length > 0 && !disabled && (
        <IconButton
          size="sm"
          variant="ghost"
          color="stone"
          aria-label="Clear"
          onClick={() => onValueChange?.("")}
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </IconButton>
      )}
    </Inline>
  );
};
