// 라이브 프리뷰 — docs 의 MarkdownRenderer 재사용 (의존성 0, react-markdown 은
// 이미 app 의존성). resolveLink 는 데모이므로 no-op.

import { Stack, Text } from "@studio-baeks/studio-ui";

import { MarkdownRenderer } from "../../../../docs/MarkdownRenderer";

export const PreviewPane = ({ body }: { body: string }) => {
  if (!body.trim()) {
    return (
      <Stack gap="xs" align="center" style={{ paddingTop: "4rem" }}>
        <Text variant="caption" muted>
          왼쪽에 작성하면 여기에서 미리 보입니다.
        </Text>
      </Stack>
    );
  }
  return (
    <MarkdownRenderer
      content={body}
      currentSlug="press"
      resolveLink={() => "#"}
    />
  );
};
