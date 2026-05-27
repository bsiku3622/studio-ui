// Navbar — top header. brand · nav · actions 3 슬롯.
//
// 두 모드 :
//   (a) slot 모드  — nav prop 에 free-form ReactNode (커스텀 합성).
//   (b) data 모드  — items prop 에 NavbarItem[] (시스템이 내부에서 NavItem
//       inline 가로 row 로 렌더). active·onActiveChange 로 active state.
//
// data 모드는 *Frame 들이 헤더 nav 를 일관되게 그리도록 — AppFrame.headerNav
// 축과 PageFrame topbar 가 같은 row 렌더링(`renderNavbarItems`)을 공유.

import type { CSSProperties, ReactNode } from "react";

import { Box, Inline } from "../primitives";
import { Icon, NavItem } from "../atoms";
import { joinClass } from "../internal/joinClass";

import {
  headerNavScroll,
  headerNavScrollInner,
  headerNavStable,
  navbarActions,
  navbarBrand,
  navbarNav,
  navbarRoot,
} from "./Navbar.css";

// Navbar 의 data 모드 항목 — FrameNavItem 의 *수평 nav 관련 subset*.
// group/trailing 은 가로 row 에 의미 약함 → 포함 안 함.
export type NavbarItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
};

export type NavbarProps = {
  brand?: ReactNode;
  // (a) slot 모드 — free-form. items 와 동시 지정 시 nav 가 우선.
  nav?: ReactNode;
  // (b) data 모드 — items 가 있으면 내부에서 NavItem inline 가로 row 로 렌더.
  items?: ReadonlyArray<NavbarItem>;
  active?: string;
  onActiveChange?: (id: string) => void;
  actions?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

// items → NavItem inline 가로 row. 외부 callers (*Frame) 도 같은 모양으로
// header nav 를 그리도록 export.
export const renderNavbarItems = (
  items: ReadonlyArray<NavbarItem>,
  active?: string,
  onActiveChange?: (id: string) => void,
) => (
  <>
    {items.map((it) => (
      <NavItem
        key={it.id}
        variant="inline"
        active={active === it.id}
        disabled={it.disabled}
        icon={
          it.icon !== undefined ? <Icon size="sm">{it.icon}</Icon> : undefined
        }
        onClick={() => onActiveChange?.(it.id)}
      >
        {it.label}
      </NavItem>
    ))}
  </>
);

// HeaderNavBar — *Frame 헤더의 *canonical 내부 row*. AppFrame·PageFrame 이
// 같은 헤더를 공유하도록 컴포넌트 단에서 한 번 정의한다.
//
// 정렬 규칙 (한 곳에서 결정) :
//   [leading] [brand]  [── items ──]  [trailing]
//   - leading · brand · trailing : 고정 폭 (flex-shrink 0). 콘텐츠 안 잘림.
//   - items 자리 : 남는 공간 차지. 들어가면 가운데 정렬, 부족하면 가로 스크롤
//     (모든 항목 도달 가능). items 가 없으면 빈 spacer.
//
// 외부 bar (sticky · grid cell 등) 는 각 템플릿이 소유 — 여기는 row 만.
export type HeaderNavBarProps = {
  // brand 좌측 앞 (모바일 햄버거 등). optional.
  leading?: ReactNode;
  brand?: ReactNode;
  // global nav — data 모드. 빈 배열/미지정이면 nav row 없음.
  items?: ReadonlyArray<NavbarItem>;
  active?: string;
  onActiveChange?: (id: string) => void;
  // 우측 자리 (actions · account · CTA). optional.
  trailing?: ReactNode;
};

export const HeaderNavBar = ({
  leading,
  brand,
  items,
  active,
  onActiveChange,
  trailing,
}: HeaderNavBarProps) => {
  const hasItems = items !== undefined && items.length > 0;
  return (
    <>
      {leading !== undefined && <Box className={headerNavStable}>{leading}</Box>}
      {brand !== undefined && <Box className={headerNavStable}>{brand}</Box>}
      <Box className={headerNavScroll}>
        {hasItems && (
          <Box className={headerNavScrollInner}>
            <Inline gap="xl">
              {renderNavbarItems(items, active, onActiveChange)}
            </Inline>
          </Box>
        )}
      </Box>
      {trailing !== undefined && (
        <Box className={headerNavStable}>{trailing}</Box>
      )}
    </>
  );
};

export const Navbar = ({
  brand,
  nav,
  items,
  active,
  onActiveChange,
  actions,
  className,
  style,
}: NavbarProps) => {
  // slot 모드 우선 — 둘 다 주면 nav 가 이김 (backward compat).
  const navNode =
    nav ??
    (items !== undefined
      ? renderNavbarItems(items, active, onActiveChange)
      : undefined);

  return (
    <Box as="nav" className={joinClass(navbarRoot, className)} style={style}>
      {brand && <Box className={navbarBrand}>{brand}</Box>}
      {navNode && <Box className={navbarNav}>{navNode}</Box>}
      {actions && <Box className={navbarActions}>{actions}</Box>}
    </Box>
  );
};
