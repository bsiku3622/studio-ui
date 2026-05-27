// AppFrame — App 아키타입 템플릿 (*Frame 패밀리).
//
// ── 3 nav category × 5 chrome 축 ─────────────────────────────────────────────
//
// Navigation 을 *목적지* 로 분류한다 (한 웹사이트가 여러 앱을 포함한다고 가정) :
//
//   local   — 앱 *내부* 의 IA. "이 앱 안 어디로".
//   global  — 사이트 안 *앱들* 사이 이동. "어느 앱으로".
//   account — 유저 본인 자리 (계정 · 설정 · 로그아웃). 제 3 의 nav.
//
// 각 category 는 data — `{ items, active?, onChange? }` (account 는 free-form).
//
// chrome 5 축은 *어느 자리에 무엇을 그릴지* 의 toggle. 각 축은
// `boolean | "local" | "global"` :
//   - false / 미지정 → 끔
//   - true           → 켬 + *recommended kind* (아래 표)
//   - "local"|"global" → 켬 + 명시 kind
//
//   chrome              사이즈      기본    recommended kind
//   desktopSidebar      desktop     on      local    (펼쳐진 패널 — 앱 IA)
//   desktopHeaderNav    desktop     off     global   (top tabs — 앱 사이)
//   brandNav            전 사이즈   off     global   (brand 클릭 Popover)
//   mobileDrawer        mobile      on      local    (햄버거 → 좌측 패널)
//   mobileDock          mobile      off     local    (하단 3~5 tab)
//
// → 흔한 SaaS (desktop sidebar + mobile drawer, 둘 다 local) 는 chrome prop
//   0 개 + `local` data 만으로 나온다. global 이 필요한 사이트는 `global` data
//   + `brandNav` (전 사이즈라 모바일 global 자리도 겸함).
//
// brandNav ↔ desktopHeaderNav — 둘 다 global 을 보여주는 *대안* 이다. 같이
//   켜지 말 것 (global 진입점이 둘이라 중복). desktopHeaderNav 를 쓰면 global
//   이 헤더에 펼쳐져 있으니 brand 는 global 트리거일 필요가 없다 — 이때 brand
//   는 *home 링크* 로 둔다 (brand 슬롯이 free-form 이라 소비자가 link 로 감싼다.
//   시스템 prop 추가 0). brandNav 쪽은 brand 가 곧 global 트리거.
//
// account 는 *고정* — 헤더 맨 우측 아바타 트리거, 클릭 → Popover. 위치/트리거는
// 시스템이 소유, 내용(menu)만 free-form.
//
// brandMenu — brand Popover 의 *추가* free-form (workspace switcher 등).
//   brandNav 켜짐 : nav 메뉴 뒤(divider)에 이어 붙음.
//   brandNav 꺼짐 : brandMenu 단독으로 brand Popover 내용.

import {
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { Box, Inline, Stack, Text } from "../primitives";
import { Badge, Divider, Icon, IconButton, NavItem, Spacer } from "../atoms";
import { Popover } from "../molecules";
import { Dock, Drawer, HeaderNavBar, Sidebar } from "../components";
import { joinClass } from "../internal/joinClass";
import { tokens } from "../tokens";

import {
  type FrameNavItem,
  groupNav,
  useBreakpoint,
} from "./frame";

import {
  contentAsideGrid,
  contentAsideMain,
  contentFlow,
  contentFlowDock,
  contentLocked,
  headerBar,
  headerBarSticky,
  navColumn,
  navDrawerHeader,
  navDrawerPanel,
  RAIL_WIDTH,
  shellFlow,
  shellLocked,
} from "./AppFrame.css";

// nav 데이터 타입은 App·Page 공유 — 정규명은 FrameNavItem.
export type AppFrameNavItem = FrameNavItem;

// chrome 축 값 — boolean(켬/끔 + recommended kind) 또는 명시 kind.
export type NavKind = "local" | "global";
export type ChromeFlag = boolean | NavKind;

// nav category data — local · global 공통 모양.
export type FrameNavGroup = {
  items: ReadonlyArray<AppFrameNavItem>;
  active?: string;
  onChange?: (id: string) => void;
};

// account category — 유저 자리. trigger 는 시스템이 Popover 로 감쌈.
export type AppFrameAccount = {
  // 헤더 맨 우측 트리거 (아바타 등).
  trigger: ReactNode;
  // 클릭 시 Popover 내용 (계정 카드 · 설정 · 로그아웃 등). 미지정 시 정적.
  menu?: ReactNode;
};

export type AppFrameProps = {
  // ── 헤더 좌상단 브랜드 ──
  brand?: ReactNode;
  // brand Popover 의 추가 free-form (brandNav 와 무관하게 가능).
  brandMenu?: ReactNode;
  // ── 헤더 우측 free-form (검색 · 알림 등) ──
  header?: ReactNode;

  // ── 3 nav category — data ──
  local?: FrameNavGroup;
  global?: FrameNavGroup;
  account?: AppFrameAccount;

  // ── 5 chrome 축 ──
  desktopSidebar?: ChromeFlag; // 기본 on,  rec local
  desktopHeaderNav?: ChromeFlag; // 기본 off, rec global
  brandNav?: ChromeFlag; //         기본 off, rec global. 전 사이즈
  mobileDrawer?: ChromeFlag; //     기본 on,  rec local
  mobileDock?: ChromeFlag; //       기본 off, rec local

  // desktop sidebar 접기(active 재클릭 → icon-only rail) 허용 여부. 기본 true.
  // false 면 rail 모드 자체가 없음 — active 재클릭도 그냥 유지(접기 없음).
  sidebarFoldable?: boolean;

  // sidebar/drawer 하단 promo 자리 (Pro plan card 등) — local 패널 furniture.
  navBottom?: ReactNode;
  // collapsed rail (4rem) 의 navBottom 압축 자리.
  navBottomRail?: ReactNode;
  // 2차 패널 (목차 · 필터 등).
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

// chrome 축 → kind 해석. flag 미지정 시 defaultOn, true 면 recommended kind.
const resolveKind = (
  flag: ChromeFlag | undefined,
  defaultOn: boolean,
  recommended: NavKind,
): NavKind | null => {
  const raw = flag === undefined ? defaultOn : flag;
  if (raw === false) return null;
  if (raw === true) return recommended;
  return raw;
};

export const AppFrame = ({
  brand,
  brandMenu,
  header,
  local,
  global,
  account,
  desktopSidebar,
  desktopHeaderNav,
  brandNav,
  mobileDrawer,
  mobileDock,
  sidebarFoldable = true,
  navBottom,
  navBottomRail,
  aside,
  children,
  className,
  style,
}: AppFrameProps) => {
  const bp = useBreakpoint();
  const isMobile = bp === "mobile";
  const [collapsed, setCollapsed] = useState(false);
  const [brandOpen, setBrandOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // kind → data group. 데이터 없으면 undefined.
  const groupFor = (kind: NavKind | null): FrameNavGroup | undefined => {
    if (kind === "local") return local;
    if (kind === "global") return global;
    return undefined;
  };
  // chrome 축 → 렌더할 group. kind 가 켜졌고 + data 가 있고 + 항목이 있을 때만.
  const chromeGroup = (
    flag: ChromeFlag | undefined,
    defaultOn: boolean,
    recommended: NavKind,
  ): FrameNavGroup | null => {
    const kind = resolveKind(flag, defaultOn, recommended);
    if (kind === null) return null;
    const g = groupFor(kind);
    return g !== undefined && g.items.length > 0 ? g : null;
  };

  // ── 5 chrome 해석 — 각 축이 렌더할 group (또는 null) ──
  const sidebarGroup = !isMobile
    ? chromeGroup(desktopSidebar, true, "local")
    : null;
  const headerNavGroup = !isMobile
    ? chromeGroup(desktopHeaderNav, false, "global")
    : null;
  const brandNavGroup = chromeGroup(brandNav, false, "global");
  const drawerGroup = isMobile
    ? chromeGroup(mobileDrawer, true, "local")
    : null;
  const dockGroup = isMobile ? chromeGroup(mobileDock, false, "local") : null;

  const showSidebar = sidebarGroup !== null;
  const showHeaderNav = headerNavGroup !== null;
  const showDrawer = drawerGroup !== null;
  const showDock = dockGroup !== null;
  // brand 가 클릭 nav 진입점? brand 가 있고 brandNav 가 해석돼야.
  const brandAsNav = brand !== undefined && brandNavGroup !== null;
  // 헤더 필요 — brand·header·account 가 있거나, drawer/headerNav 가 필요할 때.
  const showHeader =
    brand !== undefined ||
    header !== undefined ||
    account !== undefined ||
    showDrawer ||
    showHeaderNav;
  // viewport 고정 grid (desktop sidebar) vs 문서 스크롤.
  const locked = showSidebar;

  // ── sidebar 클릭 — collapse 토글 어휘 ──
  //   foldable 면: active 재클릭 → collapsed 토글, 다른 항목 → active + expand.
  //   foldable 아니면: 항상 active 변경만 (rail 없음).
  const handleSidebarClick = (group: FrameNavGroup, id: string) => {
    if (!sidebarFoldable) {
      group.onChange?.(id);
      return;
    }
    if (group.active === id) {
      setCollapsed((v) => !v);
      return;
    }
    group.onChange?.(id);
    setCollapsed(false);
  };

  // ── full-panel nav 렌더러 (sidebar · drawer 공유) ──
  // railMode: collapsed sidebar 의 icon-only rail.
  // onSelect: drawer — 항목 누르면 drawer 닫기 (collapse 어휘 없음).
  const renderPanel = (
    group: FrameNavGroup,
    { railMode = false, onSelect }: { railMode?: boolean; onSelect?: () => void } = {},
  ) => {
    const onItem = (id: string) => {
      if (onSelect) {
        group.onChange?.(id);
        onSelect();
      } else {
        handleSidebarClick(group, id);
      }
    };

    if (railMode) {
      return (
        <Sidebar grow style={{ width: "100%" }}>
          <Stack gap="xs" align="center">
            {group.items.map((it) => {
              const isActive = group.active === it.id;
              return (
                <IconButton
                  key={it.id}
                  color={isActive ? "primary" : "stone"}
                  variant={isActive ? "plain" : "ghost"}
                  size="md"
                  aria-label={it.label}
                  aria-current={isActive ? "page" : undefined}
                  disabled={it.disabled}
                  onClick={() => onItem(it.id)}
                >
                  {it.icon}
                </IconButton>
              );
            })}
          </Stack>
          {navBottomRail !== undefined && (
            <Sidebar.Bottom>
              <Stack gap="xs" align="center">
                {navBottomRail}
              </Stack>
            </Sidebar.Bottom>
          )}
        </Sidebar>
      );
    }
    return (
      <Sidebar grow style={{ width: "100%" }}>
        {groupNav(group.items).map((g, gi) => (
          <Sidebar.Section key={g.title ?? `group-${gi}`} title={g.title}>
            {g.items.map((it) => (
              <NavItem
                key={it.id}
                icon={
                  it.icon !== undefined ? (
                    <Icon size="md">{it.icon}</Icon>
                  ) : undefined
                }
                active={group.active === it.id}
                disabled={it.disabled}
                trailing={
                  it.trailing !== undefined ? (
                    <Badge color="stone" variant="plain">
                      {it.trailing}
                    </Badge>
                  ) : undefined
                }
                onClick={() => onItem(it.id)}
              >
                {it.label}
              </NavItem>
            ))}
          </Sidebar.Section>
        ))}
        {navBottom !== undefined && (
          <Sidebar.Bottom>{navBottom}</Sidebar.Bottom>
        )}
      </Sidebar>
    );
  };

  // ── brand Popover 의 nav 메뉴 — 같은 IA 를 compact 어휘로 ──
  // group title = overline, 항목 클릭 = active 변경 + popover 닫기.
  // 아이콘은 sm — full panel 의 md 보다 한 단 작게 (compact 어휘).
  const renderNavMenu = (group: FrameNavGroup) => (
    <Stack gap="sm">
      {groupNav(group.items).map((g, gi) => (
        <Stack gap="xs" key={g.title ?? `group-${gi}`}>
          {g.title !== undefined && (
            <Text variant="overline" muted>
              {g.title}
            </Text>
          )}
          {g.items.map((it) => (
            <NavItem
              key={it.id}
              icon={
                it.icon !== undefined ? (
                  <Icon size="sm">{it.icon}</Icon>
                ) : undefined
              }
              active={group.active === it.id}
              disabled={it.disabled}
              trailing={
                it.trailing !== undefined ? (
                  <Badge color="stone" variant="plain">
                    {it.trailing}
                  </Badge>
                ) : undefined
              }
              onClick={() => {
                group.onChange?.(it.id);
                setBrandOpen(false);
              }}
            >
              {it.label}
            </NavItem>
          ))}
        </Stack>
      ))}
    </Stack>
  );

  // popover shell — brand/account Popover 의 공통 컨테이너. compact-by-default.
  // 소비자(brandMenu/account.menu)는 raw 컨텐츠만 넘긴다 — padding/minWidth
  // 어휘 누수 0.
  const popoverShell = (content: ReactNode) => (
    <Box padding="xs" minWidth="md">
      {content}
    </Box>
  );

  // ── brand —
  //   brandAsNav : 클릭 → nav Popover. brandMenu 있으면 nav 뒤(divider) append.
  //   brandAsNav 아니고 brandMenu 있음 : 클릭 → brandMenu 단독 Popover.
  //   둘 다 없음 : 정적.
  const brandNode =
    brand === undefined ? null : brandAsNav ? (
      <Popover.Root open={brandOpen} onOpenChange={setBrandOpen}>
        <Popover.Trigger>
          <Box style={{ cursor: "pointer" }}>{brand}</Box>
        </Popover.Trigger>
        <Popover.Content>
          {popoverShell(
            <>
              {renderNavMenu(brandNavGroup!)}
              {brandMenu !== undefined && (
                <>
                  <Divider />
                  {brandMenu}
                </>
              )}
            </>,
          )}
        </Popover.Content>
      </Popover.Root>
    ) : brandMenu === undefined ? (
      <Box>{brand}</Box>
    ) : (
      <Popover.Root open={brandOpen} onOpenChange={setBrandOpen}>
        <Popover.Trigger>
          <Box style={{ cursor: "pointer" }}>{brand}</Box>
        </Popover.Trigger>
        <Popover.Content>{popoverShell(brandMenu)}</Popover.Content>
      </Popover.Root>
    );

  // ── account — 헤더 맨 우측 (brand 의 우측 대칭). menu 있으면 클릭 Popover. ──
  const accountNode =
    account === undefined ? null : account.menu === undefined ? (
      <Box>{account.trigger}</Box>
    ) : (
      <Popover.Root open={accountOpen} onOpenChange={setAccountOpen}>
        <Popover.Trigger>
          <Box style={{ cursor: "pointer" }}>{account.trigger}</Box>
        </Popover.Trigger>
        <Popover.Content>{popoverShell(account.menu)}</Popover.Content>
      </Popover.Root>
    );

  // brand 가 헤더에 보이는가 — brandAsNav 면 항상 헤더 (전 사이즈 트리거).
  // 그 외 drawer 가 있으면 brand 는 drawer 패널 안으로 (헤더엔 햄버거만).
  const brandInHeader = !showDrawer || brandAsNav;

  // 헤더 우측 자리 — header(액션) + account. HeaderNavBar 의 trailing 슬롯.
  const headerTrailing =
    header !== undefined || accountNode !== null ? (
      <Inline gap="lg">
        {header !== undefined && <Box>{header}</Box>}
        {accountNode}
      </Inline>
    ) : undefined;

  // *Frame 공유 헤더 row — PageFrame 과 같은 HeaderNavBar 컴포넌트.
  const headerInner = (
    <HeaderNavBar
      leading={
        showDrawer ? (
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
      brand={brandInHeader ? brandNode : undefined}
      items={showHeaderNav ? headerNavGroup!.items : undefined}
      active={headerNavGroup?.active}
      onActiveChange={headerNavGroup?.onChange}
      trailing={headerTrailing}
    />
  );

  const contentBody =
    aside !== undefined ? (
      !isMobile ? (
        <Box className={contentAsideGrid}>
          <Box className={contentAsideMain}>{children}</Box>
          <Box>{aside}</Box>
        </Box>
      ) : (
        <Stack gap="xl">
          <Box>{children}</Box>
          <Box>{aside}</Box>
        </Stack>
      )
    ) : (
      children
    );

  // ── mobile chrome — drawer · dock ──
  const dockItems =
    dockGroup !== null
      ? dockGroup.items.map((it) => ({
          id: it.id,
          label: it.label,
          icon:
            it.icon !== undefined ? (
              <Icon size="sm">{it.icon}</Icon>
            ) : (
              <Box as="span">{it.label.slice(0, 1)}</Box>
            ),
        }))
      : [];

  const mobileChrome = (
    <>
      {showDock && (
        <Dock
          floating="fixed"
          items={dockItems}
          active={dockGroup!.active}
          onActiveChange={dockGroup!.onChange}
        />
      )}
      {showDrawer && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          side="left"
          closable={false}
          className={navDrawerPanel}
        >
          {/* 메뉴 상단 — brand(좌, 헤더에 없을 때) + close(우) */}
          <Box className={navDrawerHeader}>
            {!brandInHeader && brandNode}
            <Spacer />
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
          {renderPanel(drawerGroup!, { onSelect: () => setDrawerOpen(false) })}
        </Drawer>
      )}
    </>
  );

  // ── locked layout (desktop sidebar) — viewport 고정 grid ──
  if (locked) {
    const headerH = tokens.layout.chrome.appShellHeaderHeight;
    const sidebarW = tokens.layout.chrome.sidebarWidth;
    const colW = collapsed ? RAIL_WIDTH : sidebarW;
    const contentRow = showHeader ? "2" : "1";

    const gridStyle: CSSProperties = {
      gridTemplateColumns: `${colW} 1fr`,
      gridTemplateRows: showHeader ? `${headerH} 1fr` : "1fr",
    };

    return (
      <Box
        className={joinClass(shellLocked, className)}
        style={{ ...gridStyle, ...style }}
      >
        {showHeader && (
          <Box
            as="header"
            className={headerBar}
            style={{ gridColumn: "1 / -1", gridRow: "1" }}
          >
            {headerInner}
          </Box>
        )}
        <Box
          className={navColumn}
          style={{ gridColumn: "1", gridRow: contentRow }}
        >
          <Box
            style={{
              width: colW,
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {renderPanel(sidebarGroup!, { railMode: collapsed })}
          </Box>
        </Box>
        <Box
          as="main"
          className={contentLocked}
          style={{ gridColumn: "2", gridRow: contentRow }}
        >
          {contentBody}
        </Box>
      </Box>
    );
  }

  // ── flow layout (desktop sidebar 없음 또는 모바일) — 문서 스크롤 ──
  return (
    <Box className={joinClass(shellFlow, className)} style={style}>
      {showHeader && (
        <Box as="header" className={headerBarSticky}>
          {headerInner}
        </Box>
      )}
      <Box as="main" className={showDock ? contentFlowDock : contentFlow}>
        {contentBody}
      </Box>
      {mobileChrome}
    </Box>
  );
};
