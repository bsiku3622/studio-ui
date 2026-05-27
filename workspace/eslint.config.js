import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  {
    files: ["packages/*/src/**/*.{ts,tsx}", "app/src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: { "@typescript-eslint": tseslint, "react-hooks": reactHooks },
    rules: {
      ...tseslint.configs.recommended.rules,
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },

  // 절대 규칙 5 — Palette / accent-slots / oklch-curve 격리.
  // 패키지가 합쳐졌으므로 *폴더 경계* (src/core/ vs src/web/) 가 격리 자리.
  // src/web/ · src/core/resolvers/ · app/ 에서 palette/accent-slots/oklch-curve 의 *값* import 차단.
  // src/core/styles/theme.css.ts (codegen) 만 import 가능.
  {
    files: [
      "packages/studio-ui/src/core/resolvers/**/*.{ts,tsx}",
      "packages/studio-ui/src/web/**/*.{ts,tsx}",
      "app/src/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/tokens/palette"],
              importNames: ["palette"],
              message:
                "palette 의 값은 core 의 styles/theme.css.ts 에서만 import 가능 (절대 규칙 5).",
            },
            {
              group: ["**/tokens/oklch-curve"],
              message:
                "OKLCH curve 는 빌드 타임 전용 — core 의 styles/theme.css.ts 에서만.",
            },
            {
              group: ["**/tokens/accent-slots"],
              message:
                "accent slot 의 *값* 은 빌드 타임 전용 — core 의 styles/theme.css.ts 에서만.",
            },
          ],
        },
      ],
    },
  },

  // 절대 규칙 1·2 — 토큰값을 inline style 로 주입 금지.
  // .css.ts 의 className 으로만 토큰을 적용한다 (style={{ ...tokens... }} 차단).
  // 라이브러리 패키지(studio-ui) 전체에 적용. .css.ts 는 JSX 가 없어 자연히 무관.
  {
    files: ["packages/studio-ui/src/**/*.{ts,tsx}"],
    ignores: ["**/*.test.{ts,tsx}", "**/*.stories.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXAttribute[name.name='style'] MemberExpression[object.name='tokens']",
          message:
            "절대 규칙 1·2 — 토큰값을 inline style 로 주입 금지. .css.ts 의 className 으로 옮겨라.",
        },
      ],
    },
  },

  // 절대 규칙 3 — Molecule 이상에서 raw HTML 금지.
  // mol/comp/templ 는 Primitive/Atom(Box as=... 포함) 으로만 합성.
  // SVG 차트 태그(svg·g·line·text·path·circle·rect·polyline·polygon 등)는
  // zero-dep SVG island 로 CLAUDE.md 가 인정 → 목록에서 제외(허용).
  // mol/comp/templ 는 위 style 규칙과 파일이 겹치므로 두 selector 를 함께 둔다
  // (flat config 는 같은 rule 키를 병합하지 않고 후순위가 교체하기 때문).
  {
    files: [
      "packages/studio-ui/src/web/molecules/**/*.{ts,tsx}",
      "packages/studio-ui/src/web/components/**/*.{ts,tsx}",
      "packages/studio-ui/src/web/templates/**/*.{ts,tsx}",
    ],
    ignores: ["**/*.test.{ts,tsx}", "**/*.stories.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXAttribute[name.name='style'] MemberExpression[object.name='tokens']",
          message:
            "절대 규칙 1·2 — 토큰값을 inline style 로 주입 금지. .css.ts 의 className 으로 옮겨라.",
        },
        {
          selector:
            "JSXOpeningElement[name.name=/^(a|address|article|aside|b|blockquote|button|caption|code|dd|details|dialog|div|dl|dt|em|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|header|hr|i|iframe|img|input|label|legend|li|main|mark|nav|ol|option|p|picture|pre|s|section|select|small|span|strong|sub|summary|sup|table|tbody|td|textarea|tfoot|th|thead|time|tr|u|ul)$/]",
          message:
            "절대 규칙 3 — Molecule 이상 raw HTML 금지. Primitive/Atom(Box as=...)으로 합성하라. (SVG 차트 태그는 예외)",
        },
      ],
    },
  },
];
