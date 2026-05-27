import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside } from "../internal/recipes";

// Select — listbox content + option items.
// Menu.css 의 visual 어휘(menuRoot/menuItem)와 거의 같지만 *의미론은 다르다*:
// Menu = action menu (role=menu/menuitem · 이벤트), Select = single-select listbox
// (role=listbox/option · aria-selected). 시각 일치를 위해 같은 토큰들을 직접
// 참조하되 css class 는 분리 — 한 쪽 시각이 바뀌어도 다른 쪽이 자동으로 안 끌려간다.
//
// active-descendant 패턴: focus 는 combobox button 에 머무르고, 옵션의 하이라이트는
// `data-active="true"` 로 그린다. hover (마우스) 와 동일 시각.

export const selectListbox = style({
  minWidth: tokens.shapes.width.md.layout,
  padding: tokens.shapes.padding.xs.layout,
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.xs,
  outline: "none",
});

export const selectOption = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  width: "100%",
  height: tokens.shapes.height.md.interaction,
  paddingLeft: tokens.shapes.padding.sm.interaction,
  paddingRight: tokens.shapes.padding.sm.interaction,
  borderRadius: tokens.shapes.radius.interaction,
  fontSize: tokens.text.variant.body.size,
  fontFamily: "inherit",
  fontWeight: 400,
  color: tokens.color.semantic.fg,
  background: "transparent",
  cursor: "pointer",
  textAlign: "left",
  outline: "none",
  userSelect: "none",
  selectors: {
    "&[aria-disabled='true']": {
      cursor: "not-allowed",
      color: tokens.color.semantic.fgMuted,
    },
    // mouse hover + keyboard active-descendant 동일 시각.
    "&:hover:not([aria-disabled='true'])": {
      background: tokens.color.surface.subtle,
    },
    "&[data-active='true']:not([aria-disabled='true'])": {
      background: tokens.color.surface.subtle,
    },
    "&:focus-visible": focusRingInside,
  },
});

export const selectOptionSelected = style({
  fontWeight: 500,
});

export const selectOptionIcon = style({
  display: "inline-flex",
  flexShrink: 0,
});

export const selectOptionLabel = style({
  flex: 1,
  textAlign: "left",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const selectOptionCheck = style({
  flexShrink: 0,
  color: tokens.color.semantic.fgMuted,
});
