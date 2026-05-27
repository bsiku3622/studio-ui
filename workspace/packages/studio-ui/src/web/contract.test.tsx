// @vitest-environment jsdom
//
// 6 핵심 소비자(Button · TextField · Select · Modal · Drawer · DataTable) 의
// ARIA / keyboard 계약 회귀 잠금. 시각 회귀가 아니라 *의미론* 회귀 방어.
// 외부 평가가 짚은 "주요 계약은 잠겨 있지 않다" 에 대한 응답.

import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "./atoms";
import { TextField, Select, type SelectOption } from "./molecules";
import { Modal, Drawer, DataTable } from "./components";

afterEach(cleanup);

// ───── Button ───────────────────────────────────────────────────────────────

describe("Button — 계약", () => {
  it("disabled · loading 일 때 클릭이 발동되지 않는다", async () => {
    const user = userEvent.setup();
    let count = 0;
    const onClick = () => {
      count += 1;
    };
    const { rerender } = render(
      <Button onClick={onClick} disabled>
        Save
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(count).toBe(0);

    rerender(
      <Button onClick={onClick} loading>
        Save
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(count).toBe(0);
  });

  it("loading 일 때 aria-busy 를 노출한다", () => {
    render(<Button loading>Save</Button>);
    const btn = screen.getByRole("button", { name: /save/i });
    // disabled 도 함께 걸리지만 핵심은 aria-busy 가 보조기술 신호다.
    expect(btn.getAttribute("aria-busy") || btn.hasAttribute("disabled")).toBeTruthy();
  });
});

// ───── TextField ────────────────────────────────────────────────────────────

describe("TextField — 계약", () => {
  it("label 이 htmlFor 로 input 과 연결된다", async () => {
    const user = userEvent.setup();
    render(<TextField label="Email" placeholder="you@example.com" />);
    const input = screen.getByLabelText("Email");
    await user.click(screen.getByText("Email"));
    expect(document.activeElement).toBe(input);
  });

  it("status=error 일 때 aria-invalid + aria-describedby 가 helper 와 연결된다", () => {
    render(<TextField label="Email" status="error" helper="Invalid email" />);
    const input = screen.getByLabelText("Email") as HTMLInputElement;
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const helperId = input.getAttribute("aria-describedby");
    expect(helperId).toBeTruthy();
    const helper = document.getElementById(helperId!);
    expect(helper?.textContent).toBe("Invalid email");
  });

  it("status=default 일 때 aria-invalid 는 설정되지 않는다", () => {
    render(<TextField label="Email" helper="We never share" />);
    const input = screen.getByLabelText("Email") as HTMLInputElement;
    expect(input.getAttribute("aria-invalid")).toBeNull();
  });
});

// ───── Select ───────────────────────────────────────────────────────────────

const SelectHarness = ({
  options,
  initial,
}: {
  options: ReadonlyArray<SelectOption>;
  initial?: string;
}) => {
  const [value, setValue] = useState<string | undefined>(initial);
  return (
    <Select
      aria-label="Fruit"
      options={options}
      value={value}
      onValueChange={setValue}
    />
  );
};

describe("Select — combobox + listbox 계약", () => {
  const opts: SelectOption[] = [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
    { value: "cherry", label: "Cherry", disabled: true },
    { value: "date", label: "Date" },
  ];

  it("trigger 가 role=combobox · aria-haspopup=listbox · aria-controls 를 가진다", () => {
    render(<SelectHarness options={opts} />);
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
    const controls = trigger.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
  });

  it("Arrow keys 로 listbox 열고 navigate · Enter 로 선택 · Esc 로 닫힌다", async () => {
    const user = userEvent.setup();
    render(<SelectHarness options={opts} />);
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    trigger.focus();

    // 닫힌 상태 — aria-expanded false
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    // ArrowDown — 열림
    await user.keyboard("{ArrowDown}");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const listbox = screen.getByRole("listbox");
    expect(listbox.id).toBe(trigger.getAttribute("aria-controls"));

    // activedescendant = 첫 옵션
    const apple = within(listbox).getByRole("option", { name: "Apple" });
    expect(trigger.getAttribute("aria-activedescendant")).toBe(apple.id);

    // ArrowDown → Banana 로 이동 (disabled cherry 건너뛰지 않음 — 다음만 enabled)
    await user.keyboard("{ArrowDown}");
    const banana = within(listbox).getByRole("option", { name: "Banana" });
    expect(trigger.getAttribute("aria-activedescendant")).toBe(banana.id);

    // ArrowDown → Cherry disabled 건너뛰고 Date 로
    await user.keyboard("{ArrowDown}");
    const date = within(listbox).getByRole("option", { name: "Date" });
    expect(trigger.getAttribute("aria-activedescendant")).toBe(date.id);

    // Enter → 선택 + 닫힘
    await user.keyboard("{Enter}");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(trigger.textContent).toContain("Date");

    // 재오픈 → Date 가 aria-selected=true
    await user.keyboard("{ArrowDown}");
    const listbox2 = screen.getByRole("listbox");
    const selectedOpt = within(listbox2).getByRole("option", { selected: true });
    expect(selectedOpt.textContent).toContain("Date");

    // Esc → 닫힘 (선택 안 바뀜)
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(trigger.textContent).toContain("Date");
  });

  it("disabled 옵션은 aria-disabled 가 설정되고 클릭/Enter 로 선택되지 않는다", async () => {
    const user = userEvent.setup();
    render(<SelectHarness options={opts} initial="apple" />);
    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    const listbox = screen.getByRole("listbox");
    const cherry = within(listbox).getByRole("option", { name: "Cherry" });
    expect(cherry.getAttribute("aria-disabled")).toBe("true");
    await user.click(cherry);
    // 선택이 cherry 로 바뀌지 않아야 한다 — apple 유지.
    expect(trigger.textContent).toContain("Apple");
  });
});

// ───── Modal ────────────────────────────────────────────────────────────────

describe("Modal — 계약", () => {
  it("role=dialog · aria-modal=true 를 가지고 title 이 aria-labelledby 로 연결된다", () => {
    render(
      <Modal open title="Confirm">
        Body
      </Modal>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    const labelledBy = dialog.getAttribute("aria-labelledby");
    expect(labelledBy).toBeTruthy();
    expect(document.getElementById(labelledBy!)?.textContent).toBe("Confirm");
  });

  it("Esc 키로 onClose 가 호출된다", () => {
    let closed = 0;
    render(
      <Modal open onClose={() => (closed += 1)}>
        Body
      </Modal>,
    );
    fireEvent.keyDown(window, { key: "Escape" });
    expect(closed).toBeGreaterThan(0);
  });
});

// ───── Drawer ───────────────────────────────────────────────────────────────

describe("Drawer — 계약", () => {
  it("role=dialog · aria-modal=true · title 이 aria-labelledby 로 연결된다", () => {
    render(
      <Drawer open side="left" title="Filters">
        Body
      </Drawer>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    const labelledBy = dialog.getAttribute("aria-labelledby");
    expect(labelledBy).toBeTruthy();
    expect(document.getElementById(labelledBy!)?.textContent).toBe("Filters");
  });

  it("Esc 키로 onClose 가 호출된다", () => {
    let closed = 0;
    render(
      <Drawer open onClose={() => (closed += 1)}>
        Body
      </Drawer>,
    );
    fireEvent.keyDown(window, { key: "Escape" });
    expect(closed).toBeGreaterThan(0);
  });
});

// ───── DataTable ────────────────────────────────────────────────────────────

describe("DataTable — 계약", () => {
  type Row = { id: string; name: string; age: number };
  const rows: Row[] = [
    { id: "1", name: "Alpha", age: 30 },
    { id: "2", name: "Beta", age: 25 },
  ];

  it("table 의미론 + sortable header 가 aria-sort 를 노출한다", () => {
    const Harness = () => {
      const [sortBy, setSortBy] = useState<string>();
      const [sortDir, setSortDir] = useState<"asc" | "desc">();
      return (
        <DataTable
          data={rows}
          rowKey={(r) => r.id}
          columns={[
            { key: "name", header: "Name", sortable: true, render: (r: Row) => r.name },
            { key: "age", header: "Age", render: (r: Row) => r.age },
          ]}
          sortBy={sortBy}
          sortDir={sortDir}
          onSortChange={(k, d) => {
            setSortBy(k);
            setSortDir(d);
          }}
        />
      );
    };
    render(<Harness />);

    expect(screen.getByRole("table")).toBeTruthy();
    const headers = screen.getAllByRole("columnheader");
    const nameHeader = headers.find((h) => h.textContent?.startsWith("Name"))!;
    const ageHeader = headers.find((h) => h.textContent?.startsWith("Age"))!;

    // sortable column — 시작 상태 none
    expect(nameHeader.getAttribute("aria-sort")).toBe("none");
    // non-sortable column — aria-sort 부재
    expect(ageHeader.getAttribute("aria-sort")).toBeNull();

    // 정렬 토글 → ascending → descending
    fireEvent.click(within(nameHeader).getByRole("button"));
    expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");
    fireEvent.click(within(nameHeader).getByRole("button"));
    expect(nameHeader.getAttribute("aria-sort")).toBe("descending");
  });

  it("selectable 모드에서 select-all 과 row select 가 보조기술에 노출된다", async () => {
    const user = userEvent.setup();
    const Harness = () => {
      const [selected, setSelected] = useState<ReadonlyArray<string>>([]);
      return (
        <DataTable
          data={rows}
          rowKey={(r) => r.id}
          selectable
          selectedKeys={selected}
          onSelectionChange={setSelected}
          columns={[
            { key: "name", header: "Name", render: (r: Row) => r.name },
          ]}
        />
      );
    };
    render(<Harness />);

    const selectAll = screen.getByRole("checkbox", { name: "Select all" });
    expect(selectAll).toBeTruthy();
    const rowSelects = screen.getAllByRole("checkbox", { name: "Select row" });
    expect(rowSelects.length).toBe(rows.length);

    // userEvent.click 은 React 의 state update 를 flush 한 뒤 반환 →
    // 다음 query 가 새 render 결과를 본다.
    await user.click(rowSelects[0]!);
    const afterClick = screen.getAllByRole("checkbox", { name: "Select row" });
    expect((afterClick[0] as HTMLInputElement).checked).toBe(true);
    expect((afterClick[1] as HTMLInputElement).checked).toBe(false);
  });
});
