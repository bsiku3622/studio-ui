// ExplorerPage — Explorer shell. route-aware frame.
//   인덱스(/playground) = PageFrame + Section : Demo 인덱스와 같은 editorial
//     마케팅 폼 (topbar nav · 큰 좌우 여백 · footer · 사이드바 없음).
//   항목(/playground/:entry) = AppFrame : 탐색용 local 사이드바 + headerNav.

import { Outlet, useNavigate, useParams } from "react-router-dom";

import {
  AppFrame,
  Inline,
  PageFrame,
  Section,
  Spacer,
  StudioBaeksLogo,
  Text,
} from "@studio-baeks/studio-ui";

import { ENTRIES, navItems } from "./registry";
import { SITE_NAV, SiteBrand, useSiteNavHandler } from "../_site/chrome";

export const ExplorerPage = () => {
  const navigate = useNavigate();
  const { entry } = useParams();
  const onSiteNav = useSiteNavHandler();
  const isIndex = entry === undefined;

  if (isIndex) {
    return (
      <PageFrame
        brand={<SiteBrand />}
        nav={SITE_NAV}
        activeNav="/playground"
        onNavChange={onSiteNav}
        footer={
          <Inline gap="sm" align="baseline" wrap>
            <Text variant="caption" muted>© 2026</Text>
            <StudioBaeksLogo variant="caption" />
            <Spacer />
            <Text variant="caption" muted>
              {ENTRIES.length} entries
            </Text>
          </Inline>
        }
      >
        <Section paddingY="section">
          <Outlet />
        </Section>
      </PageFrame>
    );
  }

  return (
    <AppFrame
      brand={<SiteBrand />}
      desktopHeaderNav
      sidebarFoldable={false}
      local={{
        items: navItems,
        active: entry,
        onChange: (id) => navigate(`/playground/${id}`),
      }}
      global={{
        items: SITE_NAV,
        active: "/playground",
        onChange: (route) => navigate(route),
      }}
    >
      <Outlet />
    </AppFrame>
  );
};
