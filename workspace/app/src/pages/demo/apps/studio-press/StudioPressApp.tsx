// /demo/studio-press — Notion 같은 마크다운 글쓰기 장.
// 문서 목록(sidebar) + 에디터 + 라이브 프리뷰 + localStorage 자동 저장.

import { useEffect, useMemo, useRef, useState } from "react";

import {
  AppFrame,
  Avatar,
  Button,
  Card,
  Grid,
  Inline,
  Stack,
  Tabs,
  Tag,
  Text,
  type AppFrameNavItem,
} from "@studio-baeks/studio-ui";

import { AccountMenu, DemoBrand } from "../../shared/chrome";
import { loadDocs, newDoc, saveDocs, type Doc } from "./_store";
import { EditorPane } from "./_parts/EditorPane";
import { PreviewPane } from "./_parts/PreviewPane";

type Mode = "edit" | "split" | "preview";
type SaveState = "saved" | "saving";

export const StudioPressApp = () => {
  const [docs, setDocs] = useState<Doc[]>(() => loadDocs());
  const [currentId, setCurrentId] = useState<string>(() => loadDocs()[0]?.id ?? "");
  const [mode, setMode] = useState<Mode>("split");
  const [save, setSave] = useState<SaveState>("saved");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = useMemo(
    () => docs.find((d) => d.id === currentId) ?? docs[0],
    [docs, currentId],
  );

  // 자동 저장 (디바운스 600ms)
  useEffect(() => {
    setSave("saving");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      saveDocs(docs);
      setSave("saved");
    }, 600);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [docs]);

  const patch = (p: Partial<Doc>) =>
    setDocs((prev) =>
      prev.map((d) =>
        d.id === current?.id ? { ...d, ...p, updatedAt: Date.now() } : d,
      ),
    );

  const createDoc = () => {
    const d = newDoc();
    setDocs((prev) => [d, ...prev]);
    setCurrentId(d.id);
  };

  const deleteDoc = () => {
    if (!current) return;
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== current.id);
      setCurrentId(next[0]?.id ?? "");
      return next.length ? next : [newDoc()];
    });
  };

  const navItems: AppFrameNavItem[] = docs.map((d) => ({
    id: d.id,
    label: d.title || "제목 없음",
    group: "문서",
  }));

  const wordCount = current
    ? current.body.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <AppFrame
      brand={<DemoBrand label="Studio Press" />}
      header={
        <Inline gap="sm" align="center">
          <Tag size="sm" color={save === "saved" ? "sage" : "mustard"} variant="plain">
            {save === "saved" ? "저장됨" : "저장 중…"}
          </Tag>
          <Button color="stone" variant="ghost" onClick={deleteDoc}>
            삭제
          </Button>
          <Button color="primary" onClick={createDoc}>
            + 새 문서
          </Button>
        </Inline>
      }
      account={{
        trigger: <Avatar size="md">박</Avatar>,
        menu: <AccountMenu name="박세영" email="psy@studio.dev" />,
      }}
      local={{
        items: navItems,
        active: current?.id,
        onChange: setCurrentId,
      }}
      navBottom={
        <Button color="primary" variant="outline" width="full" onClick={createDoc}>
          + 새 문서
        </Button>
      }
    >
      {current ? (
        <Stack gap="sm" height="full">
          <Inline gap="sm" align="center" justify="between" wrap>
            <Stack gap="xs">
              <Text variant="overline" muted>
                문서
              </Text>
              <Text variant="h2" as="h1">
                {current.title || "제목 없음"}
              </Text>
            </Stack>
            <Tabs value={mode} onValueChange={(v) => setMode(v as Mode)}>
              <Tabs.List>
                <Tabs.Trigger value="edit">편집</Tabs.Trigger>
                <Tabs.Trigger value="split">분할</Tabs.Trigger>
                <Tabs.Trigger value="preview">미리보기</Tabs.Trigger>
              </Tabs.List>
            </Tabs>
          </Inline>

          {mode === "split" ? (
            <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="sm" rowGap="sm">
              <Card padding="sm">
                <EditorPane
                  title={current.title}
                  body={current.body}
                  wordCount={wordCount}
                  onTitle={(v) => patch({ title: v })}
                  onBody={(v) => patch({ body: v })}
                />
              </Card>
              <Card padding="sm">
                <PreviewPane body={current.body} />
              </Card>
            </Grid>
          ) : mode === "edit" ? (
            <Card padding="sm">
              <EditorPane
                title={current.title}
                body={current.body}
                wordCount={wordCount}
                onTitle={(v) => patch({ title: v })}
                onBody={(v) => patch({ body: v })}
              />
            </Card>
          ) : (
            <Card padding="sm">
              <PreviewPane body={current.body} />
            </Card>
          )}
        </Stack>
      ) : (
        <Stack gap="md" align="center" style={{ paddingTop: "4rem" }}>
          <Text variant="body" muted>
            문서가 없습니다.
          </Text>
          <Button color="primary" onClick={createDoc}>
            새 문서 만들기
          </Button>
        </Stack>
      )}
    </AppFrame>
  );
};
