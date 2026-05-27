import { describe, expect, it } from "vitest";

import { resolveInteractionClass } from "./interaction";

describe("resolveInteractionClass", () => {
  it("returns empty for no state", () => {
    expect(resolveInteractionClass({})).toBe("");
  });

  it("disabled only", () => {
    expect(resolveInteractionClass({ disabled: true })).toBe("studio-ui-interaction-disabled");
  });

  it("loading only", () => {
    expect(resolveInteractionClass({ loading: true })).toBe("studio-ui-interaction-loading");
  });

  it("both disabled and loading", () => {
    expect(resolveInteractionClass({ disabled: true, loading: true })).toBe(
      "studio-ui-interaction-disabled studio-ui-interaction-loading",
    );
  });

  it("false flags are equivalent to absent", () => {
    expect(resolveInteractionClass({ disabled: false, loading: false })).toBe("");
  });
});
