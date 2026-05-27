import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { LAYOUTABLE_PROP_KEYS } from "../resolvers/layout";
import { Box } from "./Box";

// Box 는 layout prop 을 *명시적으로 destructure* 해서 resolveLayoutClass 에
// 넘긴다. LayoutableProps 에 새 키를 추가하고 Box destructure 에 빠뜨리면
// prop 이 조용히 ...rest → DOM 으로 새어 무효가 된다 (colSpan·tilt 가 실제로
// 이렇게 무효였다). 이 테스트가 그 drift 를 잡는다.

// 각 layoutable 키의 대표 유효값 + 기대 클래스 root.
const SAMPLE: Record<string, { value: unknown; cls: string }> = {
  width: { value: "full", cls: "studio-ui-layout-width-full" },
  height: { value: "full", cls: "studio-ui-layout-height-full" },
  minWidth: { value: "0", cls: "studio-ui-layout-min-width-0" },
  maxWidth: { value: "sm", cls: "studio-ui-layout-max-width-sm" },
  minHeight: { value: "xs", cls: "studio-ui-layout-min-height-xs" },
  position: { value: "fixed", cls: "studio-ui-layout-position-fixed" },
  inset: { value: "md", cls: "studio-ui-layout-inset-md" },
  insetTop: { value: "sm", cls: "studio-ui-layout-inset-top-sm" },
  insetRight: { value: "sm", cls: "studio-ui-layout-inset-right-sm" },
  insetBottom: { value: "sm", cls: "studio-ui-layout-inset-bottom-sm" },
  insetLeft: { value: "sm", cls: "studio-ui-layout-inset-left-sm" },
  zIndex: { value: "overlay", cls: "studio-ui-layout-z-overlay" },
  tilt: { value: "sm", cls: "studio-ui-layout-tilt-sm" },
  colSpan: { value: 7, cls: "studio-ui-layout-col-span-7" },
  grow: { value: true, cls: "studio-ui-layout-grow" },
  shrink: { value: false, cls: "studio-ui-layout-no-shrink" },
  selfAlign: { value: "center", cls: "studio-ui-layout-self-align-center" },
  clip: { value: true, cls: "studio-ui-layout-clip" },
  scroll: { value: "y", cls: "studio-ui-layout-scroll-y" },
  srOnly: { value: true, cls: "studio-ui-layout-sr-only" },
};

describe("Box — layout prop forwarding (destructure drift guard)", () => {
  it("every LAYOUTABLE_PROP_KEYS entry is forwarded to a layout class", () => {
    for (const key of LAYOUTABLE_PROP_KEYS) {
      const sample = SAMPLE[key];
      if (!sample) throw new Error(`SAMPLE missing for "${key}"`);
      const html = renderToStaticMarkup(
        createElement(Box, { [key]: sample.value }),
      );
      expect(html, `Box dropped layout prop "${key}"`).toContain(sample.cls);
    }
  });

  it("colSpan / tilt do not leak as raw DOM attributes", () => {
    const html = renderToStaticMarkup(
      createElement(Box, { colSpan: 7, tilt: "sm" }),
    );
    expect(html).not.toMatch(/\scolspan=/i);
    expect(html).not.toMatch(/\stilt=/i);
  });
});
