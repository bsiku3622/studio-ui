// PageFrame — Page 아키타입 템플릿. 위→아래로 긴 스크롤 페이지.
//
// App 과의 차이는 *nav chrome 의 종류* (아키타입 정의축, D1) :
//  - App  — 지속 nav chrome (sidebar/dock). 데스크톱 viewport 고정.
//  - Page  — marketing topbar. 모든 사이즈에서 *문서 스크롤* (D1).
//
// 본문은 *가운데 정렬 container* — PageFrame 이 넓은 좌우 거터 + 후한 세로
// 호흡을 소유한다 (editorial whitespace). 페이지 컨텐츠는 Stack 으로 직접 거주.
// header·body·footer 가 같은 container 폭에 정렬.
//
// nav chrome — breakpoint 자동 전환 (선택 불가, 최소 선택) :
//  - ≥768 (tablet/desktop) — topbar. brand · nav 링크 가로줄 · actions. sticky(기본).
//  - <768 (mobile)         — 헤더 햄버거 → 좌측 슬라이드 인 Drawer.
// dock 은 Page 에 무의미 (marketing 하단 탭바 아님) → 어휘 없음.
//
// nav 는 optional — brand + CTA 만 있는 marketing 페이지도 Page 다.

import { useState, type CSSProperties, type ReactNode } from "react";

import { Box, type BgEffect } from "../primitives";
import { bgEffectVariant } from "../primitives/Effect.css";
import { Badge, Icon, IconButton, NavItem } from "../atoms";
import { Drawer, HeaderNavBar, Sidebar } from "../components";
import { joinClass } from "../internal/joinClass";

import {
  type FrameNavItem,
  groupNav,
  useBreakpoint,
} from "./frame";
import {
  pageBody,
  pageDrawerClose,
  pageDrawerPanel,
  pageFooterBleed,
  pageFooterContainer,
  pageHeaderBar,
  pageHeaderBarSticky,
  pageHeaderInner,
  pageRoot,
} from "./PageFrame.css";

export type PageFrameProps = {
  // 좌상단 브랜드 자리 (로고 등). optional.
  brand?: ReactNode;
  // 1차 내비게이션 IA — data. desktop/tablet(≥768) 은 topbar 가로줄,
  // mobile(<768) 은 헤더 햄버거 → drawer 세로목록 으로 자동 전환 (선택 불가).
  // optional — brand + CTA 만 있는 marketing 페이지도 Page.
  nav?: ReadonlyArray<FrameNavItem>;
  activeNav?: string;
  onNavChange?: (id: string) => void;
  // 헤더 우측 자리 (CTA · sign-in 등). optional.
  header?: ReactNode;
  // 헤더 sticky 여부. 기본 true (문서 스크롤 중 chrome 고정).
  sticky?: boolean;
  // 헤더 bg effect — glass / noise / aurora (Box facet 와 동일 어휘).
  // marketing 페이지에서 sticky topbar 에 atmospheric 효과를 입힐 자리.
  headerBg?: BgEffect;
  // 페이지 footer band — full-bleed, Section 과 같은 container 폭. optional.
  footer?: ReactNode;
  // <Section> 시퀀스. PageFrame 은 padding 을 더하지 않는다 (Section 이 소유).
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const PageFrame = ({
  brand,
  nav,
  activeNav,
  onNavChange,
  header,
  sticky = true,
  headerBg,
  footer,
  children,
  className,
  style,
}: PageFrameProps) => {
  const bp = useBreakpoint();
  // ≥768 → topbar, <768 → drawer (자동, 선택 불가). Page 에 dock 은 무의미.
  const [drawerOpen, setDrawerOpen] = useState(false);

  const hasNav = nav !== undefined && nav.length > 0;
  const isDrawer = bp === "mobile" && hasNav;
  const showHeader =
    brand !== undefined || header !== undefined || hasNav;


  // ── drawer nav — group 별 세로 목록 (AppFrame sidebar 와 같은 시각) ──
  const renderDrawerNav = () => (
    <Sidebar grow style={{ width: "100%" }}>
      {groupNav(nav ?? []).map((g, gi) => (
        <Sidebar.Section key={g.title ?? `group-${gi}`} title={g.title}>
          {g.items.map((it) => (
            <NavItem
              key={it.id}
              icon={
                it.icon !== undefined ? (
                  <Icon size="md">{it.icon}</Icon>
                ) : undefined
              }
              active={activeNav === it.id}
              disabled={it.disabled}
              trailing={
                it.trailing !== undefined ? (
                  <Badge color="stone" variant="plain">
                    {it.trailing}
                  </Badge>
                ) : undefined
              }
              onClick={() => {
                onNavChange?.(it.id);
                setDrawerOpen(false);
              }}
            >
              {it.label}
            </NavItem>
          ))}
        </Sidebar.Section>
      ))}
    </Sidebar>
  );

  return (
    <Box className={joinClass(pageRoot, className)} style={style}>
      {showHeader && (
        <Box
          as="header"
          className={joinClass(
            sticky ? pageHeaderBarSticky : pageHeaderBar,
            headerBg !== undefined ? bgEffectVariant[headerBg] : undefined,
          )}
        >
          <Box className={pageHeaderInner}>
            <HeaderNavBar
              leading={
                isDrawer ? (
                  <IconButton
                    variant="ghost"
                    color="stone"
                    size="sm"
                    aria-label="Open navigation"
                    onClick={() => setDrawerOpen(true)}
                  >
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </IconButton>
                ) : undefined
              }
              brand={brand}
              items={!isDrawer && hasNav ? nav : undefined}
              active={activeNav}
              onActiveChange={onNavChange}
              trailing={header}
            />
          </Box>
        </Box>
      )}

      {/* body — bare. 폭·거터·세로 호흡은 <Section> 이 소유 (theory: PageFrame
          = Section 시퀀스의 부모, 본문 padding 0). */}
      <Box as="main" className={pageBody}>{children}</Box>

      {footer !== undefined && (
        <Box as="footer" className={pageFooterBleed}>
          <Box className={pageFooterContainer}>{footer}</Box>
        </Box>
      )}

      {isDrawer && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          side="left"
          closable={false}
          className={pageDrawerPanel}
        >
          <Box className={pageDrawerClose}>
            <IconButton
              color="stone"
              variant="ghost"
              size="sm"
              aria-label="Close navigation"
              onClick={() => setDrawerOpen(false)}
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </IconButton>
          </Box>
          {renderDrawerNav()}
        </Drawer>
      )}
    </Box>
  );
};
