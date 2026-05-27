// CommandPalette — Cmd+K dialog + search + keyboard nav.
// commands 배열 기반. 검색은 label 의 substring (case-insensitive).
// keyboard: ArrowUp/Down 으로 active 이동, Enter 실행, Esc 닫기.

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { resolveColorClassnames } from "../../core";

import { Box, Stack } from "../primitives";
import { Kbd } from "../atoms";
import { SearchInput } from "../molecules/SearchInput";
import { joinClass } from "../internal/joinClass";
import { useDialogA11y } from "../internal/useDialogA11y";

import {
  paletteBackdrop,
  paletteDialog,
  paletteEmpty,
  paletteItem,
  paletteItemIcon,
  paletteItemLabel,
  paletteItemTrailing,
  paletteList,
  paletteRoot,
  paletteSearch,
} from "./CommandPalette.css";

export type CommandItem = {
  id: string;
  label: ReactNode;
  // 검색용 텍스트. label 이 string 이면 자동.
  search?: string;
  icon?: ReactNode;
  shortcut?: string; // "⌘K" 등
  onSelect: () => void;
  // 그룹화 (선택). 같은 group 끼리 뭉침.
  group?: string;
};

export type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  commands: ReadonlyArray<CommandItem>;
  placeholder?: string;
  emptyMessage?: ReactNode;
  // dialog 의 accessible name. 시각 title 자리가 없는 컴포넌트이므로 aria-label 로만 부여.
  label?: string;
  className?: string;
  style?: CSSProperties;
};

const matchesQuery = (cmd: CommandItem, q: string): boolean => {
  if (!q) return true;
  const text = cmd.search ?? (typeof cmd.label === "string" ? cmd.label : "");
  return text.toLowerCase().includes(q.toLowerCase());
};

export const CommandPalette = ({
  open,
  onClose,
  commands,
  placeholder = "Type a command…",
  emptyMessage = "No results",
  label = "Command palette",
  className,
  style,
}: CommandPaletteProps) => {
  const [q, setQ] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogA11y(open, dialogRef);

  // open 변동 시 query/index 초기화.
  useEffect(() => {
    if (open) {
      setQ("");
      setActiveIndex(0);
    }
  }, [open]);

  const filtered = useMemo(
    () => commands.filter((c) => matchesQuery(c, q)),
    [commands, q],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = filtered[activeIndex];
        if (cmd) {
          cmd.onSelect();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <Box
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={joinClass(paletteRoot, className)}
      style={style}
      tabIndex={-1}
    >
      <Box className={paletteBackdrop} onClick={onClose} aria-hidden="true" />
      <Box className={paletteDialog} onClick={(e) => e.stopPropagation()}>
        <Box className={paletteSearch}>
          <SearchInput value={q} onValueChange={setQ} placeholder={placeholder} clearable autoFocus />
        </Box>
        <Box className={paletteList}>
          {filtered.length === 0 ? (
            <Box className={paletteEmpty}>{emptyMessage}</Box>
          ) : (
            <Stack gap="xs">
              {filtered.map((cmd, i) => (
                <Box
                  as="button"
                  type="button"
                  key={cmd.id}
                  data-active={i === activeIndex}
                  onClick={() => {
                    cmd.onSelect();
                    onClose();
                  }}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={joinClass(
                    "studio-ui-is-interactive",
                    paletteItem,
                    i === activeIndex
                      ? resolveColorClassnames("primary", "plain")
                      : resolveColorClassnames("canvas", "ghost"),
                  )}
                >
                  {cmd.icon && (
                    <Box as="span" aria-hidden="true" className={paletteItemIcon}>
                      {cmd.icon}
                    </Box>
                  )}
                  <Box as="span" className={paletteItemLabel}>{cmd.label}</Box>
                  {cmd.shortcut && (
                    <Box as="span" className={paletteItemTrailing}>
                      <Kbd>{cmd.shortcut}</Kbd>
                    </Box>
                  )}
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      </Box>
    </Box>,
    document.body,
  );
};
