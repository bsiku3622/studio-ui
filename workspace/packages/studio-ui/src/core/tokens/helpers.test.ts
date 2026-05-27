import { describe, expect, it } from "vitest";

import { kebab, pathToCssVar, pathToVarRef, walkValues, buildVarTree } from "./helpers";

describe("kebab", () => {
  it("returns lowercased single word as-is", () => {
    expect(kebab("padding")).toBe("padding");
  });

  it("splits camelCase into kebab", () => {
    expect(kebab("paddingX")).toBe("padding-x");
    expect(kebab("borderFocus")).toBe("border-focus");
    expect(kebab("zIndex")).toBe("z-index");
  });

  it("does not emit leading dash for PascalCase", () => {
    expect(kebab("PaddingX")).toBe("padding-x");
  });
});

describe("pathToCssVar", () => {
  it("joins path with kebab + prefix", () => {
    expect(pathToCssVar(["shape", "height", "md"])).toBe("--studio-ui-shape-height-md");
  });

  it("kebabs camelCase segments", () => {
    expect(pathToCssVar(["shape", "paddingX", "lg"])).toBe("--studio-ui-shape-padding-x-lg");
  });
});

describe("pathToVarRef", () => {
  it("wraps with var()", () => {
    expect(pathToVarRef(["color", "fg"])).toBe("var(--studio-ui-color-fg)");
  });
});

describe("walkValues", () => {
  it("visits each string leaf with full path", () => {
    const visited: Array<[readonly string[], string]> = [];
    walkValues(
      { height: { md: "2rem", lg: "2.5rem" } },
      ["shape"],
      (path, value) => visited.push([path, value]),
    );
    expect(visited).toEqual([
      [["shape", "height", "md"], "2rem"],
      [["shape", "height", "lg"], "2.5rem"],
    ]);
  });

  it("skips non-string / non-object leaves", () => {
    const visited: string[] = [];
    walkValues(
      { a: "x", b: null as unknown as string, c: 42 as unknown as string },
      [],
      (_, v) => visited.push(v),
    );
    expect(visited).toEqual(["x"]);
  });
});

describe("buildVarTree", () => {
  it("produces same shape with var() refs at leaves", () => {
    const tree = buildVarTree({ height: { md: "2rem", lg: "2.5rem" } }, ["shape"]);
    expect(tree).toEqual({
      height: {
        md: "var(--studio-ui-shape-height-md)",
        lg: "var(--studio-ui-shape-height-lg)",
      },
    });
  });

  it("preserves nesting for deep trees", () => {
    const tree = buildVarTree(
      { a: { b: { c: "x" } } },
      ["root"],
    );
    expect(tree).toEqual({ a: { b: { c: "var(--studio-ui-root-a-b-c)" } } });
  });
});
