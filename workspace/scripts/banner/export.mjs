// Banner export — Playwright 로 readme · og 두 HTML 캔버스를 PNG 로 렌더.
//
// 출력 자리: workspace/app/public/  (vite 가 dist/ root 로 그대로 옮김.)
//   banner-readme.png       1280 × 400   1× (root README · packages README hero)
//   banner-readme@2x.png    2560 × 800   2× (retina)
//   og.png                  1200 × 630   1× (og:image · twitter:image)
//   og@2x.png               2400 × 1260  2× (retina)
//
// 사용: pnpm banners
// 동기화: 디자인 바꾼 뒤 이 스크립트 다시 돌리고 결과를 커밋.

import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const OUT_DIR = resolve(__dirname, "../../app/public");

/**
 * @typedef {{ html: string; out: string; width: number; height: number }} Banner
 */

/** @type {Banner[]} */
const BANNERS = [
  {
    html: join(__dirname, "readme.html"),
    out: "banner-readme",
    width: 1280,
    height: 400,
  },
  {
    html: join(__dirname, "og.html"),
    out: "og",
    width: 1200,
    height: 630,
  },
];

const SCALES = [1, 2];

const run = async () => {
  await mkdir(OUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  try {
    for (const banner of BANNERS) {
      for (const scale of SCALES) {
        // 별도 context = 별도 deviceScaleFactor (chromium 은 context 단위).
        const context = await browser.newContext({
          viewport: { width: banner.width, height: banner.height },
          deviceScaleFactor: scale,
        });
        const page = await context.newPage();

        const fileUrl = pathToFileURL(banner.html).toString();
        await page.goto(fileUrl, { waitUntil: "networkidle" });
        // 폰트 로드 완료 — Bricolage Grotesque 가 variable 이라 모든 axis 로드까지.
        await page.evaluate(() => document.fonts.ready);

        const buf = await page.screenshot({
          type: "png",
          clip: { x: 0, y: 0, width: banner.width, height: banner.height },
          omitBackground: false,
        });

        const suffix = scale === 1 ? "" : `@${scale}x`;
        const outPath = join(OUT_DIR, `${banner.out}${suffix}.png`);
        await writeFile(outPath, buf);
        console.log(
          `wrote ${banner.out}${suffix}.png  ${banner.width * scale}×${banner.height * scale}`,
        );

        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
