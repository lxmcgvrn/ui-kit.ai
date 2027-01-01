import { RuleTester } from "eslint";
import path from "node:path";
import { parser } from "typescript-eslint";
import { describe, test } from "vitest";

import { createClassOrder } from "./class-order.mjs";

RuleTester.describe = describe;
RuleTester.it = test;

const tester = new RuleTester({ languageOptions: { parser } });

/** A list of class strings that should change. */
const invalid = (name: string, lines: string[], sorted: string[]) => ({
  code: `tv({ base: [${print(lines)}] })`,
  errors: [{ messageId: "order" }],
  name,
  output: `tv({ base: [${print(sorted)}] })`,
});

/** Quotes each string, but not a comment or a blank line. */
const print = (lines: string[]) =>
  lines
    .map((line) =>
      line === "" || line.startsWith("//") ? `${line}\n` : `"${line}",\n`,
    )
    .join("")
    .replace(/,\n$/, "");

const classOrder = await createClassOrder(
  path.resolve(
    import.meta.dirname,
    "../../../packages/components/src/test/screenshot.css",
  ),
);

tester.run("class-order", classOrder as never, {
  invalid: [
    invalid(
      "gives each group of classes at rest a string, in order, and colors a block",
      [
        "focus-ring text-sm rounded-sm",
        "font-medium bg-base border",
        "text-lo-contrast px-2 flex",
        "ease-out cursor-pointer transition-colors",
      ],
      [
        "flex",
        "rounded-sm border px-2",
        "text-sm font-medium",
        "focus-ring cursor-pointer",
        "ease-out transition-colors",
        "",
        "bg-base text-lo-contrast",
      ],
    ),
    invalid(
      "leaves a blank line, then gives each variant a string, in Tailwind's order",
      [
        "selected:bg-base",
        "disabled:opacity-50",
        "pressed:bg-base hover:bg-base",
        "selected:pressed:bg-base",
        "focus-visible:z-1",
        "flex",
        "disabled:cursor-not-allowed",
      ],
      [
        "flex",
        "",
        "hover:bg-base",
        "focus-visible:z-1",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "pressed:bg-base",
        "selected:bg-base",
        "selected:pressed:bg-base",
      ],
    ),
    invalid(
      "puts what changes in forced colors last, in a block of its own",
      [
        "forced-color-adjust-none",
        "disabled:forced-colors:text-[GrayText]",
        "forced-colors:flex bg-base",
        "selected:bg-base",
      ],
      [
        "bg-base",
        "",
        "selected:bg-base",
        "",
        "forced-color-adjust-none",
        "forced-colors:flex",
        "disabled:forced-colors:text-[GrayText]",
      ],
    ),
    invalid(
      "adds a missing blank line",
      ["flex", "hover:flex"],
      ["flex", "", "hover:flex"],
    ),
    invalid(
      "removes any other blank line",
      ["flex", "", "px-2", "", "hover:flex", "", "pressed:flex"],
      ["flex", "px-2", "", "hover:flex", "pressed:flex"],
    ),
    invalid(
      "tells a border's width from its color, and a text's size from its color",
      ["text-[92%] border-b text-(--color) border-md-contrast text-center"],
      [
        "border-b",
        "text-[92%] text-center",
        "",
        "text-(--color) border-md-contrast",
      ],
    ),
    invalid(
      "puts a class in the group that most of its CSS is in",
      ["truncate sr-only"],
      ["sr-only", "truncate"],
    ),
    invalid(
      "groups negative and important classes as it does any other",
      ["border-inherit! -mx-1"],
      ["-mx-1", "", "border-inherit!"],
    ),
    invalid(
      "puts a class that others refer to, and a variable, with the layout",
      ["px-2 group/row [--gap:0px]"],
      ["group/row [--gap:0px]", "px-2"],
    ),
    invalid(
      "reads the colons in brackets as part of a class",
      ["[&:focus-within]:px-1 hover:[&:not([a])]:px-1", "flex"],
      ["flex", "", "[&:focus-within]:px-1", "hover:[&:not([a])]:px-1"],
    ),
    invalid(
      "moves a string with its comment, and keeps its classes together",
      ["text-sm", "// a wide area to click", "px-1 flex", "grid"],
      ["// a wide area to click", "px-1 flex", "grid", "text-sm"],
    ),
    invalid(
      "leaves the blank line above a comment",
      ["flex", "// unless it's disabled", "hover:flex"],
      ["flex", "", "// unless it's disabled", "hover:flex"],
    ),
    {
      code: 'tv({ base: ["px-2", // a wide area\n"grid", // rows\n] })',
      errors: [{ messageId: "order" }],
      name: "keeps a comment at the end of a line with its string",
      output: 'tv({ base: [// rows\n"grid",\n// a wide area\n"px-2",\n] })',
    },
    {
      code: 'tv({ base: ["px-2", "flex", // a row\n] })',
      errors: [{ messageId: "order" }],
      name: "gives a comment to the nearest string on its line",
      output: 'tv({ base: [// a row\n"flex",\n"px-2",\n] })',
    },
    {
      code: 'twMerge("px-2", "flex", fn(a /* note */))',
      errors: [{ messageId: "order" }],
      name: "sorts a call's strings, and keeps its other arguments",
      output: 'twMerge("flex",\n"px-2", fn(a /* note */))',
    },
    {
      code: 'tv({ base: [row(), // shared\n"px-2", "flex", isWide && "w-full"] })',
      errors: [{ messageId: "order" }],
      name: "sorts the strings between other values",
      output:
        'tv({ base: [row(), // shared\n"flex",\n"px-2", isWide && "w-full"] })',
    },
    {
      code: 'tv({ compoundVariants: [{ size: "sm", class: ["px-2", "flex"] }] })',
      errors: [{ messageId: "order" }],
      name: "sorts the classes of a compound variant",
      output:
        'tv({ compoundVariants: [{ size: "sm", class: ["flex",\n"px-2"] }] })',
    },
    {
      code: 'tv({ base: ["flex", "columns-2 [hyphens:auto]"] })',
      errors: [{ data: { name: "[hyphens:auto]" }, messageId: "group" }],
      name: "reports a class that fits no group",
      output: null,
    },
  ],
  valid: [
    {
      code: 'tv({ base: [\n"flex",\n"px-2",\n\n"hover:px-3",\n"pressed:px-3"] })',
      name: "allows sorted classes",
    },
    {
      code: 'tv({ base: ["flex", "hover:px-3"] })',
      name: "needs no blank line in a list on one line, where Prettier removes it",
    },
    {
      code: 'tv({ compoundVariants: [{ display: ["table", "block"], class: ["flex"] }] })',
      name: "leaves the values that a compound variant is for",
    },
    {
      code: 'twMerge(["table", "block"].includes(display) && "p-2")',
      name: "leaves the values that a condition checks",
    },
    {
      code: 'tv({ base: ["px-2 a-new-token", "flex"] })',
      name: "leaves a list with a class that Tailwind doesn't know",
    },
    {
      code: 'tv({ base: "px-2 flex" })',
      name: "leaves the order in a single string to Prettier",
    },
    {
      code: 'twMerge("px-2 flex", className)',
      name: "leaves a string that a call takes on its own",
    },
    {
      code: 'mergeClassName("px-2 flex", className)',
      name: "leaves the one string that `mergeClassName` takes",
    },
    { code: 'const keys = ["px-2", "flex"]', name: "allows any other list" },
  ],
});
