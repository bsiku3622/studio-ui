// 필터 컨트롤 — 변경 즉시 App 의 상태를 갱신, 통계/차트/표가 실시간 재계산.

import {
  Box,
  Button,
  Card,
  Inline,
  SearchInput,
  Select,
  Slider,
  Stack,
  Switch,
  Text,
} from "@studio-baeks/studio-ui";

import { DEPT_NAMES } from "../_data";

export type Filters = {
  q: string;
  dept: string;
  level: string;
  modality: string;
  minRating: number;
  openOnly: boolean;
};

export const EMPTY_FILTERS: Filters = {
  q: "",
  dept: "all",
  level: "all",
  modality: "all",
  minRating: 0,
  openOnly: false,
};

export const FiltersBar = ({
  value,
  onChange,
  onReset,
}: {
  value: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
}) => {
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <Card padding="sm">
      <Stack gap="sm">
        <Inline gap="sm" align="center" wrap>
          <Box grow minWidth="lg">
            <SearchInput
              size="sm"
              value={value.q}
              onValueChange={(v) => set("q", v)}
              placeholder="과목명 · 학수번호 · 교수 검색"
            />
          </Box>
          <Select
            size="sm"
            value={value.dept}
            onValueChange={(v) => set("dept", v)}
            options={[
              { value: "all", label: "모든 학과" },
              ...DEPT_NAMES.map((d) => ({ value: d, label: d })),
            ]}
          />
          <Select
            size="sm"
            value={value.level}
            onValueChange={(v) => set("level", v)}
            options={[
              { value: "all", label: "모든 수준" },
              { value: "100", label: "100단계" },
              { value: "200", label: "200단계" },
              { value: "300", label: "300단계" },
              { value: "400", label: "400단계" },
            ]}
          />
          <Select
            size="sm"
            value={value.modality}
            onValueChange={(v) => set("modality", v)}
            options={[
              { value: "all", label: "모든 형태" },
              { value: "대면", label: "대면" },
              { value: "온라인", label: "온라인" },
              { value: "혼합", label: "혼합" },
            ]}
          />
          <Button color="stone" variant="ghost" size="sm" onClick={onReset}>
            초기화
          </Button>
        </Inline>

        <Inline gap="lg" align="center" wrap>
          <Inline gap="sm" align="center">
            <Text variant="caption" muted>
              최소 평점
            </Text>
            <Box width="md">
              <Slider
                min={0}
                max={5}
                step={0.1}
                value={value.minRating}
                onChange={(e) =>
                  set("minRating", Number((e.target as HTMLInputElement).value))
                }
              />
            </Box>
            <Text variant="caption" weight="medium">
              {value.minRating.toFixed(1)}
            </Text>
          </Inline>
          <Switch
            checked={value.openOnly}
            onChange={(e) =>
              set("openOnly", (e.target as HTMLInputElement).checked)
            }
          >
            여석 있는 분반만
          </Switch>
        </Inline>
      </Stack>
    </Card>
  );
};
