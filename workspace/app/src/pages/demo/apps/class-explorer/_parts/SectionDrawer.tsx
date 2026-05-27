// 분반 상세 — Drawer.Body 본문.

import {
  Badge,
  Box,
  Button,
  Divider,
  Inline,
  Rating,
  Stack,
  Tag,
  Text,
} from "@studio-baeks/studio-ui";

import type { Section } from "../_data";

const Row = ({ k, v }: { k: string; v: React.ReactNode }) => (
  <Inline gap="md" align="center" justify="between">
    <Text variant="caption" muted>{k}</Text>
    <Text variant="caption" weight="medium">{v}</Text>
  </Inline>
);

export const SectionDetail = ({
  section,
  saved,
  onToggleSave,
}: {
  section: Section;
  saved: boolean;
  onToggleSave: () => void;
}) => {
  const pct = Math.round((section.enrolled / section.capacity) * 100);
  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text variant="h3" as="h3">{section.name}</Text>
        <Text variant="caption" muted>
          {section.code} · {section.dept} · {section.instructor}
        </Text>
      </Stack>

      <Inline gap="xs" wrap align="center">
        <Tag size="xs" color="primary" variant="tonal">{section.level}단계</Tag>
        <Tag size="xs" color="stone" variant="outline">{section.credits}학점</Tag>
        <Tag size="xs" color="stone" variant="outline">{section.modality}</Tag>
        <Rating size="sm" value={Math.round(section.rating)} readOnly aria-label={`평점 ${section.rating}`} />
        <Badge color={section.rating >= 4.5 ? "sage" : "sky"} variant="plain">
          {section.rating.toFixed(1)}
        </Badge>
      </Inline>

      <Divider />

      <Stack gap="sm">
        <Row k="학기" v={section.term} />
        <Row k="정원" v={`${section.enrolled} / ${section.capacity}`} />
        <Row k="여석" v={section.capacity - section.enrolled} />
        <Stack gap="xs">
          <Inline gap="sm" justify="between">
            <Text variant="caption" muted>충원율</Text>
            <Text variant="caption" weight="medium">{pct}%</Text>
          </Inline>
          <Box color="subtle" radius="sm" style={{ height: "0.5rem", overflow: "hidden" }}>
            <Box
              color={pct >= 95 ? "rust" : pct >= 70 ? "mustard" : "sage"}
              variant="solid"
              radius="sm"
              style={{ width: `${pct}%`, height: "100%" }}
            />
          </Box>
        </Stack>
      </Stack>

      <Divider />

      <Stack gap="xs">
        <Button
          color={saved ? "mustard" : "primary"}
          variant={saved ? "outline" : "solid"}
          width="full"
          onClick={onToggleSave}
        >
          {saved ? "북마크 해제" : "북마크에 추가"}
        </Button>
        <Button
          color="stone"
          variant="ghost"
          width="full"
          disabled={section.enrolled >= section.capacity}
        >
          {section.enrolled >= section.capacity ? "정원 마감" : "수강 신청"}
        </Button>
      </Stack>
    </Stack>
  );
};
