// 마크다운 에디터 — 툴바 + Textarea atom (디자인 시스템 multiline 입력).

import { useRef } from "react";

import {
  Divider,
  Field,
  IconButton,
  Inline,
  Stack,
  Text,
  Textarea,
  tokens,
} from "@studio-baeks/studio-ui";

type Tool = {
  label: string;
  icon: React.ReactNode;
  apply: (sel: string) => { text: string; selectInsert?: boolean };
};

const TOOLS: Tool[] = [
  { label: "제목", icon: <path d="M6 4v16M18 4v16M6 12h12" />, apply: (s) => ({ text: `## ${s || "제목"}` }) },
  { label: "굵게", icon: <path d="M6 4h8a4 4 0 0 1 0 8H6zM6 12h9a4 4 0 0 1 0 8H6z" />, apply: (s) => ({ text: `**${s || "굵게"}**` }) },
  { label: "기울임", icon: <><line x1="19" y1="4" x2="10" y2="4" /><line x1="14" y1="20" x2="5" y2="20" /><line x1="15" y1="4" x2="9" y2="20" /></>, apply: (s) => ({ text: `*${s || "기울임"}*` }) },
  { label: "코드", icon: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>, apply: (s) => ({ text: `\`${s || "코드"}\`` }) },
  { label: "목록", icon: <><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></>, apply: (s) => ({ text: `- ${s || "항목"}` }) },
  { label: "인용", icon: <path d="M3 21c3 0 7-1 7-8V5H3v8h4M14 21c3 0 7-1 7-8V5h-7v8h4" />, apply: (s) => ({ text: `> ${s || "인용"}` }) },
  { label: "링크", icon: <><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></>, apply: (s) => ({ text: `[${s || "텍스트"}](https://)` }) },
  { label: "구분선", icon: <line x1="3" y1="12" x2="21" y2="12" />, apply: () => ({ text: `\n---\n` }) },
];

export const EditorPane = ({
  title,
  body,
  wordCount,
  onTitle,
  onBody,
}: {
  title: string;
  body: string;
  wordCount: number;
  onTitle: (v: string) => void;
  onBody: (v: string) => void;
}) => {
  const ref = useRef<HTMLTextAreaElement>(null);

  const runTool = (tool: Tool) => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const sel = body.slice(start, end);
    const { text } = tool.apply(sel);
    const next = body.slice(0, start) + text + body.slice(end);
    onBody(next);
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + text.length;
      el.setSelectionRange(caret, caret);
    });
  };

  return (
    <Stack gap="sm" height="full">
      <Field
        value={title}
        onChange={(e) => onTitle((e.target as HTMLInputElement).value)}
        placeholder="문서 제목"
        variant="ghost"
      />
      <Inline gap="xs" align="center" wrap>
        {TOOLS.map((t) => (
          <IconButton
            key={t.label}
            color="stone"
            variant="ghost"
            aria-label={t.label}
            onClick={() => runTool(t)}
          >
            {t.icon}
          </IconButton>
        ))}
      </Inline>
      <Divider />
      <Textarea
        ref={ref}
        value={body}
        onChange={(e) => onBody(e.target.value)}
        spellCheck={false}
        placeholder="# 여기에 마크다운으로 작성하세요"
        variant="ghost"
        autoResize
        grow
        style={{
          minHeight: "24rem",
          fontFamily: tokens.font.mono,
        }}
      />
      <Divider />
      <Inline gap="md" align="center">
        <Text variant="caption" muted>
          {wordCount} 단어 · {body.length} 자
        </Text>
      </Inline>
    </Stack>
  );
};
