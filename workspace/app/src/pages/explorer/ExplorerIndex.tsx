// ExplorerIndex — /playground 랜딩. 레이어별 아코디언 + 라이브 프리뷰 타일.
// 각 항목을 실제로 한 번 렌더해 보여준다 (정적 리스트 아님). 클릭 → 상세.

import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import {
  Accordion,
  Box,
  Button,
  Grid,
  Icon,
  Inline,
  Stack,
  Text,
  tokens,
} from "@studio-baeks/studio-ui";

import { ENTRIES } from "./registry";
import type { Entry, Layer } from "./registry/types";

// "Go Play" 목적지 — Color (Foundations 첫 자리).
const PLAY_TARGET =
  ENTRIES.find((e) => e.id === "color")?.id ?? ENTRIES[0]?.id ?? "color";

const LAYERS: Layer[] = [
  "Foundations",
  "Primitives",
  "Atoms",
  "Molecules",
  "Components",
  "Templates",
];

const LAYER_BLURB: Record<Layer, string> = {
  Foundations: "토큰 — 색 · 모양 · 텍스트 · 모션 · z-index 시각화.",
  Primitives: "raw HTML 을 렌더하는 유일한 레이어.",
  Atoms: "단일 인터랙션 · 표시 단위.",
  Molecules: "Primitive + Atom 합성.",
  Components: "복잡한 상태를 소유하는 합성.",
  Templates: "*Frame 아키타입 — 레이아웃 전용.",
};

const renderPreview = (entry: Entry): ReactNode => {
  try {
    if (entry.kind === "foundation") return entry.render();
    if (entry.render) return entry.render(entry.baseProps ?? {});
    const C = entry.component;
    return <C {...(entry.baseProps ?? {})} />;
  } catch {
    return (
      <Text variant="caption" muted>
        preview 없음
      </Text>
    );
  }
};

// 크롭 — 기본은 중앙 클로즈업 (작은 단일 요소가 휑하지 않게). 내용이 빽빽한
// dense foundation(shape·motion·z-index)만 좌상단 포스터 크롭.
// crop 은 *의도적으로 비-시스템* (토큰 facet 화 = knob 증식 → 최소 선택 역행.
// theory: layout.md "비-시스템 · 페이지 크롭 합성"). 치수·scale·mask 는
// 이 모듈 한 곳에만 정의 — 매직넘버 산재 없음.
const TILE_STAGE_H = "9.5rem"; // 타일 미리보기 stage 높이 (크롭 창)
const POSTER_CROP = new Set(["text", "shape", "motion", "z-index"]);

const centerStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  pointerEvents: "none",
  transform: "scale(1.35)",
  transformOrigin: "center",
  WebkitMaskImage:
    "radial-gradient(80% 75% at 50% 48%, #000 60%, transparent 100%)",
  maskImage:
    "radial-gradient(80% 75% at 50% 48%, #000 60%, transparent 100%)",
};

const posterStyle: CSSProperties = {
  position: "absolute",
  top: tokens.shapes.padding.lg.layout,
  left: tokens.shapes.padding.lg.layout,
  right: 0,
  bottom: 0,
  pointerEvents: "none",
  transform: "scale(1.04)",
  transformOrigin: "top left",
  WebkitMaskImage:
    "radial-gradient(135% 135% at 0% 0%, #000 60%, transparent 100%)",
  maskImage:
    "radial-gradient(135% 135% at 0% 0%, #000 60%, transparent 100%)",
};

// preview 가 실제 컴포넌트(Button 등)를 렌더하므로 root 는 button 이 될 수 없다
// (button-in-button 위반). div + role=button 으로 a11y 만 유지.
const Tile = ({ entry, onOpen }: { entry: Entry; onOpen: () => void }) => (
  <Box
    as="div"
    role="button"
    tabIndex={0}
    onClick={onOpen}
    onKeyDown={(e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    }}
    className="studio-ui-is-interactive"
    width="full"
    style={{
      display: "block",
      textAlign: "left",
      padding: 0,
      cursor: "pointer",
      background: tokens.color.surface.elevated,
      border: `1px solid ${tokens.color.semantic.border}`,
      borderRadius: tokens.shapes.radius.layout.md,
      overflow: "hidden",
      transition: `border-color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
    }}
  >
    <Box
      texture="dots"
      style={{
        position: "relative",
        height: TILE_STAGE_H,
        overflow: "hidden",
      }}
    >
      {/* dense foundation = 좌상단 포스터 · 그 외 = 중앙 클로즈업 */}
      <Box style={POSTER_CROP.has(entry.id) ? posterStyle : centerStyle}>
        {renderPreview(entry)}
      </Box>
    </Box>
    <Inline
      gap="sm"
      align="center"
      justify="between"
      style={{ padding: tokens.shapes.padding.md.layout }}
    >
      <Text variant="body" weight="semibold">
        {entry.name}
      </Text>
      <Text variant="caption" muted style={{ fontFamily: tokens.font.mono }}>
        {entry.id}
      </Text>
    </Inline>
  </Box>
);

export const ExplorerIndex = () => {
  const navigate = useNavigate();

  return (
    <Stack gap="xl">
      <Stack gap="sm">
        <Text variant="overline" muted>
          Studio UI · Specimen
        </Text>
        <Text variant="display" as="h1">
          Playground
        </Text>
        <Box measure="lg">
          <Text variant="lead" muted>
            모든 layer 를 한 자리에서. 레이어를 펼쳐 각 항목의 라이브 미리보기를
            보고, 클릭하면 변형 전수 · swatch 기반 props 편집 · 복사용 코드로
            들어갑니다.
          </Text>
        </Box>
        <Box>
          <Button
            color="primary"
            size="lg"
            onClick={() => navigate(`/playground/${PLAY_TARGET}`)}
            rightIcon={
              <Icon size="sm">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </Icon>
            }
          >
            Go Play
          </Button>
        </Box>
      </Stack>

      <Accordion defaultValue={["Atoms"]}>
        {LAYERS.map((layer) => {
          const items = ENTRIES.filter((e) => e.layer === layer);
          if (items.length === 0) return null;
          return (
            <Accordion.Item
              key={layer}
              id={layer}
              title={
                <Inline gap="sm" align="baseline" wrap>
                  <Text variant="h3" as="span">
                    {layer}
                  </Text>
                  <Text variant="caption" muted>
                    {items.length} · {LAYER_BLURB[layer]}
                  </Text>
                </Inline>
              }
            >
              <Box paddingY="md">
                <Grid
                  columns={{ mobile: 1, tablet: 2, desktop: 3 }}
                  rowGap="md"
                  columnGap="md"
                >
                  {items.map((e) => (
                    <Tile
                      key={e.id}
                      entry={e}
                      onOpen={() => navigate(`/playground/${e.id}`)}
                    />
                  ))}
                </Grid>
              </Box>
            </Accordion.Item>
          );
        })}
      </Accordion>
    </Stack>
  );
};
