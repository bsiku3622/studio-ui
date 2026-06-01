// Terminal kit — gapless dense terminal 의 공통 부품.
// 모든 뷰가 하나의 Frame 안에서 flush 로 흐르고 Divider hairline 으로만 나뉜다.
// 카드·radius·여백 없음 (Bloomberg 식 단일 격자). studio-ui 컴포넌트만 사용.

import { Box, Divider, Inline, Text, tokens } from "@studio-baeks/studio-ui";
import type { ReactNode } from "react";

// mono + tabular 숫자 — terminal 수치의 결 (토큰 객체 참조).
export const MONO = { fontFamily: tokens.font.mono, fontVariantNumeric: "tabular-nums" as const };

// 단일 외곽 프레임 — 외곽만 둥글고(clip) 내부는 전부 edge-to-edge.
// shrink=false: scroll 컨테이너 안에서 clip Box 가 눌려 잘리지 않게.
export const Frame = ({ children }: { children: ReactNode }) => (
  <Box color="elevated" variant="solid" radius="md" clip shrink={false}>
    {children}
  </Box>
);

// subtle mono 바 — view 툴바 · 섹션 헤더 공용. 좌측 overline 라벨(+mono sub),
// 우측 액션 슬롯.
export const Bar = ({
  title,
  sub,
  right,
}: {
  title: string;
  sub?: ReactNode;
  right?: ReactNode;
}) => (
  <Box color="subtle" paddingX="md" paddingY="sm">
    <Inline gap="md" align="center" justify="between" wrap>
      <Inline gap="sm" align="baseline" wrap>
        <Text variant="overline" muted>{title}</Text>
        {sub != null && (
          <Text variant="caption" muted style={MONO}>
            {sub}
          </Text>
        )}
      </Inline>
      {right != null && (
        <Inline gap="xs" align="center" wrap>
          {right}
        </Inline>
      )}
    </Inline>
  </Box>
);

// flush 본문 영역 — 기본 md padding. 표/리스트는 pad="none".
export const Pad = ({
  children,
  pad = "md",
}: {
  children: ReactNode;
  pad?: "none" | "sm" | "md" | "lg";
}) => <Box padding={pad === "none" ? undefined : pad}>{children}</Box>;

// 가로 hairline (섹션 사이). 세로는 <Divider orientation="vertical" />.
export const Rule = () => <Divider />;
