// CodeBlock — pre + code with line numbers + copy button.
// Syntax highlighting 미포함 (디자인 시스템 범위 밖) — 호출자가 highlighted ReactNode 를 children 으로 제공 가능.
// code 가 string 일 때만 줄 번호 자동 계산. ReactNode 일 때는 줄 번호 0 (수동 자리).

import { useState, type CSSProperties, type ReactNode } from "react";

import { Box } from "../primitives";
import { IconButton } from "../atoms";
import { joinClass } from "../internal/joinClass";

import {
  codeBlockBody,
  codeBlockCode,
  codeBlockHeader,
  codeBlockLineNumbers,
  codeBlockRoot,
} from "./CodeBlock.css";

export type CodeBlockProps = {
  // code as string (line numbers 자동) 또는 ReactNode (수동 — 호출자가 markup 제공).
  code: string;
  language?: string;
  // header 표시. default true (language 또는 copy 자리).
  showHeader?: boolean;
  showLineNumbers?: boolean;
  showCopy?: boolean;
  filename?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const CodeBlock = ({
  code,
  language,
  showHeader = true,
  showLineNumbers = true,
  showCopy = true,
  filename,
  className,
  style,
}: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard 권한 없으면 silent — 디자인 시스템 의 책임 밖.
    }
  };

  const lines = code.split("\n");

  return (
    <Box className={joinClass(codeBlockRoot, className)} style={style}>
      {showHeader && (
        <Box className={codeBlockHeader}>
          <Box as="span">{filename ?? language ?? ""}</Box>
          {showCopy && (
            <IconButton
              size="sm"
              variant="ghost"
              color="stone"
              aria-label={copied ? "Copied" : "Copy"}
              onClick={onCopy}
            >
              {copied ? (
                <polyline points="20 6 9 17 4 12" />
              ) : (
                <>
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </>
              )}
            </IconButton>
          )}
        </Box>
      )}
      <Box className={codeBlockBody}>
        {showLineNumbers && (
          <Box as="pre" className={codeBlockLineNumbers} aria-hidden="true">
            {lines.map((_, i) => `${i + 1}\n`).join("")}
          </Box>
        )}
        <Box as="pre" className={codeBlockCode}>
          <Box as="code">{code}</Box>
        </Box>
      </Box>
    </Box>
  );
};
