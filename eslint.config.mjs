import css from "@eslint/css";
import jsPlugin from "@eslint/js";
import { createClassGroups } from "@ui-kit.ai/eslint-rules/class-groups";
import { createCssOrder } from "@ui-kit.ai/eslint-rules/css-order";
import { moduleOrder } from "@ui-kit.ai/eslint-rules/module-order";
import { createOneCssFile } from "@ui-kit.ai/eslint-rules/one-css-file";
import eslintConfigPrettier from "eslint-config-prettier";
import tailwindPlugin from "eslint-plugin-better-tailwindcss";
import { getDefaultSelectors } from "eslint-plugin-better-tailwindcss/defaults";
import { flatConfigs as importConfigs } from "eslint-plugin-import-x";
import jsdocPlugin from "eslint-plugin-jsdoc";
import { configs as perfectionistConfigs } from "eslint-plugin-perfectionist";
import react from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import { configs as sonarjsConfigs } from "eslint-plugin-sonarjs";
import { defineConfig } from "eslint/config";
import globals from "globals";
import path from "node:path";
import { tailwind4 } from "tailwind-csstree";
import { configs as tseslintConfigs } from "typescript-eslint";

/** Sets Tailwind up with the theme and the components' own classes. */
const COMPONENTS_CSS = path.resolve(
  import.meta.dirname,
  "packages/components/src/test/screenshot.css",
);

/** The rules in `tooling/eslint-rules`. */
const UI_KIT = {
  rules: {
    "css-order": createCssOrder(await createClassGroups(COMPONENTS_CSS)),
    "module-order": moduleOrder,
    "one-css-file": createOneCssFile(
      path.resolve(import.meta.dirname, "packages/components/src"),
    ),
  },
};

const SOURCE_FILES = ["**/*.{ts,tsx,js,jsx,mjs,cjs}"];

/** @type {import('eslint').Linter.Config} */
const ignores = {
  ignores: [
    "**/.next",
    "**/.turbo",
    "**/__snapshots__",
    "**/dist",
    "**/next-env.d.ts",
    "**/node_modules",
    "**/out",
    "**/vite.config.mjs.timestamp-*.mjs",
  ],
};

/** @type {import('eslint').Linter.Config[]} */
const presets = [
  jsPlugin.configs.recommended,
  sonarjsConfigs.recommended,
  // Every rule but `sort-arrays` and `sort-constructor-parameters`, as their order can change what code does.
  perfectionistConfigs["recommended-natural"],
  ...tseslintConfigs.recommended,
  importConfigs.recommended,
  importConfigs.typescript,
  reactHooksPlugin.configs.flat.recommended,
  eslintConfigPrettier,
];

/** @type {import('eslint').Linter.Config} */
const language = {
  files: SOURCE_FILES,
  languageOptions: {
    globals: {
      ...globals.browser,
      ...globals.node,
    },
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
      // In no `tsconfig.json`, as its MDX nodes have no types.
      projectService: { allowDefaultProject: ["apps/docs/rehype-article.mjs"] },
      tsconfigRootDir: import.meta.dirname,
    },
  },
  linterOptions: {
    reportUnusedDisableDirectives: "error",
  },
  name: "ui-kit/language",
  plugins: {
    react,
  },
  settings: {
    react: { version: "19" },
  },
};

/** @type {import('eslint').Linter.Config} */
const typescript = {
  files: SOURCE_FILES,
  name: "ui-kit/typescript",
  rules: {
    "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
    "@typescript-eslint/consistent-type-imports": "error",
    "@typescript-eslint/no-confusing-non-null-assertion": "error",
    "@typescript-eslint/no-deprecated": "error",
    "@typescript-eslint/no-empty-object-type": [
      "error",
      { allowInterfaces: "with-single-extends" },
    ],
    "@typescript-eslint/no-floating-promises": "error",
    "@typescript-eslint/no-misused-promises": [
      "error",
      { checksVoidReturn: { attributes: false } },
    ],
    "@typescript-eslint/no-non-null-assertion": "error",
    "@typescript-eslint/no-unnecessary-condition": "error",
    "@typescript-eslint/no-unused-vars": [
      "error",
      {
        args: "all",
        argsIgnorePattern: "^_",
        caughtErrors: "all",
        caughtErrorsIgnorePattern: "^_",
        destructuredArrayIgnorePattern: "^_",
        ignoreRestSiblings: true,
        varsIgnorePattern: "^_",
      },
    ],
    "@typescript-eslint/prefer-nullish-coalescing": "error",
    "@typescript-eslint/require-await": "error",
    "@typescript-eslint/strict-boolean-expressions": "error",
    "@typescript-eslint/switch-exhaustiveness-check": "error",
  },
};

/** Syntax that no file may use. A config that restricts more has to include it. */
const RESTRICTED_SYNTAX = [
  {
    message:
      "Alias React Aria components with `RAC`, as in `Button as RACButton`, so they read apart from ours.",
    selector:
      "ImportDeclaration[source.value='react-aria-components'] ImportSpecifier[imported.name=/^[A-Z]/]:not([local.name=/^RAC/])",
  },
  {
    // A longer class list rarely fits on a line.
    message:
      "Move a class list of over 70 characters to `tv`, as an array with a string for each group of related classes.",
    selector:
      "JSXAttribute[name.name=/[cC]lassName$/] :matches(Literal[value=/^[^]{71,}$/], TemplateElement[value.raw=/^[^]{71,}$/])",
  },
];

/** @type {import('eslint').Linter.Config} */
const imports = {
  files: SOURCE_FILES,
  name: "ui-kit/imports",
  // The rules that are off check what TypeScript does.
  rules: {
    "import-x/default": "off",
    "import-x/first": "error",
    "import-x/namespace": "off",
    "import-x/newline-after-import": "error",
    "import-x/no-cycle": "error",
    "import-x/no-duplicates": ["error", { considerQueryString: true }],
    "import-x/no-extraneous-dependencies": "error",
    "import-x/no-mutable-exports": "error",
    "import-x/no-relative-packages": "error",
    "import-x/no-self-import": "error",
    "import-x/no-unresolved": "off",
    "import-x/no-useless-path-segments": ["error", { noUselessIndex: true }],
  },
};

/** @type {import('eslint').Linter.Config} */
const javascript = {
  files: SOURCE_FILES,
  name: "ui-kit/javascript",
  rules: {
    curly: ["error", "all"],
    eqeqeq: ["error", "smart"],
    "no-console": ["error", { allow: ["warn", "error", "info"] }],
    "no-implicit-coercion": "error",
    "no-restricted-syntax": ["error", ...RESTRICTED_SYNTAX],
    "no-useless-rename": "error",
  },
};

/** @type {import('eslint').Linter.Config} */
const tailwind = {
  files: SOURCE_FILES,
  name: "ui-kit/tailwind",
  plugins: { "better-tailwindcss": tailwindPlugin },
  // Prettier's plugin sorts classes.
  rules: {
    "better-tailwindcss/enforce-canonical-classes": "error",
    "better-tailwindcss/enforce-shorthand-classes": "error",
    "better-tailwindcss/no-conflicting-classes": "error",
    "better-tailwindcss/no-deprecated-classes": "error",
    "better-tailwindcss/no-duplicate-classes": "error",
    "better-tailwindcss/no-unknown-classes": "error",
  },
  settings: {
    "better-tailwindcss": {
      cwd: import.meta.dirname,
      selectors: [
        ...getDefaultSelectors(),
        {
          kind: "callee",
          match: [{ type: "strings" }],
          name: "^mergeClassName$",
        },
      ],
    },
  },
};

// Each package can use only the classes in its own stylesheet.

/** @type {import('eslint').Linter.Config} */
const tailwindComponents = {
  files: ["packages/components/**"],
  name: "ui-kit/tailwind-components",
  rules: {
    "better-tailwindcss/no-restricted-classes": [
      "error",
      {
        restrict: [
          {
            message: "Use one of the theme's colors as it is, without opacity.",
            // Such as `bg-base/50`, but not `text-sm/6`, which sets a line height.
            pattern: String.raw`(?:^|:)(?!text-(?:xs|sm|base|lg|\d?xl)\/)(?:bg|border|caret|decoration|divide|fill|from|outline|ring|shadow|stroke|text|to|via)-[^:]+\/`,
          },
        ],
      },
    ],
  },
  settings: {
    "better-tailwindcss": {
      detectComponentClasses: true,
      entryPoint: COMPONENTS_CSS,
    },
  },
};

/** @type {import('eslint').Linter.Config} */
const tailwindDocs = {
  files: ["apps/docs/**"],
  name: "ui-kit/tailwind-docs",
  settings: {
    "better-tailwindcss": { entryPoint: "apps/docs/src/index.css" },
  },
};

/** @type {import('eslint').Linter.Config} */
const sonarjs = {
  files: SOURCE_FILES,
  name: "ui-kit/sonarjs",
  rules: {
    "sonarjs/cognitive-complexity": ["error", 10],
    // `@typescript-eslint/no-deprecated` reports these.
    "sonarjs/deprecation": "off",
    "sonarjs/function-return-type": "off",
    // The default order is the same in every locale.
    "sonarjs/no-alphabetical-sort": "off",
    "sonarjs/no-os-command-from-path": "off",
    "sonarjs/prefer-read-only-props": "off",
    "sonarjs/todo-tag": "off",
  },
};

/** @type {import('eslint').Linter.Config} */
const components = {
  files: ["packages/components/**/*.{ts,tsx,mjs}"],
  name: "ui-kit/components",
  rules: {
    "no-restricted-syntax": [
      "error",
      ...RESTRICTED_SYNTAX,
      {
        message:
          "Use single quotes in Tailwind arbitrary values: the build escapes double quotes.",
        selector: 'Literal[value=/-\\[[^\\]]*"/]',
      },
      {
        message: "Take `ref` as a prop: React 19 no longer needs `forwardRef`.",
        selector:
          ":matches(CallExpression[callee.name='forwardRef'], CallExpression[callee.property.name='forwardRef'])",
      },
    ],
    "react/display-name": [
      "error",
      { checkContextObjects: true, ignoreTranspilerName: true },
    ],
  },
};

/** How each prop that many components share is described, word for word. */
const SHARED_PROPS = {
  className:
    "The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.",
  intent:
    "The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.",
  isBorderless:
    "Whether to hide the field's border, such as when it sits inside another bordered element.",
  ref: "A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.",
  showCheckmarkOnSelected:
    "Whether to show a checkmark next to the selected options.",
  slotLeft:
    "A decorative element, such as an icon, before the content, with less padding on that side.",
  slotRight:
    "A decorative element, such as an icon, after the content, with less padding on that side.",
};

/** @type {import('eslint').Linter.Config} */
const classes = {
  files: ["packages/components/src/**"],
  ignores: ["**/examples/**", "**/*.test.*"],
  name: "ui-kit/classes",
  plugins: { "ui-kit": UI_KIT },
  rules: { "ui-kit/one-css-file": "error" },
};

/** Each component's CSS, which `index.css` puts in Tailwind's `components` layer. */
const styles = defineConfig({
  extends: [css.configs.recommended],
  files: ["packages/components/src/{components,styles}/**/*.css"],
  language: "css/css",
  languageOptions: { customSyntax: tailwind4, tolerant: true },
  name: "ui-kit/styles",
  plugins: {
    "better-tailwindcss": tailwindPlugin,
    css,
    "ui-kit": UI_KIT,
  },
  rules: {
    // Tailwind checks these, and it knows every variant.
    "css/no-invalid-at-rules": "off",
    "ui-kit/css-order": "error",
  },
});

/** @type {import('eslint').Linter.Config} */
const modules = {
  files: [
    "packages/components/src/components/*/*.tsx",
    "tooling/eslint-rules/src/*.mjs",
  ],
  ignores: ["**/*.test.*"],
  name: "ui-kit/modules",
  plugins: { "ui-kit": UI_KIT },
  rules: {
    "perfectionist/sort-modules": "off",
    "ui-kit/module-order": "error",
  },
};

/** @type {import('eslint').Linter.Config} */
const jsdoc = {
  files: ["packages/components/src/**"],
  ignores: ["**/examples/**", "**/*.test.*"],
  name: "ui-kit/jsdoc",
  plugins: { jsdoc: jsdocPlugin },
  rules: {
    "jsdoc/check-tag-names": ["error", { typed: true }],
    "jsdoc/multiline-blocks": ["error", { noSingleLineBlocks: true }],
    "jsdoc/no-restricted-syntax": [
      "error",
      {
        contexts: Object.entries(SHARED_PROPS).map(([name, description]) => ({
          comment: `JsdocBlock:not([description=${JSON.stringify(description)}])`,
          context: `TSPropertySignature[key.name='${name}']`,
          message: `Describe \`${name}\` as: ${description}`,
        })),
      },
    ],
    // Also counts a name that `{@linkcode}` links to as used.
    "jsdoc/no-undefined-types": "error",
    "jsdoc/require-jsdoc": [
      "error",
      {
        contexts: [
          "TSInterfaceBody > TSPropertySignature",
          "TSInterfaceBody > TSMethodSignature",
          "ExportNamedDeclaration > :matches(TSInterfaceDeclaration, TSTypeAliasDeclaration)[id.name!=/Props$/]",
        ],
        enableFixer: false,
        publicOnly: true,
        require: { ArrowFunctionExpression: true, FunctionDeclaration: true },
      },
    ],
  },
};

/** @type {import('eslint').Linter.Config} */
const examples = {
  files: ["packages/components/src/components/*/examples/**"],
  name: "ui-kit/examples",
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["./*", "../*"],
            message:
              "Import from `@ui-kit.ai/components`, as readers copy this code.",
          },
        ],
      },
    ],
    "react/display-name": "off",
  },
};

export default defineConfig([
  ignores,
  { extends: presets, files: SOURCE_FILES },
  language,
  typescript,
  javascript,
  imports,
  sonarjs,
  tailwind,
  tailwindComponents,
  tailwindDocs,
  components,
  classes,
  ...styles,
  modules,
  jsdoc,
  examples,
]);
