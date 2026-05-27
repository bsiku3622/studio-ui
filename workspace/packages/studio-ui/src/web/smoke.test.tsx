// @vitest-environment jsdom
//
// Smoke 자리 — 모든 public 컴포넌트가 *throw 없이 렌더되고 DOM 을 만들어내는지* 확인.
// 시각 검증이 아니라 *코드가 깨졌는지* 의 baseline. typecheck 와 짝.
//
// 검증 자리는 다음 두 자리만 둔다:
//   1. render() 호출이 throw 하지 않는다
//   2. container 가 비어있지 않거나, 알려진 query 가 무언가를 잡는다 (overlay 는 portal 이므로 document.body 검색)
//
// 깊은 동작 (포커스/키보드/계약) 은 contract.test.tsx · a11y.test.tsx · *.test.tsx 의 자리.

import { describe, expect, it, afterEach, beforeAll } from "vitest";
import { cleanup, render } from "@testing-library/react";

import { Box, Stack, Inline, Grid, Text } from "./primitives";

import {
  // interactive
  Button,
  IconButton,
  Field,
  Chip,
  NavItem,
  Link,
  // form
  Checkbox,
  Radio,
  Switch,
  Slider,
  Textarea,
  Rating,
  Label,
  HelperText,
  // marker
  Avatar,
  IconBox,
  Badge,
  Tag,
  Icon,
  Spinner,
  ProgressBar,
  ProgressRing,
  Dot,
  DotButton,
  Divider,
  Kbd,
  Code,
  StatusIcon,
  Skeleton,
  // utility
  Spacer,
  // brand
  StudioBaeksLogo,
  StudioUILogo,
} from "./atoms";

import {
  Card,
  StatCard,
  AlertBanner,
  EmptyState,
  Toast,
  TextField,
  RadioGroup,
  CheckboxGroup,
  SearchInput,
  FileUpload,
  Tabs,
  Breadcrumb,
  Pagination,
  Accordion,
  Popover,
  Tooltip,
  Menu,
  Dropdown,
  Select,
  MultiSelect,
  Calendar,
  DatePicker,
} from "./molecules";

import {
  Modal,
  Drawer,
  CommandPalette,
  NotificationCenter,
  Sidebar,
  Navbar,
  Dock,
  TableOfContents,
  Table,
  DataTable,
  FilterPanel,
  Form,
  CodeBlock,
  LoadingOverlay,
  LineChart,
  AreaChart,
  BarChart,
  DonutChart,
  Plot,
} from "./components";

import {
  Section,
  AppFrame,
  PageFrame,
  FocusFrame,
} from "./templates";

import { StudioUIProvider, ToastProvider } from "./provider";

// jsdom 에 부재한 브라우저 API 들 — IntersectionObserver (TableOfContents scroll-spy)
// + ResizeObserver (TableOfContents overflow detect).
beforeAll(() => {
  if (typeof globalThis.IntersectionObserver === "undefined") {
    class IO {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = "";
      thresholds: ReadonlyArray<number> = [];
    }
    (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver =
      IO;
  }
  if (typeof globalThis.ResizeObserver === "undefined") {
    class RO {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    (globalThis as unknown as { ResizeObserver: typeof RO }).ResizeObserver = RO;
  }
});

afterEach(cleanup);

const noop = () => {};

// ─────────────────────────────────────────────────────────────────────────────
// Primitives (5)
// ─────────────────────────────────────────────────────────────────────────────

describe("Primitives — smoke", () => {
  it("Box", () => {
    const { container } = render(<Box>x</Box>);
    expect(container.textContent).toBe("x");
  });
  it("Stack", () => {
    const { container } = render(<Stack>x</Stack>);
    expect(container.textContent).toBe("x");
  });
  it("Inline", () => {
    const { container } = render(<Inline>x</Inline>);
    expect(container.textContent).toBe("x");
  });
  it("Grid", () => {
    const { container } = render(<Grid>x</Grid>);
    expect(container.textContent).toBe("x");
  });
  it("Text", () => {
    const { container } = render(<Text variant="body">hello</Text>);
    expect(container.textContent).toBe("hello");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Atoms (30)
// ─────────────────────────────────────────────────────────────────────────────

describe("Atoms — smoke", () => {
  it("Button", () => {
    const { getByRole } = render(<Button>Go</Button>);
    expect(getByRole("button")).toBeTruthy();
  });
  it("IconButton", () => {
    const { getByRole } = render(<IconButton aria-label="More">⋯</IconButton>);
    expect(getByRole("button")).toBeTruthy();
  });
  it("Field", () => {
    const { container } = render(<Field placeholder="x" />);
    expect(container.querySelector("input")).toBeTruthy();
  });
  it("Chip", () => {
    const { container } = render(<Chip>tag</Chip>);
    expect(container.textContent).toContain("tag");
  });
  it("NavItem", () => {
    const { container } = render(<NavItem>Home</NavItem>);
    expect(container.textContent).toBe("Home");
  });
  it("Link", () => {
    const { getByRole } = render(<Link href="#">visit</Link>);
    expect(getByRole("link")).toBeTruthy();
  });

  it("Checkbox", () => {
    const { getByRole } = render(<Checkbox aria-label="agree" />);
    expect(getByRole("checkbox")).toBeTruthy();
  });
  it("Radio", () => {
    const { getByRole } = render(<Radio name="g" value="a" aria-label="opt" />);
    expect(getByRole("radio")).toBeTruthy();
  });
  it("Switch", () => {
    const { container } = render(<Switch aria-label="dark" />);
    expect(container.querySelector("input")).toBeTruthy();
  });
  it("Slider", () => {
    const { getByRole } = render(
      <Slider defaultValue={50} aria-label="vol" />,
    );
    expect(getByRole("slider")).toBeTruthy();
  });
  it("Textarea", () => {
    const { container } = render(<Textarea placeholder="x" />);
    expect(container.querySelector("textarea")).toBeTruthy();
  });
  it("Rating", () => {
    const { container } = render(<Rating value={3} onValueChange={noop} />);
    expect(container.firstChild).toBeTruthy();
  });
  it("Label", () => {
    const { container } = render(<Label>name</Label>);
    expect(container.textContent).toBe("name");
  });
  it("HelperText", () => {
    const { container } = render(<HelperText>note</HelperText>);
    expect(container.textContent).toBe("note");
  });

  it("Avatar", () => {
    const { container } = render(<Avatar>S</Avatar>);
    expect(container.firstChild).toBeTruthy();
  });
  it("IconBox", () => {
    const { container } = render(
      <IconBox>
        <Icon>
          <circle cx="12" cy="12" r="6" />
        </Icon>
      </IconBox>,
    );
    expect(container.firstChild).toBeTruthy();
  });
  it("Badge", () => {
    const { container } = render(<Badge>3</Badge>);
    expect(container.textContent).toBe("3");
  });
  it("Tag", () => {
    const { container } = render(<Tag>new</Tag>);
    expect(container.textContent).toBe("new");
  });
  it("Icon", () => {
    const { container } = render(
      <Icon>
        <circle cx="12" cy="12" r="6" />
      </Icon>,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
  it("Spinner", () => {
    const { container } = render(<Spinner />);
    expect(container.firstChild).toBeTruthy();
  });
  it("ProgressBar", () => {
    const { container } = render(<ProgressBar value={50} />);
    expect(container.firstChild).toBeTruthy();
  });
  it("ProgressRing", () => {
    const { container } = render(<ProgressRing value={50} />);
    expect(container.firstChild).toBeTruthy();
  });
  it("Dot", () => {
    const { container } = render(<Dot />);
    expect(container.firstChild).toBeTruthy();
  });
  it("DotButton", () => {
    const { getByRole } = render(<DotButton color="terracotta" aria-label="pick" />);
    expect(getByRole("button")).toBeTruthy();
  });
  it("Divider", () => {
    const { container } = render(<Divider />);
    expect(container.firstChild).toBeTruthy();
  });
  it("Kbd", () => {
    const { container } = render(<Kbd>Esc</Kbd>);
    expect(container.textContent).toBe("Esc");
  });
  it("Code", () => {
    const { container } = render(<Code>x</Code>);
    expect(container.textContent).toBe("x");
  });
  it("StatusIcon", () => {
    const { container } = render(<StatusIcon status="success" />);
    expect(container.firstChild).toBeTruthy();
  });
  it("Skeleton", () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toBeTruthy();
  });
  it("Spacer", () => {
    const { container } = render(<Spacer />);
    expect(container.firstChild).toBeTruthy();
  });

  it("StudioBaeksLogo", () => {
    const { container } = render(<StudioBaeksLogo />);
    expect(container.textContent).toContain("Studio Baeks");
  });
  it("StudioUILogo (default)", () => {
    const { container } = render(<StudioUILogo />);
    expect(container.textContent).toContain("Studio UI");
  });
  it("StudioUILogo (npm)", () => {
    const { container } = render(<StudioUILogo type="npm" />);
    expect(container.textContent).toContain("@studio-baeks");
    expect(container.textContent).toContain("studio-ui");
  });
  it("StudioUILogo (npm-inline)", () => {
    const { container } = render(<StudioUILogo type="npm-inline" variant="body" />);
    expect(container.textContent).toContain("@studio-baeks");
  });
  it("StudioUILogo (section)", () => {
    const { container } = render(<StudioUILogo section="Docs" />);
    expect(container.textContent).toContain("Studio UI");
    expect(container.textContent).toContain("Docs");
  });
  it("StudioBaeksLogo (section)", () => {
    const { container } = render(<StudioBaeksLogo section="Studio" />);
    expect(container.textContent).toContain("Studio Baeks");
    expect(container.textContent).toContain("Studio");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Molecules (22)
// ─────────────────────────────────────────────────────────────────────────────

describe("Molecules — smoke", () => {
  it("Card", () => {
    const { container } = render(<Card>body</Card>);
    expect(container.textContent).toBe("body");
  });
  it("StatCard", () => {
    const { container } = render(<StatCard label="Users" value="1,234" />);
    expect(container.textContent).toContain("1,234");
  });
  it("AlertBanner", () => {
    const { container } = render(<AlertBanner status="info">hi</AlertBanner>);
    expect(container.textContent).toContain("hi");
  });
  it("EmptyState", () => {
    const { container } = render(<EmptyState title="Nothing here" />);
    expect(container.textContent).toContain("Nothing here");
  });
  it("Toast", () => {
    render(<Toast open onClose={noop} title="Saved" />);
    expect(document.body.textContent).toContain("Saved");
  });

  it("TextField", () => {
    const { getByLabelText } = render(<TextField label="Email" />);
    expect(getByLabelText("Email")).toBeTruthy();
  });
  it("RadioGroup", () => {
    const { container } = render(
      <RadioGroup name="g" value="a" onValueChange={noop}>
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>,
    );
    expect(container.querySelectorAll("input[type=radio]").length).toBe(2);
  });
  it("CheckboxGroup", () => {
    const { container } = render(
      <CheckboxGroup
        value={["a"]}
        onValueChange={noop}
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
      />,
    );
    expect(container.querySelectorAll("input[type=checkbox]").length).toBe(2);
  });
  it("SearchInput", () => {
    const { container } = render(<SearchInput value="" onValueChange={noop} />);
    expect(container.querySelector("input")).toBeTruthy();
  });
  it("FileUpload", () => {
    const { container } = render(<FileUpload files={[]} onFilesChange={noop} />);
    expect(container.firstChild).toBeTruthy();
  });

  it("Tabs", () => {
    const { getByRole } = render(
      <Tabs value="a" onValueChange={noop}>
        <Tabs.List>
          <Tabs.Trigger value="a">A</Tabs.Trigger>
          <Tabs.Trigger value="b">B</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Panel value="a">panel-a</Tabs.Panel>
        <Tabs.Panel value="b">panel-b</Tabs.Panel>
      </Tabs>,
    );
    expect(getByRole("tablist")).toBeTruthy();
  });
  it("Breadcrumb", () => {
    const { container } = render(
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs" }]} />,
    );
    expect(container.textContent).toContain("Home");
  });
  it("Pagination", () => {
    const { container } = render(<Pagination page={1} pageCount={5} onPageChange={noop} />);
    expect(container.firstChild).toBeTruthy();
  });
  it("Accordion", () => {
    const { container } = render(
      <Accordion defaultValue={["1"]}>
        <Accordion.Item id="1" title="Q1">A1</Accordion.Item>
      </Accordion>,
    );
    expect(container.textContent).toContain("Q1");
  });

  it("Popover (controlled closed)", () => {
    const { getByText } = render(
      <Popover open={false} onOpenChange={noop}>
        <Popover.Trigger>
          <Button>open</Button>
        </Popover.Trigger>
        <Popover.Content>body</Popover.Content>
      </Popover>,
    );
    expect(getByText("open")).toBeTruthy();
  });
  it("Tooltip (wrapping)", () => {
    const { getByText } = render(
      <Tooltip content="tip">
        <Button>hover</Button>
      </Tooltip>,
    );
    expect(getByText("hover")).toBeTruthy();
  });
  it("Menu (compound)", () => {
    const { getByRole } = render(
      <Menu>
        <Menu.Item>Save</Menu.Item>
        <Menu.Item>Delete</Menu.Item>
      </Menu>,
    );
    expect(getByRole("menuitem", { name: "Save" })).toBeTruthy();
  });
  it("Dropdown", () => {
    const { container } = render(
      <Dropdown trigger="menu">
        <Menu.Item>Save</Menu.Item>
        <Menu.Item>Delete</Menu.Item>
      </Dropdown>,
    );
    expect(container.querySelector("button")).toBeTruthy();
  });
  it("Select", () => {
    const { getByRole } = render(
      <Select
        aria-label="Fruit"
        value="apple"
        onValueChange={noop}
        options={[{ value: "apple", label: "Apple" }]}
      />,
    );
    expect(getByRole("combobox", { name: "Fruit" })).toBeTruthy();
  });
  it("MultiSelect", () => {
    const { container } = render(
      <MultiSelect
        aria-label="Fruits"
        value={[]}
        onValueChange={noop}
        options={[{ value: "apple", label: "Apple" }]}
      />,
    );
    expect(container.firstChild).toBeTruthy();
  });

  it("Calendar", () => {
    const { container } = render(<Calendar value={new Date(2026, 4, 22)} onValueChange={noop} />);
    expect(container.firstChild).toBeTruthy();
  });
  it("DatePicker", () => {
    const { container } = render(<DatePicker value={new Date(2026, 4, 22)} onValueChange={noop} />);
    // DatePicker 는 trigger button + popover Calendar. trigger 만 검증.
    expect(container.querySelector("button")).toBeTruthy();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Components (19)
// ─────────────────────────────────────────────────────────────────────────────

describe("Components — smoke", () => {
  it("Modal (open)", () => {
    render(
      <Modal open title="hi">
        body
      </Modal>,
    );
    expect(document.body.textContent).toContain("hi");
  });
  it("Drawer (open)", () => {
    render(
      <Drawer open side="right" title="t">
        body
      </Drawer>,
    );
    expect(document.body.textContent).toContain("t");
  });
  it("CommandPalette (open)", () => {
    render(
      <CommandPalette
        open
        onClose={noop}
        commands={[{ id: "1", label: "New file", onSelect: noop }]}
      />,
    );
    expect(document.body.textContent).toContain("New file");
  });
  it("NotificationCenter (open)", () => {
    render(
      <NotificationCenter
        open
        onClose={noop}
        notifications={[{ id: "1", title: "Hi", description: "msg" }]}
      />,
    );
    expect(document.body.textContent).toContain("Hi");
  });

  it("Sidebar", () => {
    const { container } = render(
      <Sidebar>
        <NavItem>Home</NavItem>
      </Sidebar>,
    );
    expect(container.textContent).toContain("Home");
  });
  it("Navbar", () => {
    const { container } = render(
      <Navbar items={[{ id: "home", label: "Home" }]} />,
    );
    expect(container.textContent).toContain("Home");
  });
  it("Dock", () => {
    const { container } = render(
      <Dock
        items={[
          {
            id: "home",
            label: "Home",
            icon: (
              <Icon>
                <circle cx="12" cy="12" r="6" />
              </Icon>
            ),
          },
        ]}
      />,
    );
    expect(container.firstChild).toBeTruthy();
  });
  it("TableOfContents", () => {
    const { container } = render(
      <TableOfContents
        items={[{ id: "a", label: "A", level: 2 }]}
        spy={false}
      />,
    );
    expect(container.textContent).toContain("A");
  });

  it("Table", () => {
    const { getByRole } = render(
      <Table>
        <thead>
          <tr>
            <th>x</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
          </tr>
        </tbody>
      </Table>,
    );
    expect(getByRole("table")).toBeTruthy();
  });
  it("DataTable", () => {
    const { getByRole } = render(
      <DataTable
        rowKey={(r: { id: string }) => r.id}
        data={[{ id: "1", name: "A" }]}
        columns={[
          { key: "name", header: "Name", render: (r: { name: string }) => r.name },
        ]}
      />,
    );
    expect(getByRole("table")).toBeTruthy();
  });
  it("FilterPanel", () => {
    const { container } = render(
      <FilterPanel title="Filters">
        <CheckboxGroup
          label="Status"
          value={[]}
          onValueChange={noop}
          options={[{ value: "open", label: "Open" }]}
        />
      </FilterPanel>,
    );
    expect(container.textContent).toContain("Filters");
  });

  it("Form", () => {
    const { container } = render(
      <Form onSubmit={noop}>
        <Form.Field label="Email">
          <Field name="email" />
        </Form.Field>
      </Form>,
    );
    expect(container.querySelector("input")).toBeTruthy();
  });
  it("CodeBlock", () => {
    const { container } = render(<CodeBlock code="const x = 1" />);
    expect(container.textContent).toContain("const");
  });
  it("LoadingOverlay (open)", () => {
    render(<LoadingOverlay open scope="page" />);
    expect(document.body.querySelector("[role=alert]") || document.body.firstChild).toBeTruthy();
  });

  // Charts — ChartSeries 는 { label?, color?, data: number[] }.
  it("LineChart", () => {
    const { container } = render(
      <LineChart series={[{ label: "A", data: [1, 2, 3] }]} />,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
  it("AreaChart", () => {
    const { container } = render(
      <AreaChart series={[{ label: "A", data: [1, 2, 3] }]} />,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
  it("BarChart", () => {
    const { container } = render(
      <BarChart series={[{ label: "A", data: [1, 2, 3] }]} />,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
  it("DonutChart", () => {
    const { container } = render(
      <DonutChart
        segments={[
          { label: "A", value: 50 },
          { label: "B", value: 50 },
        ]}
      />,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
  it("Plot", () => {
    const { container } = render(
      <Plot xDomain={[0, 10]} functions={[{ fn: (x) => x * 2 }]} />,
    );
    expect(container.querySelector("svg")).toBeTruthy();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Templates (4)
// ─────────────────────────────────────────────────────────────────────────────

describe("Templates — smoke", () => {
  it("Section", () => {
    const { container } = render(<Section>body</Section>);
    expect(container.textContent).toBe("body");
  });
  it("AppFrame (children only)", () => {
    const { container } = render(<AppFrame>body</AppFrame>);
    expect(container.textContent).toContain("body");
  });
  it("PageFrame", () => {
    const { container } = render(<PageFrame>body</PageFrame>);
    expect(container.textContent).toContain("body");
  });
  it("FocusFrame", () => {
    const { container } = render(<FocusFrame>body</FocusFrame>);
    expect(container.textContent).toContain("body");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Provider (2)
// ─────────────────────────────────────────────────────────────────────────────

describe("Provider — smoke", () => {
  it("StudioUIProvider — side-effect, renders children", () => {
    const { container } = render(
      <StudioUIProvider isDark={false} primaryColor="terracotta">
        <div>app</div>
      </StudioUIProvider>,
    );
    expect(container.textContent).toBe("app");
  });
  it("ToastProvider — renders children", () => {
    const { container } = render(
      <ToastProvider>
        <div>app</div>
      </ToastProvider>,
    );
    expect(container.textContent).toBe("app");
  });
});
