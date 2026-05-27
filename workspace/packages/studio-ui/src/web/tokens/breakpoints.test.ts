import { describe, expect, it } from "vitest";

import {
  BREAKPOINTS,
  BREAKPOINT_MIN_WIDTH,
  BREAKPOINT_CLASS_PREFIX,
  isResponsiveObject,
  eachBreakpoint,
} from "./breakpoints";

describe("BREAKPOINTS", () => {
  it("has mobile / tablet / desktop in order", () => {
    expect([...BREAKPOINTS]).toEqual(["mobile", "tablet", "desktop"]);
  });
});

describe("BREAKPOINT_MIN_WIDTH", () => {
  it("declares min-width for tablet + desktop only (mobile is base)", () => {
    expect(BREAKPOINT_MIN_WIDTH.tablet).toBe("768px");
    expect(BREAKPOINT_MIN_WIDTH.desktop).toBe("1280px");
    expect("mobile" in BREAKPOINT_MIN_WIDTH).toBe(false);
  });
});

describe("BREAKPOINT_CLASS_PREFIX", () => {
  it("mobile prefix is empty (base class)", () => {
    expect(BREAKPOINT_CLASS_PREFIX.mobile).toBe("");
  });

  it("tablet / desktop have hyphen suffix for joining", () => {
    expect(BREAKPOINT_CLASS_PREFIX.tablet).toBe("tablet-");
    expect(BREAKPOINT_CLASS_PREFIX.desktop).toBe("desktop-");
  });
});

describe("isResponsiveObject", () => {
  it("true for plain object", () => {
    expect(isResponsiveObject({ mobile: "x" })).toBe(true);
  });

  it("false for string / number / undefined / null", () => {
    expect(isResponsiveObject("md")).toBe(false);
    expect(isResponsiveObject(undefined)).toBe(false);
    expect(isResponsiveObject(null as unknown as undefined)).toBe(false);
  });

  it("false for boolean", () => {
    expect(isResponsiveObject(true)).toBe(false);
    expect(isResponsiveObject(false)).toBe(false);
  });
});

describe("eachBreakpoint", () => {
  it("undefined → empty array", () => {
    expect(eachBreakpoint(undefined)).toEqual([]);
  });

  it("single value → one pair at mobile", () => {
    expect(eachBreakpoint("md")).toEqual([["mobile", "md"]]);
  });

  it("single boolean → one pair at mobile", () => {
    expect(eachBreakpoint(true)).toEqual([["mobile", true]]);
  });

  it("object with all keys → 3 pairs in mobile/tablet/desktop order", () => {
    expect(eachBreakpoint({ mobile: "a", tablet: "b", desktop: "c" })).toEqual([
      ["mobile", "a"],
      ["tablet", "b"],
      ["desktop", "c"],
    ]);
  });

  it("partial object → only defined keys, in canonical order", () => {
    expect(eachBreakpoint({ desktop: "x", mobile: "y" })).toEqual([
      ["mobile", "y"],
      ["desktop", "x"],
    ]);
  });

  it("undefined-keyed entries are skipped", () => {
    expect(eachBreakpoint({ mobile: undefined, tablet: "x" })).toEqual([["tablet", "x"]]);
  });
});
