// 사이트 공통 헤더 chrome — Home·Demo·Docs·Explorer·Lab 이 *같은* brand + nav.
//
//  - Home 은 별도 nav 항목이 아니라 *brand 로고* 가 곧 home 링크.
//  - brand = `Studio Baeks × Studio UI` (parent × child) 페어 — 모든 route 통일.
//  - 헤더 nav 는 Docs · Demo · Playground 3 개로 통일.
//    (라우트 /playground, 폴더는 explorer/ 유지.)
//  - id 가 곧 route → onChange = navigate(id).

import { useNavigate } from "react-router-dom";

import {
  Box,
  Inline,
  StudioBaeksLogo,
  StudioUILogo,
  Text,
  type FrameNavItem,
} from "@studio-baeks/studio-ui";

export const SITE_NAV: FrameNavItem[] = [
  { id: "/docs", label: "Docs" },
  { id: "/reports", label: "Reports" },
  { id: "/demo", label: "Demo" },
  { id: "/playground", label: "Playground" },
];

// brand = home 링크. parent × child 페어가 모든 route 의 brand chrome.
export const SiteBrand = () => {
  const navigate = useNavigate();
  return (
    <Box
      as="button"
      type="button"
      onClick={() => navigate("/")}
      style={{
        borderWidth: 0,
        background: "transparent",
        padding: 0,
        cursor: "pointer",
      }}
    >
      <Inline gap="xs" align="baseline">
        <StudioBaeksLogo variant="h4" />
        <Text variant="h4" as="span" weight="normal" muted aria-hidden="true">
          ×
        </Text>
        <StudioUILogo variant="h4" />
      </Inline>
    </Box>
  );
};

// 헤더 nav 클릭 → 해당 route 로. (id 가 곧 절대 route.)
export const useSiteNavHandler = () => {
  const navigate = useNavigate();
  return (id: string) => navigate(id);
};
