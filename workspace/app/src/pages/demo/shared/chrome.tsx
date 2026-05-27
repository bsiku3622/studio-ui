// 데모 공용 chrome — Form 3 (brandNav + sidebar + account) 데모들이 공유하는
// brand 마크 · account 메뉴 · global app-switcher IA.

import {
  Avatar,
  Icon,
  IconBox,
  Inline,
  NavItem,
  Stack,
  Text,
  type AppFrameNavItem,
} from "@studio-baeks/studio-ui";

// AppFrame.brand — 좌상단 데모 제품 마크. brandNav 로 클릭 시 global Popover.
export const DemoBrand = ({ label }: { label: string }) => (
  <Inline gap="sm" align="center">
    <IconBox color="primary" variant="solid" size="sm" radius="md">
      <Icon size="sm">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </Icon>
    </IconBox>
    <Text variant="h4" as="span" style={{ whiteSpace: "nowrap" }}>
      {label}
    </Text>
  </Inline>
);

// AppFrame.account.menu — 유저 계정 popover (계정 카드 + 설정 + 로그아웃).
export const AccountMenu = ({
  name,
  email,
}: {
  name: string;
  email: string;
}) => (
  <Stack gap="sm">
    <Inline gap="sm" align="center">
      <Avatar size="md">{name.slice(0, 2)}</Avatar>
      <Stack gap="xs">
        <Text variant="body" weight="semibold">
          {name}
        </Text>
        <Text variant="caption" muted>
          {email}
        </Text>
      </Stack>
    </Inline>
    <NavItem
      icon={
        <Icon size="sm">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
        </Icon>
      }
    >
      계정
    </NavItem>
    <NavItem
      icon={
        <Icon size="sm">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </Icon>
      }
    >
      설정
    </NavItem>
    <NavItem
      icon={
        <Icon size="sm">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </Icon>
      }
    >
      로그아웃
    </NavItem>
  </Stack>
);

// AppFrame.global — Workspace 제품군 app-switcher. dashboard · admin 공유.
export const SUITE_NAV: AppFrameNavItem[] = [
  {
    id: "workspace",
    label: "Workspace",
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
    id: "analytics",
    label: "Analytics",
    icon: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
  },
  {
    id: "admin",
    label: "Admin",
    icon: (
      <>
        <path d="M12 2 4 5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V5z" />
      </>
    ),
  },
];
