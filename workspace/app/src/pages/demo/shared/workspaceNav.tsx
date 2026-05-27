// Workspace · Team nav IA — Dashboard / Admin 공유.
// 구 AppSidebar 를 데이터화 — AppFrame.nav 는 *data IA* 이므로 Sidebar 컴포넌트
// 합성이 아니라 FrameNavItem 배열로 넘긴다.

import {
  Button,
  Card,
  HelperText,
  IconButton,
  ProgressBar,
  Stack,
  Text,
  type AppFrameNavItem,
} from "@studio-baeks/studio-ui";

export const WORKSPACE_NAV: AppFrameNavItem[] = [
  {
    id: "overview",
    label: "Overview",
    group: "Workspace",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="9" />
        <rect x="14" y="3" width="7" height="5" />
        <rect x="14" y="12" width="7" height="9" />
        <rect x="3" y="16" width="7" height="5" />
      </>
    ),
  },
  {
    id: "customers",
    label: "Customers",
    group: "Workspace",
    trailing: "12.4k",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    id: "orders",
    label: "Orders",
    group: "Workspace",
    icon: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
  {
    id: "analytics",
    label: "Analytics",
    group: "Workspace",
    icon: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
  },
  {
    id: "settings",
    label: "Settings",
    group: "Workspace",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
  },
  {
    id: "members",
    label: "Members",
    group: "Team",
    icon: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21c0-4 3-6 7-6s7 2 7 6" />
        <path d="M17 11a4 4 0 0 0 0-8" />
      </>
    ),
  },
  {
    id: "billing",
    label: "Billing",
    group: "Team",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </>
    ),
  },
  {
    id: "integrations",
    label: "Integrations",
    group: "Team",
    icon: (
      <>
        <path d="M9 2v6M15 2v6M5 8h14a1 1 0 0 1 1 1v3a8 8 0 0 1-16 0V9a1 1 0 0 1 1-1z" />
      </>
    ),
  },
];

// AppFrame.navBottom — sidebar/drawer 하단 Pro plan promo.
export const ProPlanCard = () => (
  <Card elevation="sm">
    <Stack gap="sm">
      <Text variant="caption" weight="semibold">
        Pro plan
      </Text>
      <HelperText>3,420 / 5,000 events</HelperText>
      <ProgressBar value={68} />
      <Button color="primary" variant="outline" width="full">
        Upgrade
      </Button>
    </Stack>
  </Card>
);

// AppFrame.navBottomRail — collapsed rail(4rem) 압축 자리 (Upgrade 진입점).
export const ProPlanRail = () => (
  <IconButton
    color="primary"
    variant="plain"
    size="md"
    aria-label="Upgrade — Pro plan"
  >
    <path d="M12 19V5" />
    <path d="m5 12 7-7 7 7" />
  </IconButton>
);
