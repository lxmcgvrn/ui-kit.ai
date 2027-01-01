import css from "@eslint/css";
import { RuleTester } from "eslint";
import path from "node:path";
import { tailwind4 } from "tailwind-csstree";
import { describe, test } from "vitest";

import { createClassGroups } from "./class-groups.mjs";
import { createCssOrder } from "./css-order.mjs";

RuleTester.describe = describe;
RuleTester.it = test;

const tester = new RuleTester({
  language: "css/css",
  languageOptions: { customSyntax: tailwind4, tolerant: true },
  plugins: { css },
} as never);

const classGroups = await createClassGroups(
  path.resolve(
    import.meta.dirname,
    "../../../packages/components/src/test/screenshot.css",
  ),
);

tester.run("css-order", createCssOrder(classGroups) as never, {
  invalid: [
    {
      code: ".row {\n@apply px-2 flex;\n@apply gap-2 bg-base;\n}",
      errors: [{ messageId: "order" }],
      filename: "row.css",
      name: "gives each group a line at rest",
      output: ".row {\n@apply flex gap-2;\n@apply px-2;\n@apply bg-base;\n}",
    },
    {
      code: ".row {\n@variant hover {\n@apply px-2;\n@apply flex;\n}\n}",
      errors: [{ messageId: "order" }],
      filename: "row.css",
      name: "gives a state one line",
      output: ".row {\n@variant hover {\n@apply px-2 flex;\n}\n}",
    },
    {
      code: ".row {\n@variant selected { @apply flex; }\n@variant pressed { @apply grid; }\n/* why */\n@variant hover { @apply block; }\nwidth: 1px;\n}",
      errors: [{ messageId: "order" }],
      filename: "row.css",
      name: "puts states in the order they should win, with their comments",
      output:
        ".row {\nwidth: 1px;\n\n/* why */\n@variant hover { @apply block; }\n\n@variant pressed { @apply grid; }\n\n@variant selected { @apply flex; }\n}",
    },
    {
      code: ".row {\n@apply px-2;\n/* why */\n@apply flex;\n}",
      errors: [{ messageId: "order" }],
      filename: "row.css",
      name: "keeps the classes below a comment together",
      output: ".row {\n/* why */\n@apply flex;\n@apply px-2;\n}",
    },
    {
      code: ".row { @apply hover:flex; }",
      errors: [{ messageId: "variant" }],
      filename: "row.css",
      name: "bans a variant in @apply",
    },
    {
      code: ".row { & svg { @apply size-4; } }",
      errors: [{ messageId: "parent" }],
      filename: "row.css",
      name: "bans styling what's inside an element",
    },
    {
      code: ".row svg { @apply size-4; }\n.cell { @apply flex; }",
      errors: [{ messageId: "name" }, { messageId: "name" }],
      filename: "row.css",
      name: "bans a name that isn't the file's",
    },
    {
      code: ".row--small { @apply p-1; }\n.row { @apply p-2; }",
      errors: [{ messageId: "base" }],
      filename: "row.css",
      name: "puts a variant below what it changes",
    },
    {
      code: ".row { @apply flex!; }",
      errors: [{ messageId: "important" }],
      filename: "row.css",
      name: "bans an important class",
    },
    {
      code: ".row-item { @apply flex; }",
      errors: [{ messageId: "name" }],
      filename: "row.css",
      name: "bans a part that isn't named as one",
    },
  ],
  valid: [
    {
      code: ".row__item { @apply flex; @apply px-2; .row & { @apply p-4; } @variant hover { @apply px-4; } }",
      filename: "row.css",
      name: "allows an element's own styles, by where it is",
    },
    {
      code: ".row { @apply flex; }\n.row--small { @apply p-1; }\n.row__end-icon--on { @apply p-2; }",
      filename: "row.css",
      name: "allows variants, parts, and variants of a part",
    },
  ],
});
