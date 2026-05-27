// Section — Marketing / Landing 페이지의 한 호흡 자리.
// full-bleed bg + max-width container (72rem) + block padding/gap.
//
// tall=true: min-height = 100vh, 자식 vertical-center, padding/gap = section (96px).
//            Hero · CTA 의 "한 화면 한 호흡" 자리.
// tall=false: 자기 길이, padding/gap = xl (32px). 일반 section.
//
// 컨텐츠는 항상 컨테이너 안 — viewport 폭과 무관하게 잡지 어휘.

import type { CSSProperties, ReactNode } from "react";

import { Box, type BgEffect } from "../primitives";
import { joinClass } from "../internal/joinClass";

import {
  sectionBleed,
  sectionContainer,
  sectionGap,
  sectionInner,
  sectionInnerCenter,
  sectionPaddingX,
  sectionPaddingY,
} from "./Section.css";

export type SectionProps = {
  color?: "canvas" | "subtle" | "elevated";
  tall?: boolean;
  // paddingY override — tall 아니지만 큰 호흡이 필요한 자리 (Features 등).
  // 미지정 시 tall ? "section" : "xl".
  paddingY?: "xl" | "section";
  // bg effect (Box facet 와 동일 어휘) — aurora / glass / noise.
  // Hero · marketing 의 atmospheric 자리.
  bg?: BgEffect;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const Section = ({
  color = "canvas",
  tall = false,
  paddingY,
  bg,
  children,
  className,
  style,
}: SectionProps) => {
  const paddingKey = paddingY ?? (tall ? "section" : "xl");
  return (
    <Box
      color={color}
      variant="solid"
      bg={bg}
      className={joinClass(sectionBleed, className)}
      style={{ minHeight: tall ? "100vh" : undefined, ...style }}
    >
      <Box
        className={joinClass(sectionPaddingX, sectionPaddingY[paddingKey])}
        style={{ height: tall ? "100%" : undefined }}
      >
        <Box className={sectionContainer}>
          <Box
            className={joinClass(
              sectionInner,
              sectionGap[paddingKey],
              tall ? sectionInnerCenter : undefined,
            )}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
