import { describe, expect, it } from "vitest";

import {
  FLEXABLE_PROP_KEYS,
  resolveFlexClass,
  splitFlexProps,
  type FlexableProps,
} from "./flex";

describe("resolveFlexClass — single values", () => {
  it("returns just baseClass when no props", () => {
    expect(resolveFlexClass({}, "studio-ui-stack")).toBe("studio-ui-stack");
  });

  it("align — emits studio-ui-flex-align-{value}", () => {
    expect(resolveFlexClass({ align: "start" }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-align-start",
    );
    expect(resolveFlexClass({ align: "center" }, "studio-ui-inline")).toBe(
      "studio-ui-inline studio-ui-flex-align-center",
    );
    expect(resolveFlexClass({ align: "baseline" }, "studio-ui-inline")).toBe(
      "studio-ui-inline studio-ui-flex-align-baseline",
    );
  });

  it("justify — emits studio-ui-flex-justify-{value}", () => {
    expect(resolveFlexClass({ justify: "between" }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-justify-between",
    );
    expect(resolveFlexClass({ justify: "evenly" }, "studio-ui-inline")).toBe(
      "studio-ui-inline studio-ui-flex-justify-evenly",
    );
  });

  it("wrap true → wrap, false → nowrap", () => {
    expect(resolveFlexClass({ wrap: true }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-wrap",
    );
    expect(resolveFlexClass({ wrap: false }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-nowrap",
    );
  });

  it("multiple props joined", () => {
    expect(
      resolveFlexClass(
        { align: "center", justify: "between", wrap: true },
        "studio-ui-inline",
      ),
    ).toBe(
      "studio-ui-inline studio-ui-flex-align-center studio-ui-flex-justify-between studio-ui-flex-wrap",
    );
  });
});

describe("resolveFlexClass — ResponsiveValue", () => {
  it("mobile-only object behaves as base (no bp prefix)", () => {
    expect(resolveFlexClass({ align: { mobile: "start" } }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-align-start",
    );
  });

  it("tablet-only object emits tablet-prefixed class", () => {
    expect(resolveFlexClass({ align: { tablet: "center" } }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-tablet-align-center",
    );
  });

  it("desktop-only", () => {
    expect(resolveFlexClass({ justify: { desktop: "between" } }, "studio-ui-inline")).toBe(
      "studio-ui-inline studio-ui-flex-desktop-justify-between",
    );
  });

  it("mixed mobile + desktop emits both", () => {
    expect(
      resolveFlexClass({ align: { mobile: "start", desktop: "center" } }, "studio-ui-stack"),
    ).toBe(
      "studio-ui-stack studio-ui-flex-align-start studio-ui-flex-desktop-align-center",
    );
  });

  it("all three breakpoints emit in order", () => {
    expect(
      resolveFlexClass(
        { justify: { mobile: "start", tablet: "center", desktop: "between" } },
        "studio-ui-inline",
      ),
    ).toBe(
      "studio-ui-inline studio-ui-flex-justify-start studio-ui-flex-tablet-justify-center studio-ui-flex-desktop-justify-between",
    );
  });

  it("wrap responsive — true at mobile, false at desktop", () => {
    expect(
      resolveFlexClass({ wrap: { mobile: true, desktop: false } }, "studio-ui-stack"),
    ).toBe("studio-ui-stack studio-ui-flex-wrap studio-ui-flex-desktop-nowrap");
  });

  it("wrap responsive — tablet false only", () => {
    expect(resolveFlexClass({ wrap: { tablet: false } }, "studio-ui-stack")).toBe(
      "studio-ui-stack studio-ui-flex-tablet-nowrap",
    );
  });

  it("multiple props mixed single + responsive", () => {
    expect(
      resolveFlexClass(
        {
          align: "center",
          justify: { tablet: "between" },
          wrap: { mobile: false, desktop: true },
        },
        "studio-ui-inline",
      ),
    ).toBe(
      "studio-ui-inline studio-ui-flex-align-center studio-ui-flex-tablet-justify-between studio-ui-flex-nowrap studio-ui-flex-desktop-wrap",
    );
  });

  it("undefined-keyed responsive object skips that bp", () => {
    expect(
      resolveFlexClass(
        { align: { mobile: undefined, desktop: "center" } },
        "studio-ui-stack",
      ),
    ).toBe("studio-ui-stack studio-ui-flex-desktop-align-center");
  });
});

describe("splitFlexProps", () => {
  it("separates flex props from other props", () => {
    const [flex, rest] = splitFlexProps({
      align: "center",
      justify: "between",
      onClick: () => undefined,
      title: "x",
    });
    expect(flex).toEqual({ align: "center", justify: "between" });
    expect(rest).toEqual({ onClick: expect.any(Function), title: "x" });
  });

  it("does not mutate input", () => {
    const input = { align: "center" as const, onClick: () => undefined };
    splitFlexProps(input);
    expect(input).toEqual({ align: "center", onClick: expect.any(Function) });
  });
});

describe("FLEXABLE_PROP_KEYS", () => {
  it("covers all keys of FlexableProps", () => {
    const expected: Array<keyof FlexableProps> = ["align", "justify", "wrap"];
    expect([...FLEXABLE_PROP_KEYS].sort()).toEqual(expected.sort());
  });
});
