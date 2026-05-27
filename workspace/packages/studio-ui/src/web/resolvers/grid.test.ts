import { describe, expect, it } from "vitest";

import {
  GRIDABLE_PROP_KEYS,
  resolveGridClass,
  splitGridProps,
  type GridableProps,
} from "./grid";

describe("resolveGridClass — className (gap)", () => {
  it("base class only when no props", () => {
    const { className, style } = resolveGridClass({});
    expect(className).toBe("studio-ui-grid");
    expect(style).toEqual({});
  });

  it("rowGap — emits studio-ui-grid-row-gap-{size}", () => {
    expect(resolveGridClass({ rowGap: "md" }).className).toBe(
      "studio-ui-grid studio-ui-grid-row-gap-md",
    );
  });

  it("columnGap — emits studio-ui-grid-column-gap-{size}", () => {
    expect(resolveGridClass({ columnGap: "lg" }).className).toBe(
      "studio-ui-grid studio-ui-grid-column-gap-lg",
    );
  });

  it("rowGap + columnGap together", () => {
    expect(resolveGridClass({ rowGap: "sm", columnGap: "lg" }).className).toBe(
      "studio-ui-grid studio-ui-grid-row-gap-sm studio-ui-grid-column-gap-lg",
    );
  });

  it("gap ResponsiveValue — tablet only", () => {
    expect(resolveGridClass({ rowGap: { tablet: "md" } }).className).toBe(
      "studio-ui-grid studio-ui-grid-tablet-row-gap-md",
    );
  });

  it("gap ResponsiveValue — mobile + desktop", () => {
    expect(
      resolveGridClass({ columnGap: { mobile: "sm", desktop: "xl" } }).className,
    ).toBe(
      "studio-ui-grid studio-ui-grid-column-gap-sm studio-ui-grid-desktop-column-gap-xl",
    );
  });
});

describe("resolveGridClass — style (columns/rows CSS vars)", () => {
  it("columns number — mobile var set to repeat(n)", () => {
    const { style } = resolveGridClass({ columns: 3 });
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-mobile": "repeat(3, minmax(0, 1fr))",
    });
  });

  it("columns string — passed through as-is", () => {
    const { style } = resolveGridClass({ columns: "1fr 2fr 1fr" });
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-mobile": "1fr 2fr 1fr",
    });
  });

  it("rows number — mobile var set", () => {
    const { style } = resolveGridClass({ rows: 2 });
    expect(style).toEqual({
      "--studio-ui-grid-template-rows-mobile": "repeat(2, minmax(0, 1fr))",
    });
  });

  it("columns ResponsiveValue — mobile + desktop", () => {
    const { style } = resolveGridClass({ columns: { mobile: 1, desktop: 4 } });
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-mobile": "repeat(1, minmax(0, 1fr))",
      "--studio-ui-grid-template-cols-desktop": "repeat(4, minmax(0, 1fr))",
    });
  });

  it("columns ResponsiveValue — tablet only (no mobile)", () => {
    const { style } = resolveGridClass({ columns: { tablet: 2 } });
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-tablet": "repeat(2, minmax(0, 1fr))",
    });
  });

  it("columns ResponsiveValue — all three viewports", () => {
    const { style } = resolveGridClass({
      columns: { mobile: 1, tablet: 2, desktop: 4 },
    });
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-mobile": "repeat(1, minmax(0, 1fr))",
      "--studio-ui-grid-template-cols-tablet": "repeat(2, minmax(0, 1fr))",
      "--studio-ui-grid-template-cols-desktop": "repeat(4, minmax(0, 1fr))",
    });
  });

  it("rows + columns together", () => {
    const { style } = resolveGridClass({ columns: 3, rows: 2 });
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-mobile": "repeat(3, minmax(0, 1fr))",
      "--studio-ui-grid-template-rows-mobile": "repeat(2, minmax(0, 1fr))",
    });
  });
});

describe("resolveGridClass — combined", () => {
  it("columns + rowGap together", () => {
    const { className, style } = resolveGridClass({
      columns: { mobile: 1, desktop: 4 },
      rowGap: "md",
    });
    expect(className).toBe("studio-ui-grid studio-ui-grid-row-gap-md");
    expect(style).toEqual({
      "--studio-ui-grid-template-cols-mobile": "repeat(1, minmax(0, 1fr))",
      "--studio-ui-grid-template-cols-desktop": "repeat(4, minmax(0, 1fr))",
    });
  });
});

describe("splitGridProps", () => {
  it("separates grid props from other props", () => {
    const [grid, rest] = splitGridProps({
      columns: 3,
      rowGap: "md" as const,
      onClick: () => undefined,
    });
    expect(grid).toEqual({ columns: 3, rowGap: "md" });
    expect(rest).toEqual({ onClick: expect.any(Function) });
  });
});

describe("GRIDABLE_PROP_KEYS", () => {
  it("covers all keys of GridableProps", () => {
    const expected: Array<keyof GridableProps> = [
      "columns",
      "rows",
      "rowGap",
      "columnGap",
    ];
    expect([...GRIDABLE_PROP_KEYS].sort()).toEqual(expected.sort());
  });
});
