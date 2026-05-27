// /demo/class-explorer — 더미 데이터셋 위의 클라이언트 사이드 데이터 뷰어.
// 필터 → 통계 strip · 차트 · 표가 실시간 재계산. 북마크·비교·인사이트 뷰.

import { useMemo, useState } from "react";

import {
  AppFrame,
  Avatar,
  BarChart,
  Button,
  Card,
  Divider,
  Drawer,
  EmptyState,
  Grid,
  IconButton,
  Inline,
  Plot,
  Stack,
  Tag,
  Text,
  type AppFrameNavItem,
  type DataTableSortDir,
} from "@studio-baeks/studio-ui";

import { AccountMenu, DemoBrand } from "../../shared/chrome";
import { SECTIONS, aggregate, type Section } from "./_data";
import { StatStrip } from "./_parts/StatStrip";
import { FiltersBar, EMPTY_FILTERS, type Filters } from "./_parts/FiltersBar";
import { ResultsTable } from "./_parts/ResultsTable";
import { SectionDetail } from "./_parts/SectionDrawer";

type View = "explore" | "saved" | "insights" | "compare";

const LOCAL_NAV: AppFrameNavItem[] = [
  {
    id: "explore",
    label: "탐색",
    group: "데이터",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.65" y2="16.65" />
      </>
    ),
  },
  {
    id: "insights",
    label: "인사이트",
    group: "데이터",
    icon: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
  },
  {
    id: "saved",
    label: "북마크",
    group: "내 정보",
    icon: <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />,
  },
  {
    id: "compare",
    label: "비교",
    group: "내 정보",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="18" />
        <rect x="14" y="3" width="7" height="18" />
      </>
    ),
  },
];

const GLOBAL_NAV: AppFrameNavItem[] = [
  { id: "catalog", label: "수강편람", icon: <rect x="3" y="3" width="18" height="18" rx="2" /> },
  { id: "grades", label: "성적", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></> },
];

export const ClassExplorerApp = () => {
  const [view, setView] = useState<View>("explore");
  const [globalActive, setGlobalActive] = useState("catalog");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sortBy, setSortBy] = useState("rating");
  const [sortDir, setSortDir] = useState<DataTableSortDir>("desc");
  const [page, setPage] = useState(1);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [drawer, setDrawer] = useState<Section | null>(null);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const rows = SECTIONS.filter((s) => {
      if (filters.dept !== "all" && s.dept !== filters.dept) return false;
      if (filters.level !== "all" && String(s.level) !== filters.level) return false;
      if (filters.modality !== "all" && s.modality !== filters.modality) return false;
      if (s.rating < filters.minRating) return false;
      if (filters.openOnly && s.enrolled >= s.capacity) return false;
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !s.code.toLowerCase().includes(q) &&
        !s.instructor.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
    rows.sort((a, b) => {
      const av = a[sortBy as keyof Section];
      const bv = b[sortBy as keyof Section];
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [filters, sortBy, sortDir]);

  const agg = useMemo(() => aggregate(filtered), [filtered]);
  const savedRows = useMemo(
    () => SECTIONS.filter((s) => saved.has(s.id)),
    [saved],
  );

  const toggleSave = (id: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const sortProps = {
    sortBy,
    sortDir,
    onSort: (k: string, d: DataTableSortDir) => {
      setSortBy(k);
      setSortDir(d);
    },
    page,
    onPage: setPage,
    saved,
    onToggleSave: toggleSave,
    onOpen: setDrawer,
  };

  const renderView = () => {
    if (view === "explore") {
      return (
        <Stack gap="md">
          <Stack gap="xs">
            <Text variant="overline" muted>데이터셋</Text>
            <Text variant="h2" as="h1">2026 분반 탐색기</Text>
            <Text variant="caption" muted>
              {SECTIONS.length}개 분반 · 필터를 바꾸면 통계가 즉시 재계산됩니다.
            </Text>
          </Stack>
          <FiltersBar
            value={filters}
            onChange={(f) => {
              setFilters(f);
              setPage(1);
            }}
            onReset={() => {
              setFilters(EMPTY_FILTERS);
              setPage(1);
            }}
          />
          <StatStrip a={agg} />
          <ResultsTable rows={filtered} {...sortProps} />
        </Stack>
      );
    }

    if (view === "insights") {
      return (
        <Stack gap="md">
          <Stack gap="xs">
            <Text variant="overline" muted>인사이트</Text>
            <Text variant="h2" as="h1">집계 시각화</Text>
            <Text variant="caption" muted>현재 필터 기준 · {agg.count}개 분반</Text>
          </Stack>
          <StatStrip a={agg} />
          <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="sm" rowGap="sm">
            <Card padding="sm">
              <Stack gap="sm">
                <Text variant="h4" as="h3">학과별 수강 인원</Text>
                <BarChart
                  size="md"
                  categories={agg.byDept.map((d) => d.label)}
                  series={[{ label: "수강 인원", data: agg.byDept.map((d) => d.value) }]}
                />
              </Stack>
            </Card>
            <Card padding="sm">
              <Stack gap="sm">
                <Text variant="h4" as="h3">평점 분포</Text>
                <BarChart
                  size="md"
                  categories={agg.ratingHist.map((d) => d.label)}
                  series={[{ label: "분반 수", color: "sage", data: agg.ratingHist.map((d) => d.value) }]}
                />
              </Stack>
            </Card>
          </Grid>
          <Card padding="sm">
            <Stack gap="sm">
              <Inline gap="sm" align="center" justify="between">
                <Text variant="h4" as="h3">평점 정규분포 추정</Text>
                <Text variant="caption" muted>μ={agg.avgRating.toFixed(2)} · Cartesian</Text>
              </Inline>
              <Plot
                size="md"
                xDomain={[3, 5]}
                functions={[
                  {
                    label: "Gaussian",
                    color: "primary",
                    fn: (x) => {
                      const mu = agg.avgRating;
                      const sigma = 0.42;
                      return (
                        (agg.count / (sigma * Math.sqrt(2 * Math.PI))) *
                        Math.exp(-0.5 * ((x - mu) / sigma) ** 2) *
                        0.5
                      );
                    },
                  },
                ]}
                points={agg.ratingHist.map((b, i) => ({
                  x: [3.3, 3.75, 4.25, 4.65, 4.9][i] ?? 4,
                  y: b.value,
                  color: "sage",
                }))}
                showLegend
              />
            </Stack>
          </Card>
        </Stack>
      );
    }

    if (view === "saved") {
      return (
        <Stack gap="md">
          <Stack gap="xs">
            <Text variant="overline" muted>북마크</Text>
            <Text variant="h2" as="h1">저장한 분반</Text>
            <Text variant="caption" muted>{savedRows.length}개</Text>
          </Stack>
          {savedRows.length === 0 ? (
            <Card padding="lg">
              <EmptyState
                title="아직 북마크가 없습니다"
                description="탐색에서 별 아이콘으로 분반을 저장하세요."
                action={
                  <Button color="primary" size="sm" onClick={() => setView("explore")}>
                    탐색으로
                  </Button>
                }
              />
            </Card>
          ) : (
            <ResultsTable rows={savedRows} {...sortProps} />
          )}
        </Stack>
      );
    }

    // compare
    return (
      <Stack gap="md">
        <Stack gap="xs">
          <Text variant="overline" muted>비교</Text>
          <Text variant="h2" as="h1">분반 나란히 보기</Text>
          <Text variant="caption" muted>북마크한 분반 중 최대 3개</Text>
        </Stack>
        {savedRows.length === 0 ? (
          <Card padding="lg">
            <EmptyState
              title="비교할 분반이 없습니다"
              description="먼저 분반을 북마크하세요."
              action={
                <Button color="primary" onClick={() => setView("explore")}>
                  탐색으로
                </Button>
              }
            />
          </Card>
        ) : (
          <Grid columns={{ mobile: 1, tablet: 3 }} columnGap="sm" rowGap="sm">
            {savedRows.slice(0, 3).map((s) => (
              <Card key={s.id} padding="sm">
                <Stack gap="sm">
                  <Stack gap="xs">
                    <Text variant="body" weight="semibold">{s.name}</Text>
                    <Text variant="caption" muted>{s.code} · {s.instructor}</Text>
                  </Stack>
                  <Divider />
                  <Inline gap="sm" justify="between">
                    <Text variant="caption" muted>평점</Text>
                    <Text variant="caption" weight="medium">★ {s.rating.toFixed(1)}</Text>
                  </Inline>
                  <Inline gap="sm" justify="between">
                    <Text variant="caption" muted>충원</Text>
                    <Text variant="caption" weight="medium">{s.enrolled}/{s.capacity}</Text>
                  </Inline>
                  <Inline gap="sm" justify="between">
                    <Text variant="caption" muted>형태</Text>
                    <Tag size="xs" color="stone" variant="outline">{s.modality}</Tag>
                  </Inline>
                  <Button color="stone" variant="ghost" size="sm" onClick={() => toggleSave(s.id)}>
                    비교에서 제거
                  </Button>
                </Stack>
              </Card>
            ))}
          </Grid>
        )}
      </Stack>
    );
  };

  return (
    <>
      <AppFrame
        brand={<DemoBrand label="Class Explorer" />}
        brandNav
        header={
          <Inline gap="sm" align="center">
            <Tag size="xs" color="primary" variant="tonal">
              {saved.size} 북마크
            </Tag>
            <IconButton
              color="stone"
              variant="ghost"
              size="md"
              aria-label="탐색으로"
              onClick={() => setView("explore")}
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.65" y2="16.65" />
            </IconButton>
          </Inline>
        }
        account={{
          trigger: <Avatar size="md">백</Avatar>,
          menu: <AccountMenu name="백재원" email="25-059@ksa.hs.kr" />,
        }}
        local={{ items: LOCAL_NAV, active: view, onChange: (id) => setView(id as View) }}
        global={{ items: GLOBAL_NAV, active: globalActive, onChange: setGlobalActive }}
      >
        {renderView()}
      </AppFrame>

      <Drawer
        open={drawer !== null}
        onClose={() => setDrawer(null)}
        side="right"
      >
        <Drawer.Body>
          {drawer && (
            <SectionDetail
              section={drawer}
              saved={saved.has(drawer.id)}
              onToggleSave={() => toggleSave(drawer.id)}
            />
          )}
        </Drawer.Body>
      </Drawer>
    </>
  );
};
