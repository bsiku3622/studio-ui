import { defineConfig } from "vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [vanillaExtractPlugin()],
  resolve: {
    alias: { "@": resolve(__dirname, "src") },
  },
  build: {
    // 다중 entry — `.` (전체 API · React 포함) + `./tokens` (토큰만, non-React 자리).
    // vite 6 부터 lib build 의 CSS 파일명은 `<name>.css` 기본 (이전 `style.css`).
    // package.json exports 의 `./styles.css` → `dist/studio-ui.css` 에 매핑됨.
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        // tokens entry 출력 자리 = `dist/tokens/index.js`. tsc 가 emit 하는 `dist/tokens/`
        // 폴더와 같은 자리 — runtime 과 types 가 한 폴더 안에서 자연스럽게 짝이 됨.
        "tokens/index": resolve(__dirname, "src/tokens/index.ts"),
      },
      formats: ["es"],
      cssFileName: "studio-ui",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
      ],
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
  },
});
