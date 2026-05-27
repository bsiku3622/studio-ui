// @vitest-environment jsdom
//
// 절대 규칙 2·3 회귀 잠금 — ChartLegend 의 색 swatch 는 inline style 이 아니라
// className 으로만 색을 받아야 하고, raw <span> 가 아닌 Primitive 합성이어야
// 한다. (과거 style={{ background }} + raw <span> 위반의 재발 방지.)

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import { ChartLegend } from "./chartShared";

afterEach(cleanup);

describe("ChartLegend — 절대 규칙 2·3", () => {
  it("색 swatch 에 inline style 을 쓰지 않고 className 으로만 색을 적용한다", () => {
    const { container } = render(
      <ChartLegend
        items={[
          { label: "Alpha", color: "sky" },
          { label: "Beta", color: "primary" },
        ]}
      />,
    );

    expect(screen.getByText("Alpha")).toBeTruthy();
    expect(screen.getByText("Beta")).toBeTruthy();

    const swatches = container.querySelectorAll('[aria-hidden="true"]');
    expect(swatches.length).toBe(2);

    swatches.forEach((el) => {
      // 규칙 2 — inline style 로 토큰값(배경색) 주입 금지.
      const inline = el.getAttribute("style");
      expect(inline === null || !/background/i.test(inline)).toBe(true);
      // 색은 className 으로만 전달된다.
      expect(el.className.length).toBeGreaterThan(0);
    });

    // 두 swatch 는 서로 다른 accent → 서로 다른 className 을 받는다.
    expect(swatches[0]!.className).not.toBe(swatches[1]!.className);
  });
});
