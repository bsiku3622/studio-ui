// Rating — 별점 atom. controlled / uncontrolled. readOnly 면 표시 전용.
// LayoutableProps forward. 키보드: 각 별이 button — Tab 이동 + Enter/Space 선택.

import {
  useState,
  type AriaAttributes,
  type Ref,
} from "react";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";
import type { ShapeSizes } from "../tokens";

import {
  ratingRoot,
  ratingSize,
  ratingStar,
  ratingStarFilled,
  ratingStarReadonly,
} from "./Rating.css";

export type RatingProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  size?: ShapeSizes;
  readOnly?: boolean;
  disabled?: boolean;
  name?: string;
  "aria-label"?: AriaAttributes["aria-label"];
  ref?: Ref<HTMLDivElement>;
} & LayoutableProps;

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
    <path d="M12 2l2.9 6.26 6.1.86-4.5 4.3 1.1 6.32L12 17.1 6.4 19.74l1.1-6.32-4.5-4.3 6.1-.86z" />
  </svg>
);

export const Rating = ({
  value: controlled,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "md",
  readOnly = false,
  disabled = false,
  name,
  "aria-label": ariaLabel = "Rating",
  ref,
  ...rest
}: RatingProps) => {
  const [internal, setInternal] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const isControlled = controlled !== undefined;
  const current = isControlled ? controlled : internal;
  const shown = hover ?? current;

  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const interactive = !readOnly && !disabled;

  const pick = (n: number) => {
    if (!interactive) return;
    const next = n === current ? 0 : n; // 같은 별 재클릭 → 0 (해제)
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div
      ref={ref}
      className={joinClass(ratingRoot, layoutCls)}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-readonly={readOnly || undefined}
    >
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1;
        const filled = n <= shown;
        return (
          <button
            key={n}
            type="button"
            name={name}
            disabled={disabled}
            aria-label={`${n} / ${max}`}
            aria-checked={n === current}
            role="radio"
            tabIndex={interactive ? 0 : -1}
            className={joinClass(
              ratingStar,
              ratingSize[size],
              filled && ratingStarFilled,
              !interactive && ratingStarReadonly,
            )}
            onClick={() => pick(n)}
            onMouseEnter={() => interactive && setHover(n)}
            onMouseLeave={() => interactive && setHover(null)}
          >
            <StarIcon />
          </button>
        );
      })}
    </div>
  );
};
