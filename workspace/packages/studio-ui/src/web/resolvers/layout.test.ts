import { describe, expect, it } from "vitest";

import {
  LAYOUTABLE_PROP_KEYS,
  resolveLayoutClass,
  splitLayoutProps,
  type LayoutableProps,
} from "./layout";

describe("resolveLayoutClass", () => {
  it("returns empty for no props", () => {
    expect(resolveLayoutClass({})).toBe("");
  });

  it("self size — width / height / minWidth / maxWidth / minHeight", () => {
    expect(resolveLayoutClass({ width: "full" })).toBe("studio-ui-layout-width-full");
    expect(resolveLayoutClass({ height: "md" })).toBe("studio-ui-layout-height-md");
    expect(resolveLayoutClass({ minWidth: "sm" })).toBe("studio-ui-layout-min-width-sm");
    expect(resolveLayoutClass({ maxWidth: "lg" })).toBe("studio-ui-layout-max-width-lg");
    expect(resolveLayoutClass({ minHeight: "xs" })).toBe("studio-ui-layout-min-height-xs");
  });

  it("self place — position / inset / zIndex", () => {
    expect(resolveLayoutClass({ position: "fixed" })).toBe("studio-ui-layout-position-fixed");
    expect(resolveLayoutClass({ inset: "md" })).toBe("studio-ui-layout-inset-md");
    expect(resolveLayoutClass({ insetTop: "sm" })).toBe("studio-ui-layout-inset-top-sm");
    expect(resolveLayoutClass({ insetRight: "sm" })).toBe("studio-ui-layout-inset-right-sm");
    expect(resolveLayoutClass({ insetBottom: "sm" })).toBe("studio-ui-layout-inset-bottom-sm");
    expect(resolveLayoutClass({ insetLeft: "sm" })).toBe("studio-ui-layout-inset-left-sm");
    expect(resolveLayoutClass({ zIndex: "overlay" })).toBe("studio-ui-layout-z-overlay");
  });

  it("self flow — colSpan (grid 자식)", () => {
    expect(resolveLayoutClass({ colSpan: 7 })).toBe("studio-ui-layout-col-span-7");
    expect(resolveLayoutClass({ colSpan: { desktop: 4 } })).toBe(
      "studio-ui-layout-desktop-col-span-4",
    );
  });

  it("self tilt — magnitude + signed direction", () => {
    expect(resolveLayoutClass({ tilt: "sm" })).toBe("studio-ui-layout-tilt-sm");
    expect(resolveLayoutClass({ tilt: "-md" })).toBe("studio-ui-layout-tilt--md");
  });

  it("inset '0' literal is preserved (not falsy-skipped)", () => {
    expect(resolveLayoutClass({ inset: "0" })).toBe("studio-ui-layout-inset-0");
    expect(resolveLayoutClass({ insetTop: "0" })).toBe("studio-ui-layout-inset-top-0");
  });

  it("self flow — grow / shrink / selfAlign", () => {
    expect(resolveLayoutClass({ grow: true })).toBe("studio-ui-layout-grow");
    expect(resolveLayoutClass({ grow: false })).toBe("");
    expect(resolveLayoutClass({ shrink: false })).toBe("studio-ui-layout-no-shrink");
    expect(resolveLayoutClass({ shrink: true })).toBe("");
    expect(resolveLayoutClass({ selfAlign: "center" })).toBe(
      "studio-ui-layout-self-align-center",
    );
  });

  it("self container — clip / scroll", () => {
    expect(resolveLayoutClass({ clip: true })).toBe("studio-ui-layout-clip");
    expect(resolveLayoutClass({ clip: false })).toBe("");
    expect(resolveLayoutClass({ scroll: "y" })).toBe("studio-ui-layout-scroll-y");
    expect(resolveLayoutClass({ scroll: "both" })).toBe("studio-ui-layout-scroll-both");
    expect(resolveLayoutClass({ scroll: "none" })).toBe("");
  });

  it("self appearance — srOnly", () => {
    expect(resolveLayoutClass({ srOnly: true })).toBe("studio-ui-layout-sr-only");
    expect(resolveLayoutClass({ srOnly: false })).toBe("");
  });

  it("combines multiple props space-joined", () => {
    const out = resolveLayoutClass({
      width: "md",
      position: "fixed",
      zIndex: "overlay",
      grow: true,
      clip: true,
    });
    expect(out.split(" ")).toEqual([
      "studio-ui-layout-width-md",
      "studio-ui-layout-position-fixed",
      "studio-ui-layout-z-overlay",
      "studio-ui-layout-grow",
      "studio-ui-layout-clip",
    ]);
  });
});

describe("resolveLayoutClass — ResponsiveValue", () => {
  it("mobile-only object behaves as base class (no breakpoint prefix)", () => {
    expect(resolveLayoutClass({ width: { mobile: "full" } })).toBe(
      "studio-ui-layout-width-full",
    );
  });

  it("tablet-only object emits tablet-prefixed class", () => {
    expect(resolveLayoutClass({ width: { tablet: "lg" } })).toBe(
      "studio-ui-layout-tablet-width-lg",
    );
  });

  it("desktop-only object emits desktop-prefixed class", () => {
    expect(resolveLayoutClass({ width: { desktop: "xl" } })).toBe(
      "studio-ui-layout-desktop-width-xl",
    );
  });

  it("mixed mobile + desktop emits base + desktop classes (cascading override)", () => {
    expect(resolveLayoutClass({ width: { mobile: "full", desktop: "lg" } })).toBe(
      "studio-ui-layout-width-full studio-ui-layout-desktop-width-lg",
    );
  });

  it("all three viewports emit all three classes in order", () => {
    expect(
      resolveLayoutClass({ width: { mobile: "full", tablet: "md", desktop: "lg" } }),
    ).toBe(
      "studio-ui-layout-width-full studio-ui-layout-tablet-width-md studio-ui-layout-desktop-width-lg",
    );
  });

  it("boolean prop responsive — clip object", () => {
    expect(resolveLayoutClass({ clip: { mobile: true } })).toBe("studio-ui-layout-clip");
    expect(resolveLayoutClass({ clip: { tablet: true } })).toBe(
      "studio-ui-layout-tablet-clip",
    );
    expect(
      resolveLayoutClass({ clip: { mobile: true, desktop: false } }),
    ).toBe("studio-ui-layout-clip");
  });

  it("boolean inverted — shrink false at tablet", () => {
    expect(resolveLayoutClass({ shrink: { tablet: false } })).toBe(
      "studio-ui-layout-tablet-no-shrink",
    );
  });

  it("compound prop name (inset-top, self-align) — bp prefix goes before root", () => {
    expect(resolveLayoutClass({ insetTop: { tablet: "md" } })).toBe(
      "studio-ui-layout-tablet-inset-top-md",
    );
    expect(resolveLayoutClass({ selfAlign: { desktop: "center" } })).toBe(
      "studio-ui-layout-desktop-self-align-center",
    );
  });

  it("scroll 'none' is filtered at every breakpoint", () => {
    expect(
      resolveLayoutClass({ scroll: { mobile: "y", tablet: "none", desktop: "both" } }),
    ).toBe("studio-ui-layout-scroll-y studio-ui-layout-desktop-scroll-both");
  });

  it("multiple props mixed single + responsive", () => {
    const out = resolveLayoutClass({
      width: { mobile: "full", desktop: "lg" },
      padding: undefined, // not a layout prop
      grow: true,
      inset: { tablet: "md" },
    } as LayoutableProps);
    expect(out.split(" ")).toEqual([
      "studio-ui-layout-width-full",
      "studio-ui-layout-desktop-width-lg",
      "studio-ui-layout-tablet-inset-md",
      "studio-ui-layout-grow",
    ]);
  });

  it("undefined-keyed responsive object emits nothing for that breakpoint", () => {
    expect(resolveLayoutClass({ width: { tablet: undefined, desktop: "lg" } })).toBe(
      "studio-ui-layout-desktop-width-lg",
    );
  });
});

describe("splitLayoutProps", () => {
  it("separates layout props from other props", () => {
    const [layout, rest] = splitLayoutProps({
      width: "md",
      onClick: () => undefined,
      title: "x",
      grow: true,
    });
    expect(layout).toEqual({ width: "md", grow: true });
    expect(rest).toEqual({ onClick: expect.any(Function), title: "x" });
  });

  it("returns empty layout when no layout props present", () => {
    const [layout, rest] = splitLayoutProps({ onClick: () => undefined });
    expect(layout).toEqual({});
    expect(rest).toEqual({ onClick: expect.any(Function) });
  });

  it("does not mutate the input object", () => {
    const input = { width: "md" as const, onClick: () => undefined };
    splitLayoutProps(input);
    expect(input).toEqual({ width: "md", onClick: expect.any(Function) });
  });

  it("includes srOnly in extracted layout props", () => {
    const [layout] = splitLayoutProps({ srOnly: true, onClick: () => undefined });
    expect(layout).toEqual({ srOnly: true });
  });
});

describe("LAYOUTABLE_PROP_KEYS", () => {
  it("covers all keys of LayoutableProps (compile-time check at type level, runtime sanity here)", () => {
    // 변경 감지 — prop 추가 시 둘 다 갱신되어야 함.
    const expected: Array<keyof LayoutableProps> = [
      "width",
      "height",
      "minWidth",
      "maxWidth",
      "minHeight",
      "position",
      "inset",
      "insetTop",
      "insetRight",
      "insetBottom",
      "insetLeft",
      "zIndex",
      "tilt",
      "colSpan",
      "grow",
      "shrink",
      "selfAlign",
      "clip",
      "scroll",
      "srOnly",
    ];
    expect([...LAYOUTABLE_PROP_KEYS].sort()).toEqual(expected.sort());
  });
});
