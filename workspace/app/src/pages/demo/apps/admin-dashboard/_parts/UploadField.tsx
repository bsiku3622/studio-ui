// 파일 업로드 — 디자인 시스템 FileUpload (controlled molecule) 사용.
// 파일 상태는 여기(소비자)가 소유. 진행률은 renderTrailing 으로 시뮬레이션
// (백엔드 없음 — setInterval 가짜 진행).

import { useRef, useState } from "react";

import { Box, FileUpload, ProgressBar, Tag } from "@studio-baeks/studio-ui";

export const UploadField = ({
  label = "브랜드 자산",
  hint = "PNG · SVG · 클릭하거나 끌어다 놓기 (브라우저에서만 처리)",
  onComplete,
}: {
  label?: string;
  hint?: string;
  onComplete?: (file: File) => void;
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const timers = useRef<Record<string, ReturnType<typeof setInterval>>>({});

  const key = (f: File) => `${f.name}_${f.size}`;

  const handleChange = (next: File[]) => {
    setFiles(next);
    next.forEach((f) => {
      const k = key(f);
      if (progress[k] !== undefined || timers.current[k]) return;
      setProgress((p) => ({ ...p, [k]: 0 }));
      timers.current[k] = setInterval(() => {
        setProgress((p) => {
          const v = Math.min(100, (p[k] ?? 0) + 12);
          if (v >= 100) {
            clearInterval(timers.current[k]!);
            delete timers.current[k];
            onComplete?.(f);
          }
          return { ...p, [k]: v };
        });
      }, 90);
    });
  };

  return (
    <FileUpload
      files={files}
      onFilesChange={handleChange}
      multiple
      accept="image/*"
      label={label}
      hint={hint}
      title="로고 이미지를 올려주세요"
      renderTrailing={(f) => {
        const v = progress[key(f)] ?? 0;
        return v >= 100 ? (
          <Tag size="xs" color="sage" variant="plain">
            완료
          </Tag>
        ) : (
          <Box width="sm">
            <ProgressBar value={v} />
          </Box>
        );
      }}
    />
  );
};
