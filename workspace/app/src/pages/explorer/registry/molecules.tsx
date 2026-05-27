// Molecules registry entries (22). overlay/stateful 은 interactiveOnly.

import { useState, type ReactElement } from "react";

import {
  Accordion,
  AlertBanner,
  Box,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  CheckboxGroup,
  DatePicker,
  Dropdown,
  EmptyState,
  FileUpload,
  Icon,
  Menu,
  MultiSelect,
  Pagination,
  Popover,
  Radio,
  RadioGroup,
  SearchInput,
  Select,
  Stack,
  StatCard,
  Tabs,
  Text,
  TextField,
  Toast,
  Tooltip,
} from "@studio-baeks/studio-ui";

import { colorComponent } from "./presets";
import type { ComponentEntry } from "./types";

const OPTIONS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

const PaginationDemo = () => {
  const [page, setPage] = useState(1);
  return (
    <Pagination page={page} pageCount={5} onPageChange={setPage} />
  );
};

const TabsDemo = () => {
  const [v, setV] = useState("a");
  return (
    <Tabs value={v} onValueChange={setV}>
      <Tabs.List>
        <Tabs.Trigger value="a">Overview</Tabs.Trigger>
        <Tabs.Trigger value="b">Activity</Tabs.Trigger>
        <Tabs.Trigger value="c">Settings</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="a">
        <Text variant="body">Overview panel</Text>
      </Tabs.Panel>
      <Tabs.Panel value="b">
        <Text variant="body">Activity panel</Text>
      </Tabs.Panel>
      <Tabs.Panel value="c">
        <Text variant="body">Settings panel</Text>
      </Tabs.Panel>
    </Tabs>
  );
};

const AccordionDemo = () => (
  <Accordion defaultValue={["1"]}>
    <Accordion.Item id="1" title="What is Studio UI?">
      <Text variant="body">Modern Editorial &amp; Quiet Cream 디자인 시스템입니다.</Text>
    </Accordion.Item>
    <Accordion.Item id="2" title="How do I install?">
      <Text variant="body">pnpm add studio-ui</Text>
    </Accordion.Item>
  </Accordion>
);

const SelectDemo = () => {
  const [v, setV] = useState<string>();
  return (
    <Box style={{ width: "16rem" }}>
      <Select
        value={v}
        onValueChange={setV}
        options={OPTIONS}
        placeholder="Pick a fruit"
      />
    </Box>
  );
};

const MultiSelectDemo = () => {
  const [v, setV] = useState<string[]>([]);
  return (
    <Box style={{ width: "16rem" }}>
      <MultiSelect
        value={v}
        onValueChange={setV}
        options={OPTIONS}
        placeholder="Pick fruits"
      />
    </Box>
  );
};

const SearchInputDemo = () => {
  const [v, setV] = useState("");
  return (
    <Box style={{ width: "18rem" }}>
      <SearchInput value={v} onValueChange={setV} placeholder="Search…" />
    </Box>
  );
};

const RadioGroupDemo = () => {
  const [v, setV] = useState("a");
  return (
    <RadioGroup name="demo" value={v} onValueChange={setV}>
      <Radio value="a">Option A</Radio>
      <Radio value="b">Option B</Radio>
    </RadioGroup>
  );
};

const CheckboxGroupDemo = () => {
  const [v, setV] = useState<string[]>(["apple"]);
  return (
    <CheckboxGroup
      label="과일"
      value={v}
      onValueChange={setV}
      options={OPTIONS}
    />
  );
};

const FileUploadDemo = () => {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <Box style={{ width: "24rem" }}>
      <FileUpload
        files={files}
        onFilesChange={setFiles}
        multiple
        label="첨부"
        hint="PNG · SVG · 클릭하거나 끌어다 놓기"
      />
    </Box>
  );
};

const PopoverDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger>
        <Button color="primary">Open popover</Button>
      </Popover.Trigger>
      <Popover.Content>
        <Box padding="md">
          <Text variant="body">Popover content</Text>
        </Box>
      </Popover.Content>
    </Popover.Root>
  );
};

const DropdownDemo = () => (
  <Dropdown trigger="Actions">
    <Menu.Item>Edit</Menu.Item>
    <Menu.Item>Duplicate</Menu.Item>
    <Menu.Item>Delete</Menu.Item>
  </Dropdown>
);

const ToastDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="sm">
      <Button color="primary" onClick={() => setOpen(true)}>
        Show toast
      </Button>
      {open && (
        <Toast.Region>
          <Toast
            open={open}
            onClose={() => setOpen(false)}
            status="success"
            title="Saved"
            description="Your changes are saved."
          />
        </Toast.Region>
      )}
    </Stack>
  );
};

const interactive = (
  id: string,
  name: string,
  blurb: string,
  Demo: () => ReactElement,
): ComponentEntry => ({
  kind: "component",
  id,
  name,
  layer: "Molecules",
  component: Demo,
  blurb,
  interactiveOnly: true,
  render: () => <Demo />,
});

export const moleculeEntries: ComponentEntry[] = [
  colorComponent({
    id: "card",
    name: "Card",
    layer: "Molecules",
    component: Card,
    children: "Card content",
    blurb: "elevated surface. padding · elevation · radius.",
  }),
  {
    kind: "component",
    id: "stat-card",
    name: "StatCard",
    layer: "Molecules",
    component: StatCard,
    blurb: "통계 카드 — label · value · delta · trend.",
    baseProps: {
      label: "Active users",
      value: "12,438",
      delta: "+12.4%",
      trend: "up",
    },
    render: (p) => (
      <Box style={{ width: "16rem" }}>
        <StatCard {...(p as Parameters<typeof StatCard>[0])} />
      </Box>
    ),
  },
  {
    kind: "component",
    id: "alert-banner",
    name: "AlertBanner",
    layer: "Molecules",
    component: AlertBanner,
    blurb: "상태 알림 배너.",
    baseProps: {
      status: "info",
      title: "Heads up",
      children: "This is an informational message.",
    },
    axes: [
      {
        prop: "status",
        values: (["error", "warning", "success", "info"] as const).map(
          (s) => ({ value: s, label: s }),
        ),
      },
    ],
  },
  {
    kind: "component",
    id: "text-field",
    name: "TextField",
    layer: "Molecules",
    component: TextField,
    blurb: "label + helper + input 합성.",
    baseProps: {
      label: "Email",
      helper: "We never share your email.",
      placeholder: "you@example.com",
    },
    render: (p) => (
      <Box style={{ width: "18rem" }}>
        <TextField {...(p as Parameters<typeof TextField>[0])} />
      </Box>
    ),
  },
  {
    kind: "component",
    id: "breadcrumb",
    name: "Breadcrumb",
    layer: "Molecules",
    component: Breadcrumb,
    blurb: "경로 내비게이션.",
    render: () => (
      <Breadcrumb
        items={[
          { label: "Home", href: "#" },
          { label: "Library", href: "#" },
          { label: "Data", current: true },
        ]}
      />
    ),
  },
  {
    kind: "component",
    id: "empty-state",
    name: "EmptyState",
    layer: "Molecules",
    component: EmptyState,
    blurb: "빈 상태 placeholder.",
    render: () => (
      <EmptyState
        icon={
          <Icon size="lg">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </Icon>
        }
        title="No results"
        description="검색 결과가 없습니다."
        action={
          <Button color="primary" size="sm">
            Reset
          </Button>
        }
      />
    ),
  },
  {
    kind: "component",
    id: "tooltip",
    name: "Tooltip",
    layer: "Molecules",
    component: Tooltip,
    blurb: "hover 툴팁.",
    interactiveOnly: true,
    render: () => (
      <Tooltip content="Tooltip text" side="top">
        <Button color="stone" variant="outline">
          Hover me
        </Button>
      </Tooltip>
    ),
  },
  {
    kind: "component",
    id: "calendar",
    name: "Calendar",
    layer: "Molecules",
    component: Calendar,
    blurb: "날짜 선택 캘린더.",
    interactiveOnly: true,
    render: () => <Calendar />,
  },
  {
    kind: "component",
    id: "date-picker",
    name: "DatePicker",
    layer: "Molecules",
    component: DatePicker,
    blurb: "날짜 선택 위젯.",
    interactiveOnly: true,
    render: () => (
      <Box style={{ width: "16rem" }}>
        <DatePicker />
      </Box>
    ),
  },
  interactive("pagination", "Pagination", "페이지네이션.", PaginationDemo),
  interactive("tabs", "Tabs", "탭 인터페이스 (compound).", TabsDemo),
  interactive("accordion", "Accordion", "접이식 아코디언.", AccordionDemo),
  interactive("select", "Select", "단일 선택 드롭다운.", SelectDemo),
  interactive(
    "multi-select",
    "MultiSelect",
    "다중 선택 드롭다운.",
    MultiSelectDemo,
  ),
  interactive("search-input", "SearchInput", "검색 입력.", SearchInputDemo),
  interactive("radio-group", "RadioGroup", "라디오 그룹.", RadioGroupDemo),
  interactive(
    "checkbox-group",
    "CheckboxGroup",
    "다중선택 체크박스 그룹 (RadioGroup 의 multi 짝).",
    CheckboxGroupDemo,
  ),
  interactive(
    "file-upload",
    "FileUpload",
    "controlled dropzone — 파일 상태는 소비자 소유.",
    FileUploadDemo,
  ),
  interactive("popover", "Popover", "플로팅 popover.", PopoverDemo),
  interactive("dropdown", "Dropdown", "드롭다운 메뉴.", DropdownDemo),
  interactive("menu", "Menu", "메뉴 (Dropdown 의 속).", DropdownDemo),
  interactive("toast", "Toast", "알림 토스트.", ToastDemo),
];
