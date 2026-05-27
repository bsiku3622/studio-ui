import { describe, expect, it } from "vitest";

import { resolveShapeClass } from "./shape";

describe("resolveShapeClass", () => {
  it("returns empty when overrides undefined", () => {
    expect(resolveShapeClass()).toBe("");
  });

  it("returns empty when overrides object is empty", () => {
    expect(resolveShapeClass({})).toBe("");
  });

  it("emits a single override", () => {
    expect(resolveShapeClass({ padding: "md" })).toBe("studio-ui-shape-padding-md");
  });

  it("kebabs camelCase keys (paddingX → padding-x)", () => {
    expect(resolveShapeClass({ paddingX: "lg" })).toBe("studio-ui-shape-padding-x-lg");
    expect(resolveShapeClass({ paddingY: "sm" })).toBe("studio-ui-shape-padding-y-sm");
  });

  it("emits multiple overrides space-joined", () => {
    expect(resolveShapeClass({ padding: "md", radius: "lg", gap: "sm" })).toBe(
      "studio-ui-shape-padding-md studio-ui-shape-radius-lg studio-ui-shape-gap-sm",
    );
  });

  it("filters undefined values", () => {
    expect(resolveShapeClass({ padding: "md", radius: undefined })).toBe(
      "studio-ui-shape-padding-md",
    );
  });
});
