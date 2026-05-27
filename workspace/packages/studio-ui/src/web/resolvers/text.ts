// Text variant → className. theme.css.ts 의 .studio-ui-text-{variant} 와 매칭.

import type { TextVariants } from "../tokens";

export const resolveTextClass = (variant: TextVariants): string =>
  `studio-ui-text-${variant}`;
