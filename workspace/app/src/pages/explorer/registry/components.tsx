// Components registry entries (19). overlay/stateful 은 interactiveOnly.

import { useState, type ReactElement } from "react";

import {
  AreaChart,
  BarChart,
  Box,
  Button,
  CodeBlock,
  CommandPalette,
  DataTable,
  Dock,
  DonutChart,
  Drawer,
  FilterPanel,
  Form,
  LineChart,
  LoadingOverlay,
  Modal,
  Navbar,
  NotificationCenter,
  Plot,
  Sidebar,
  Stack,
  Table,
  TableOfContents,
  Text,
  TextField,
} from "@studio-baeks/studio-ui";

import type { ComponentEntry } from "./types";

const ROWS = [
  { id: "1", name: "Acme", plan: "Pro", events: 4823 },
  { id: "2", name: "Globex", plan: "Starter", events: 287 },
  { id: "3", name: "Initech", plan: "Enterprise", events: 12483 },
];

const ModalDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="sm">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open modal
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Modal title">
        <Modal.Body>
          <Text variant="body">Modal body content.</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button color="stone" variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button color="primary" onClick={() => setOpen(false)}>
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </Stack>
  );
};

const DrawerDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="sm">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open drawer
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side="right"
        title="Drawer"
      >
        <Drawer.Body>
          <Text variant="body">Drawer content.</Text>
        </Drawer.Body>
      </Drawer>
    </Stack>
  );
};

const CommandPaletteDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="sm">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open palette (⌘K)
      </Button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={[
          {
            id: "a",
            label: "Go to Dashboard",
            group: "Navigate",
            onSelect: () => setOpen(false),
          },
          {
            id: "b",
            label: "Settings",
            group: "Account",
            onSelect: () => setOpen(false),
          },
        ]}
      />
    </Stack>
  );
};

const LoadingOverlayDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="sm">
      <Button color="primary" onClick={() => setOpen((o) => !o)}>
        {open ? "Hide overlay" : "Show overlay"}
      </Button>
      <Box
        style={{ position: "relative", minHeight: "8rem", width: "20rem" }}
        color="subtle"
        variant="solid"
        radius="md"
      >
        <LoadingOverlay open={open} message="Loading…" />
      </Box>
    </Stack>
  );
};

const NotificationCenterDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="sm">
      <Button color="primary" onClick={() => setOpen(true)}>
        Open notifications
      </Button>
      <NotificationCenter
        open={open}
        onClose={() => setOpen(false)}
        notifications={[
          {
            id: "1",
            title: "New signup",
            description: "Acme joined Pro.",
            time: "2m",
            unread: true,
          },
          {
            id: "2",
            title: "Sync done",
            description: "Pipeline finished.",
            time: "1h",
          },
        ]}
      />
    </Stack>
  );
};

const FormDemo = () => (
  <Box style={{ width: "20rem" }}>
    <Form onSubmit={() => {}}>
      <Form.Field>
        <TextField label="Name" placeholder="Jane Doe" />
      </Form.Field>
      <Form.Field>
        <TextField label="Email" placeholder="jane@example.com" />
      </Form.Field>
      <Button color="primary" type="submit">
        Submit
      </Button>
    </Form>
  </Box>
);

// ── Charts & graph 샘플 데모 ──
const CAT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const S1 = [12, 18, 9, 24, 16, 30, 22, 28];
const S2 = [8, 14, 20, 12, 26, 18, 24, 30];

const ChartBox = ({ children }: { children: ReactElement }) => (
  <Box style={{ width: "44rem", maxWidth: "100%" }}>{children}</Box>
);

const LineChartDemo = () => (
  <ChartBox>
    <LineChart
      size="md"
      showDots
      showLegend
      categories={CAT}
      series={[
        { label: "방문", data: S1 },
        { label: "가입", color: "sage", data: S2 },
      ]}
    />
  </ChartBox>
);

const AreaChartDemo = () => (
  <ChartBox>
    <AreaChart
      size="md"
      showLegend
      categories={CAT}
      series={[{ label: "매출", color: "sky", data: S1 }]}
    />
  </ChartBox>
);

const BarChartDemo = () => (
  <ChartBox>
    <BarChart
      size="md"
      showLegend
      categories={CAT}
      series={[
        { label: "A", data: S1 },
        { label: "B", color: "mustard", data: S2 },
      ]}
    />
  </ChartBox>
);

const DonutChartDemo = () => (
  <ChartBox>
    <DonutChart
      size="md"
      showLegend
      center="1.2k"
      segments={[
        { label: "Free", value: 35, color: "stone" },
        { label: "Pro", value: 28, color: "primary" },
        { label: "Scale", value: 22, color: "sky" },
        { label: "Enterprise", value: 15, color: "sage" },
      ]}
    />
  </ChartBox>
);

const PlotDemo = () => (
  <ChartBox>
    <Plot
      size="md"
      xDomain={[-6, 6]}
      showLegend
      functions={[
        { label: "sin x", color: "primary", fn: (x) => Math.sin(x) },
        { label: "x²/12", color: "sky", fn: (x) => (x * x) / 12 },
      ]}
      points={[
        { x: 0, y: 0, color: "rust" },
        { x: 3.14, y: 0, color: "rust" },
      ]}
    />
  </ChartBox>
);

const ic = (
  id: string,
  name: string,
  blurb: string,
  Demo: () => ReactElement,
): ComponentEntry => ({
  kind: "component",
  id,
  name,
  layer: "Components",
  component: Demo,
  blurb,
  interactiveOnly: true,
  render: () => <Demo />,
});

export const componentEntries: ComponentEntry[] = [
  {
    kind: "component",
    id: "table",
    name: "Table",
    layer: "Components",
    component: Table,
    blurb: "기본 테이블 (compound).",
    render: () => (
      <Table>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Plan</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {ROWS.map((r) => (
            <Table.Row key={r.id}>
              <Table.Cell>{r.name}</Table.Cell>
              <Table.Cell>{r.plan}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    ),
  },
  {
    kind: "component",
    id: "data-table",
    name: "DataTable",
    layer: "Components",
    component: DataTable,
    blurb: "정렬·선택·페이지 데이터 테이블.",
    render: () => (
      <DataTable
        data={ROWS}
        rowKey={(r) => r.id}
        columns={[
          { key: "name", header: "Name", sortable: true },
          { key: "plan", header: "Plan" },
          { key: "events", header: "Events", align: "right", sortable: true },
        ]}
      />
    ),
  },
  {
    kind: "component",
    id: "navbar",
    name: "Navbar",
    layer: "Components",
    component: Navbar,
    blurb: "상단 nav bar. items data API.",
    render: () => (
      <Navbar
        brand={<Text variant="h4">Brand</Text>}
        items={[
          { id: "a", label: "Home" },
          { id: "b", label: "Docs" },
          { id: "c", label: "Pricing" },
        ]}
        active="a"
      />
    ),
  },
  {
    kind: "component",
    id: "sidebar",
    name: "Sidebar",
    layer: "Components",
    component: Sidebar,
    blurb: "사이드바 nav 컨테이너 (compound).",
    render: () => (
      <Box style={{ width: "16rem" }}>
        <Sidebar>
          <Sidebar.Section title="Workspace">
            <Text variant="body">Overview</Text>
            <Text variant="body">Customers</Text>
          </Sidebar.Section>
        </Sidebar>
      </Box>
    ),
  },
  {
    kind: "component",
    id: "code-block",
    name: "CodeBlock",
    layer: "Components",
    component: CodeBlock,
    blurb: "코드 블록 — 줄번호 + 복사.",
    render: () => (
      <CodeBlock
        language="tsx"
        code={'import { Button } from "@studio-baeks/studio-ui";\n\n<Button color="primary">Save</Button>'}
      />
    ),
  },
  {
    kind: "component",
    id: "table-of-contents",
    name: "TableOfContents",
    layer: "Components",
    component: TableOfContents,
    blurb: "목차 생성.",
    render: () => (
      <Box style={{ width: "16rem" }}>
        <TableOfContents
          items={[
            { id: "a", label: "Overview" },
            { id: "b", label: "Install", level: 3 },
            { id: "c", label: "Usage" },
          ]}
        />
      </Box>
    ),
  },
  {
    kind: "component",
    id: "filter-panel",
    name: "FilterPanel",
    layer: "Components",
    component: FilterPanel,
    blurb: "필터 UI.",
    render: () => (
      <Box style={{ width: "16rem" }}>
        <FilterPanel title="Filters" onApply={() => {}} onReset={() => {}}>
          <Text variant="body">Filter content</Text>
        </FilterPanel>
      </Box>
    ),
  },
  {
    kind: "component",
    id: "dock",
    name: "Dock",
    layer: "Components",
    component: Dock,
    blurb: "플로팅 dock (모바일 하단 탭).",
    interactiveOnly: true,
    render: () => (
      <Box
        style={{ position: "relative", height: "8rem", width: "20rem" }}
        color="subtle"
        variant="solid"
        radius="md"
      >
        <Dock
          floating="absolute"
          active="a"
          items={[
            { id: "a", label: "Home", icon: <Text variant="body">⌂</Text> },
            { id: "b", label: "Feed", icon: <Text variant="body">≣</Text> },
            { id: "c", label: "Profile", icon: <Text variant="body">○</Text> },
          ]}
        />
      </Box>
    ),
  },
  ic("modal", "Modal", "다이얼로그 오버레이.", ModalDemo),
  ic("drawer", "Drawer", "사이드 패널.", DrawerDemo),
  ic(
    "command-palette",
    "CommandPalette",
    "커맨드 · 검색 팔레트.",
    CommandPaletteDemo,
  ),
  ic("loading-overlay", "LoadingOverlay", "전체 로딩 오버레이.", LoadingOverlayDemo),
  ic(
    "notification-center",
    "NotificationCenter",
    "알림 허브.",
    NotificationCenterDemo,
  ),
  ic("form", "Form", "폼 래퍼 (compound).", FormDemo),
  ic("line-chart", "LineChart", "다중 시리즈 꺾은선 (zero-dep SVG).", LineChartDemo),
  ic("area-chart", "AreaChart", "면적 차트.", AreaChartDemo),
  ic("bar-chart", "BarChart", "카테고리 그룹 막대.", BarChartDemo),
  ic("donut-chart", "DonutChart", "비율 도넛 + 중앙 슬롯.", DonutChartDemo),
  ic(
    "plot",
    "Plot",
    "Cartesian 좌표 그래프 (수학·물리: y=f(x)·series·points).",
    PlotDemo,
  ),
];
