// @vitest-environment jsdom
//
// composite 컴포넌트 a11y/keyboard 회귀 잠금 — ARIA 연결 + roving tabindex +
// 방향키. 기존 resolver/primitive 테스트(서버 렌더)와 달리 jsdom + 실제
// 포커스/이벤트로 검증한다.

import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Tabs } from "./Tabs";
import { Menu } from "./Menu";
import { Dropdown } from "./Dropdown";
import { Tooltip } from "./Tooltip";

afterEach(cleanup);

// ───── Tabs ─────────────────────────────────────────────────────────────────

const TabsHarness = () => {
  const [value, setValue] = useState("a");
  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List>
        <Tabs.Trigger value="a">A</Tabs.Trigger>
        <Tabs.Trigger value="b">B</Tabs.Trigger>
        <Tabs.Trigger value="c">C</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="a">Panel A</Tabs.Panel>
      <Tabs.Panel value="b">Panel B</Tabs.Panel>
      <Tabs.Panel value="c">Panel C</Tabs.Panel>
    </Tabs>
  );
};

describe("Tabs a11y", () => {
  it("wires aria-controls/aria-labelledby between tab and panel", () => {
    render(<TabsHarness />);
    const tabA = screen.getByRole("tab", { name: "A" });
    const panel = screen.getByRole("tabpanel");
    expect(tabA.getAttribute("aria-controls")).toBe(panel.id);
    expect(panel.getAttribute("aria-labelledby")).toBe(tabA.id);
  });

  it("applies roving tabindex (active 0, others -1)", () => {
    render(<TabsHarness />);
    expect(screen.getByRole("tab", { name: "A" }).tabIndex).toBe(0);
    expect(screen.getByRole("tab", { name: "B" }).tabIndex).toBe(-1);
    expect(screen.getByRole("tab", { name: "C" }).tabIndex).toBe(-1);
  });

  it("moves selection + focus with arrow keys", async () => {
    const user = userEvent.setup();
    render(<TabsHarness />);
    const tabA = screen.getByRole("tab", { name: "A" });
    tabA.focus();
    await user.keyboard("{ArrowRight}");
    const tabB = screen.getByRole("tab", { name: "B" });
    expect(document.activeElement).toBe(tabB);
    expect(tabB.getAttribute("aria-selected")).toBe("true");
    await user.keyboard("{End}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "C" }));
    await user.keyboard("{Home}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "A" }));
  });
});

// ───── Menu ─────────────────────────────────────────────────────────────────

describe("Menu a11y", () => {
  it("applies roving tabindex — first item 0, rest -1", () => {
    render(
      <Menu>
        <Menu.Item>One</Menu.Item>
        <Menu.Item>Two</Menu.Item>
        <Menu.Item>Three</Menu.Item>
      </Menu>,
    );
    const [one, two, three] = screen.getAllByRole("menuitem");
    expect(one!.tabIndex).toBe(0);
    expect(two!.tabIndex).toBe(-1);
    expect(three!.tabIndex).toBe(-1);
  });

  it("moves focus with ArrowDown/ArrowUp", async () => {
    const user = userEvent.setup();
    render(
      <Menu>
        <Menu.Item>One</Menu.Item>
        <Menu.Item>Two</Menu.Item>
      </Menu>,
    );
    const [one, two] = screen.getAllByRole("menuitem");
    one!.focus();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(two);
    expect(two!.tabIndex).toBe(0);
    expect(one!.tabIndex).toBe(-1);
    await user.keyboard("{ArrowUp}");
    expect(document.activeElement).toBe(one);
  });
});

// ───── Dropdown ─────────────────────────────────────────────────────────────

describe("Dropdown a11y", () => {
  it("exposes aria-expanded on the focusable trigger button", async () => {
    const user = userEvent.setup();
    render(
      <Dropdown trigger="Actions">
        <Menu>
          <Menu.Item>Edit</Menu.Item>
        </Menu>
      </Dropdown>,
    );
    const trigger = screen.getByRole("button", { name: /Actions/ });
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("menu")).toBeTruthy();
  });
});

// ───── Tooltip ──────────────────────────────────────────────────────────────

describe("Tooltip a11y", () => {
  it("wires aria-describedby from trigger to tooltip on focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="More info">
        <button type="button">Help</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Help" });
    expect(trigger.getAttribute("aria-describedby")).toBeNull();
    await user.tab();
    expect(document.activeElement).toBe(trigger);
    const tip = screen.getByRole("tooltip");
    expect(tip.textContent).toBe("More info");
    expect(trigger.getAttribute("aria-describedby")).toBe(tip.id);
  });
});
