// Settings — Form + 파일 업로드 + 토글. 저장 시 Toast.

import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Divider,
  DotButton,
  Field,
  Grid,
  Inline,
  Label,
  Stack,
  Switch,
  Text,
  TextField,
} from "@studio-baeks/studio-ui";

import { PALETTE_COLORS, type PaletteColors } from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { UploadField } from "../_parts/UploadField";
import { useThemeContext } from "../../../../../utils/ThemeContext";

export const SettingsView = ({
  onToast,
}: {
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const { primaryColor, setPrimaryColor } = useThemeContext();
  const [org, setOrg] = useState("Studio Baeks");
  const [domain, setDomain] = useState("admin.studio.dev");
  const [notif, setNotif] = useState({ digest: true, mentions: false, billing: true });

  return (
    <Stack gap="md">
      <ViewHeader crumbs={["Account", "Settings"]} title="설정" subtitle="조직 · 브랜딩 · 알림" />

      <Card padding="sm">
        <Stack gap="sm">
          <Text variant="h4" as="h3">조직</Text>
          <Grid columns={{ mobile: 1, tablet: 2 }} columnGap="sm" rowGap="sm">
            <Stack gap="xs">
              <Label htmlFor="org">조직명</Label>
              <Field id="org" value={org} onChange={(e) => setOrg((e.target as HTMLInputElement).value)} />
            </Stack>
            <Stack gap="xs">
              <Label htmlFor="dom">관리 도메인</Label>
              <Field id="dom" value={domain} onChange={(e) => setDomain((e.target as HTMLInputElement).value)} />
            </Stack>
            <Box style={{ gridColumn: "1 / -1" }}>
              <TextField
                label="설명"
                multiline
                autoResize
                rows={2}
                defaultValue="Modern Editorial & Quiet Cream 디자인 시스템을 운영하는 워크스페이스."
              />
            </Box>
          </Grid>
        </Stack>
      </Card>

      <Card padding="sm">
        <Stack gap="sm">
          <Text variant="h4" as="h3">브랜드 자산</Text>
          <Text variant="caption" muted>로고 · 파비콘 업로드 (브라우저 미리보기만)</Text>
          <UploadField
            label="로고 이미지를 올려주세요"
            hint="PNG · SVG · 권장 512×512"
            onComplete={(f) => onToast(`${f.name} 업로드 완료`, "success")}
          />
        </Stack>
      </Card>

      <Card padding="sm">
        <Stack gap="sm">
          <Text variant="h4" as="h3">테마</Text>
          <Text variant="caption" muted>primary accent — 전체 워크스페이스에 즉시 반영</Text>
          <Inline gap="xs" wrap align="center">
            {PALETTE_COLORS.map((c) => (
              <DotButton
                key={c}
                color={c as PaletteColors}
                selected={primaryColor === c}
                aria-label={c}
                onClick={() => {
                  setPrimaryColor(c as PaletteColors);
                  onToast(`primary → ${c}`, "info");
                }}
              />
            ))}
          </Inline>
        </Stack>
      </Card>

      <Card padding="sm">
        <Stack gap="sm">
          <Text variant="h4" as="h3">알림</Text>
          {(
            [
              ["digest", "주간 다이제스트"],
              ["mentions", "멘션 알림"],
              ["billing", "결제 이벤트"],
            ] as const
          ).map(([k, label], i) => (
            <Box key={k}>
              {i > 0 && (
                <Box paddingY="xs">
                  <Divider />
                </Box>
              )}
              <Inline gap="sm" align="center" justify="between">
                <Text variant="caption">{label}</Text>
                <Switch
                  checked={notif[k]}
                  onChange={(e) =>
                    setNotif((p) => ({ ...p, [k]: (e.target as HTMLInputElement).checked }))
                  }
                />
              </Inline>
            </Box>
          ))}
        </Stack>
      </Card>

      <Inline gap="sm" justify="end">
        <Button color="stone" variant="ghost" onClick={() => onToast("변경을 취소했습니다", "info")}>
          취소
        </Button>
        <Button color="primary" onClick={() => onToast("설정을 저장했습니다", "success")}>
          변경 저장
        </Button>
      </Inline>
    </Stack>
  );
};
