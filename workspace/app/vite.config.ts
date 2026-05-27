import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { visualizer } from "rollup-plugin-visualizer";
import { resolve } from "node:path";

// dev 에서 workspace dep 을 *source* 로 해결.
// dist/ 가 존재하면 package.json exports 가 dist/index.js 로 매핑돼 vanilla-extract plugin 이
// .css.ts 를 처리하지 못하므로 (이미 컴파일된 js 만 봄), 명시적으로 source 를 alias.
//
// 새로고침 속도 결정:
//   - @vitejs/plugin-react: React Fast Refresh + 빠른 JSX 변환
//   - optimizeDeps.include: node_modules 를 prebundle 로 묶어 모듈 요청 수 감소
//   - server.warmup: 자주 쓰는 자리 사전 transform
// workspace dep (studio-ui) 는 alias source 라 prebundle 안 됨.
// 페이지는 App.tsx 에서 React.lazy 로 split 한다.
// repo 루트의 외부 md/html 자리 — chokidar 가 vite root (workspace/app) 밖이라
// 기본 watch 가 안 닿음. configureServer 에서 명시적으로 add 해서 HMR 트리거.
//   /docs · /developer-docs · /archive · /reports · /reports/plans
const externalContentRoots = [
  resolve(__dirname, "../../docs"),
  resolve(__dirname, "../../developer-docs"),
  resolve(__dirname, "../../archive"),
  resolve(__dirname, "../../reports"),
];

export default defineConfig({
  plugins: [
    react(),
    vanillaExtractPlugin(),
    {
      // 외부 콘텐츠 자리의 .md / .html 변경 시 HMR full-reload.
      // import.meta.glob 이 의존성을 등록하지만, chokidar 가 root 밖을 안 보면
      // 변경 자체를 감지 못 함. watcher 에 add 하고, change 이벤트에서 full-reload.
      name: "watch-external-content",
      configureServer(server) {
        server.watcher.add(externalContentRoots);
        const reload = (file: string) => {
          if (file.endsWith(".md") || file.endsWith(".html")) {
            server.ws.send({ type: "full-reload", path: "*" });
          }
        };
        server.watcher.on("change", reload);
        server.watcher.on("add", reload);
        server.watcher.on("unlink", reload);
      },
    },
    // ANALYZE=true 일 때만 visualizer 활성화 — dist/stats.html 생성.
    process.env.ANALYZE === "true" &&
      visualizer({
        filename: "dist/stats.html",
        gzipSize: true,
        brotliSize: true,
        template: "treemap",
      }),
  ],
  resolve: {
    alias: {
      "@studio-baeks/studio-ui": resolve(
        __dirname,
        "../packages/studio-ui/src/index.ts",
      ),
    },
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react-router-dom",
      "react-markdown",
      "remark-gfm",
      "rehype-slug",
      "github-slugger",
    ],
  },
  server: {
    fs: {
      // docs/*.md 는 workspace 밖 (repo root/docs/) 에 있음 — 접근 허용.
      allow: [resolve(__dirname, "../.."), resolve(__dirname, "..")],
    },
    warmup: {
      // 첫 로드시 자주 쓰는 자리 사전 transform. cold start 단축.
      // studio-ui barrel + 진입 자리 (Home · Demo Index) + 자주 가는 데모.
      clientFiles: [
        "./src/main.tsx",
        "./src/App.tsx",
        "./src/components/DevPanel.tsx",
        "./src/pages/home/HomePage.tsx",
        "./src/pages/demo/DemoIndexPage.tsx",
        "../packages/studio-ui/src/index.ts",
      ],
    },
  },
});
