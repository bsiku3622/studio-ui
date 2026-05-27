import { describe, expect, it } from "vitest";

import { resolveTextClass } from "./text";

describe("resolveTextClass", () => {
  it("emits class for body variant", () => {
    expect(resolveTextClass("body")).toBe("studio-ui-text-body");
  });

  it("emits class for display variant", () => {
    expect(resolveTextClass("display")).toBe("studio-ui-text-display");
  });
});
