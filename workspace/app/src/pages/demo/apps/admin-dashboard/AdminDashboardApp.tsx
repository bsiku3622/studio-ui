// /demo/admin-dashboard — 구 Dashboard + Admin 병합. 밀도 높은 SaaS.
// AppFrame 내부 view 라우터(URL 무관) + 8개 동작 뷰 + ⌘K + 알림 + 고객 Drawer.
// Toast 가 필요하므로 ToastProvider 로 감싼다 (App 전역엔 없음).

import { useEffect, useMemo, useState } from "react";

import {
  AppFrame,
  Avatar,
  Box,
  Button,
  CommandPalette,
  Drawer,
  Icon,
  IconButton,
  Inline,
  Kbd,
  NotificationCenter,
  Switch,
  Text,
  ToastProvider,
  useBreakpoint,
  useToast,
  type CommandItem,
  type NotificationItem,
} from "@studio-baeks/studio-ui";

import { useThemeContext } from "../../../../utils/ThemeContext";
import {
  AccountMenu,
  DemoBrand,
  SUITE_NAV,
} from "../../shared/chrome";
import {
  ProPlanCard,
  ProPlanRail,
  WORKSPACE_NAV,
} from "../../shared/workspaceNav";

import type { Customer } from "./_data";
import { OverviewView } from "./_views/OverviewView";
import { CustomersView } from "./_views/CustomersView";
import { OrdersView } from "./_views/OrdersView";
import { AnalyticsView } from "./_views/AnalyticsView";
import { SettingsView } from "./_views/SettingsView";
import { MembersView } from "./_views/MembersView";
import { BillingView } from "./_views/BillingView";
import { IntegrationsView } from "./_views/IntegrationsView";
import { CustomerDetail } from "./_parts/CustomerDrawer";

type View =
  | "overview"
  | "customers"
  | "orders"
  | "analytics"
  | "settings"
  | "members"
  | "billing"
  | "integrations";

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "결제 실패 3건",
    description: "카드 만료 추정. 24시간 내 자동 재시도.",
    time: "9분 전",
    unread: true,
    avatar: <Avatar size="sm">!</Avatar>,
  },
  {
    id: "n2",
    title: "Jules Marin 이 Scale 로 업그레이드",
    description: "MRR +$99/seat.",
    time: "1시간 전",
    unread: true,
    avatar: <Avatar size="sm">J</Avatar>,
  },
  {
    id: "n3",
    title: "주간 리포트가 준비됐습니다",
    description: "지난 주 대비 매출 +6.2%.",
    time: "어제",
    avatar: <Avatar size="sm">📊</Avatar>,
  },
];

const Header = ({
  onCommand,
  onNotifs,
  unread,
  isDark,
  setIsDark,
}: {
  onCommand: () => void;
  onNotifs: () => void;
  unread: number;
  isDark: boolean;
  setIsDark: (b: boolean) => void;
}) => {
  const isMobile = useBreakpoint() === "mobile";

  const bell = (
    <Box position="relative">
      <IconButton color="stone" variant="ghost" size="md" aria-label="알림" onClick={onNotifs}>
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </IconButton>
      {unread > 0 && (
        <Box
          color="primary"
          variant="solid"
          radius="lg"
          style={{
            position: "absolute",
            top: "0.125rem",
            right: "0.125rem",
            width: "0.5rem",
            height: "0.5rem",
          }}
        />
      )}
    </Box>
  );

  if (isMobile) {
    return (
      <Inline gap="sm" align="center">
        <IconButton color="stone" variant="ghost" size="md" aria-label="검색" onClick={onCommand}>
          <circle cx="11" cy="11" r="7" />
          <line x1="20" y1="20" x2="16.65" y2="16.65" />
        </IconButton>
        {bell}
      </Inline>
    );
  }

  return (
    <Inline gap="md" align="center">
      <Box maxWidth="full" minWidth="0" style={{ width: "18rem" }}>
        <Button
          color="elevated"
          variant="outline"
          size="md"
          width="full"
          onClick={onCommand}
          leftIcon={
            <Icon size="sm">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.65" y2="16.65" />
            </Icon>
          }
        >
          <Inline gap="sm" align="center" justify="between" width="full">
            <Text variant="caption" muted>
              검색 · 명령 실행
            </Text>
            <Kbd>⌘ K</Kbd>
          </Inline>
        </Button>
      </Box>
      <Switch checked={isDark} onChange={(e) => setIsDark((e.target as HTMLInputElement).checked)}>
        Dark
      </Switch>
      {bell}
    </Inline>
  );
};

const Inner = () => {
  const { isDark, setIsDark } = useThemeContext();
  // dashboard 는 dark theme 기본 — 콘솔 정체성. 진입 시 강제, 이탈 시 라이트 복원.
  useEffect(() => {
    setIsDark(true);
    return () => setIsDark(false);
  }, [setIsDark]);
  const toast = useToast();
  const [view, setView] = useState<View>("overview");
  const [suite, setSuite] = useState("workspace");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState<NotificationItem[]>(NOTIFICATIONS);
  const [drawerCustomer, setDrawerCustomer] = useState<Customer | null>(null);

  const unread = notifs.filter((n) => n.unread).length;

  const onToast = (msg: string, status: "success" | "info" = "info") =>
    toast.show({ description: msg, status, duration: 2600 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (v: View) => {
    setView(v);
    setPaletteOpen(false);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      ...WORKSPACE_NAV.map((n) => ({
        id: `go-${n.id}`,
        label: `이동: ${n.label}`,
        group: "이동",
        onSelect: () => go(n.id as View),
      })),
      {
        id: "export",
        label: "고객 CSV 내보내기",
        group: "액션",
        onSelect: () => {
          go("customers");
          onToast("Customers 뷰의 CSV 버튼으로 내보낼 수 있습니다", "info");
        },
      },
      {
        id: "invite",
        label: "멤버 초대",
        group: "액션",
        onSelect: () => go("members"),
      },
      {
        id: "theme",
        label: isDark ? "라이트 모드로" : "다크 모드로",
        group: "테마",
        onSelect: () => {
          setIsDark(!isDark);
          setPaletteOpen(false);
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isDark],
  );

  const renderView = () => {
    switch (view) {
      case "overview":
        return <OverviewView onNav={(id) => setView(id as View)} />;
      case "customers":
        return <CustomersView onOpenCustomer={setDrawerCustomer} onToast={onToast} />;
      case "orders":
        return <OrdersView onToast={onToast} />;
      case "analytics":
        return <AnalyticsView onToast={onToast} />;
      case "settings":
        return <SettingsView onToast={onToast} />;
      case "members":
        return <MembersView onToast={onToast} />;
      case "billing":
        return <BillingView onToast={onToast} />;
      case "integrations":
        return <IntegrationsView onToast={onToast} />;
    }
  };

  return (
    <>
      <AppFrame
        brand={<DemoBrand label="Studio Admin" />}
        brandNav
        header={
          <Header
            onCommand={() => setPaletteOpen(true)}
            onNotifs={() => setNotifOpen(true)}
            unread={unread}
            isDark={isDark}
            setIsDark={setIsDark}
          />
        }
        account={{
          trigger: (
            <Box
              as="button"
              type="button"
              aria-label="계정"
              style={{ border: 0, background: "transparent", padding: 0, cursor: "pointer" }}
            >
              <Avatar size="md">박</Avatar>
            </Box>
          ),
          menu: <AccountMenu name="박세영" email="psy@studio.dev" />,
        }}
        local={{
          items: WORKSPACE_NAV,
          active: view,
          onChange: (id) => setView(id as View),
        }}
        global={{ items: SUITE_NAV, active: suite, onChange: setSuite }}
        navBottom={<ProPlanCard />}
        navBottomRail={<ProPlanRail />}
      >
        {renderView()}
      </AppFrame>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={commands}
        placeholder="페이지 · 액션 검색…"
      />

      <NotificationCenter
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={notifs}
        onItemClick={(id) => {
          setNotifs((p) => p.map((n) => (n.id === id ? { ...n, unread: false } : n)));
        }}
      />

      <Drawer
        open={drawerCustomer !== null}
        onClose={() => setDrawerCustomer(null)}
        side="right"
      >
        <Drawer.Body>
          {drawerCustomer && (
            <CustomerDetail
              customer={drawerCustomer}
              onAction={(msg) => {
                onToast(msg, "success");
                setDrawerCustomer(null);
              }}
            />
          )}
        </Drawer.Body>
      </Drawer>
    </>
  );
};

export const AdminDashboardApp = () => (
  <ToastProvider>
    <Inner />
  </ToastProvider>
);
