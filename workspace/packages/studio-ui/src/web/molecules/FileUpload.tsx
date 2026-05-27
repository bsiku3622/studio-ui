// FileUpload — controlled dropzone molecule. 파일 *상태* 는 소비자가 소유
// (files / onFilesChange). 컴포넌트는 dropzone + native input + 리스트 렌더만.
// 진행률 등은 소비자가 파일별로 trailing 슬롯에 그린다 (업로드는 도메인 책임).
//
// 사용:
//   const [files, setFiles] = useState<File[]>([]);
//   <FileUpload files={files} onFilesChange={setFiles} accept="image/*" multiple />
//
// 레이어: Molecule (Label + dropzone + Atom 합성, raw HTML 직접 렌더 안 함 —
//   숨김 input 은 자기 단위 입력 자리라 1 회 허용, Checkbox/Field 와 같은 정당).

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import type { StatusTypes } from "../../core";

import { Box, Inline, Stack, Text } from "../primitives";
import { HelperText, Icon, IconButton, Label } from "../atoms";
import { joinClass } from "../internal/joinClass";
import { splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import {
  fileDropzone,
  fileDropzoneDisabled,
  fileDropzoneDrag,
  fileNativeInput,
  fileRow,
} from "./FileUpload.css";

export type FileUploadProps = {
  files: ReadonlyArray<File>;
  onFilesChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  helper?: ReactNode;
  status?: StatusTypes;
  // dropzone 안 안내 문구.
  title?: ReactNode;
  hint?: ReactNode;
  // 파일 행 우측 자리 (진행률 · 상태 등) — 소비자 소유.
  renderTrailing?: (file: File, index: number) => ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const humanSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

export const FileUpload = ({
  files,
  onFilesChange,
  accept,
  multiple = false,
  disabled = false,
  label,
  helper,
  status = "default",
  title = "파일을 끌어다 놓거나 클릭",
  hint,
  renderTrailing,
  id,
  className,
  style,
  ...rest
}: FileUploadProps) => {
  const fallback = useId();
  const inputId = id ?? fallback;
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [layout] = splitLayoutProps(rest);

  const add = (list: FileList | null) => {
    if (!list || disabled) return;
    const incoming = Array.from(list);
    onFilesChange(multiple ? [...files, ...incoming] : incoming.slice(0, 1));
  };

  const removeAt = (i: number) =>
    onFilesChange(files.filter((_, idx) => idx !== i));

  const open = () => {
    if (!disabled) inputRef.current?.click();
  };

  return (
    <Stack gap="xs" className={className} style={style} {...layout}>
      {label && <Label htmlFor={inputId}>{label}</Label>}

      <Box
        as="button"
        type="button"
        disabled={disabled}
        aria-label={typeof title === "string" ? title : "파일 업로드"}
        onClick={open}
        onDragOver={(e: React.DragEvent) => {
          e.preventDefault();
          if (!disabled) setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e: React.DragEvent) => {
          e.preventDefault();
          setDrag(false);
          add(e.dataTransfer.files);
        }}
        className={joinClass(
          fileDropzone,
          drag && fileDropzoneDrag,
          disabled && fileDropzoneDisabled,
        )}
      >
        <Icon size="lg">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </Icon>
        <Text variant="body" weight="medium">
          {title}
        </Text>
        {hint && (
          <Text variant="caption" muted>
            {hint}
          </Text>
        )}
        <Box
          as="input"
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className={fileNativeInput}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </Box>

      {files.length > 0 && (
        <Stack gap="xs">
          {files.map((f, i) => (
            <Box key={`${f.name}-${i}`} className={fileRow}>
              <Icon size="sm">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </Icon>
              <Stack gap="xs" grow style={{ minWidth: 0 }}>
                <Text variant="caption" weight="medium">
                  {f.name}
                </Text>
                <Text variant="caption" muted>
                  {humanSize(f.size)}
                </Text>
              </Stack>
              {renderTrailing && (
                <Inline gap="sm" align="center">
                  {renderTrailing(f, i)}
                </Inline>
              )}
              <IconButton
                color="stone"
                variant="ghost"
                size="sm"
                aria-label={`${f.name} 제거`}
                disabled={disabled}
                onClick={() => removeAt(i)}
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </IconButton>
            </Box>
          ))}
        </Stack>
      )}

      {helper && <HelperText status={status}>{helper}</HelperText>}
    </Stack>
  );
};
