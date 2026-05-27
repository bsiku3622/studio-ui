import { describe, expect, it } from "vitest";

import { resolveColorClassnames } from "./color";

describe("resolveColorClassnames", () => {
  it("emits accent class for accent color + variant", () => {
    expect(resolveColorClassnames("terracotta", "solid")).toBe(
      "studio-ui-accent-terracotta-solid",
    );
  });

  it("emits surface class for surface color + variant", () => {
    expect(resolveColorClassnames("canvas", "solid")).toBe(
      "studio-ui-surface-canvas-solid",
    );
    expect(resolveColorClassnames("elevated", "outline")).toBe(
      "studio-ui-surface-elevated-outline",
    );
  });

  it("default status falls back to color path", () => {
    expect(resolveColorClassnames("sage", "tonal", "default")).toBe(
      "studio-ui-accent-sage-tonal",
    );
  });

  it("non-default status overrides color path with status + variant + status modifier", () => {
    expect(resolveColorClassnames("terracotta", "solid", "error")).toBe(
      "studio-ui-color-status-error-solid studio-ui-status-error",
    );
  });

  it("non-default status is independent of color prop", () => {
    const errA = resolveColorClassnames("terracotta", "ghost", "warning");
    const errB = resolveColorClassnames("canvas", "ghost", "warning");
    expect(errA).toBe(errB);
  });
});
