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

/** Quotes each string, but not a comment, which goes on the line above one. */
const print = (lines: string[]) =>
  lines
    .map((line) => (line.startsWith("//") ? `${line}\n` : `"${line}",\n`))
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
    {
      code: 'twMerge("px-2", "flex", fn(a /* note */))',
      errors: [{ messageId: "order" }],
      name: "keeps other arguments, and their comments",
      output:
        'twMerge(// layout\n"flex",\n// spacing\n"px-2", fn(a /* note */))',
    },
    invalid(
      "puts the classes for a focus ring with the focus state",
      ["focus-visible:bg-base", "outline-0", "hover:flex"],
      [
        "// hover",
        "hover:flex",
        "// focus",
        "outline-0",
        "focus-visible:bg-base",
      ],
    ),
    invalid(
      "finds a state in a parent, a descendant or a selector",
      [
        "peer-disabled:flex",
        "[&:hover]:flex",
        "has-pressed:flex",
        "not-hover:flex",
      ],
      [
        "// context",
        "not-hover:flex",
        "// hover",
        "[&:hover]:flex",
        "// pressed",
        "has-pressed:flex",
        "// disabled",
        "peer-disabled:flex",
      ],
    ),
    invalid(
      "gives each group of classes at rest a string and a heading, in order",
      [
        "focus-ring text-sm rounded-sm",
        "font-medium bg-base border",
        "text-lo-contrast px-2 flex",
      ],
      [
        "// layout",
        "flex",
        "// spacing",
        "px-2",
        "// shape",
        "rounded-sm border",
        "// color",
        "bg-base text-lo-contrast",
        "// text",
        "text-sm font-medium",
        "// focus",
        "focus-ring",
      ],
    ),
    invalid(
      "tells a border's width from its color, and a text's size from its color",
      ["text-[92%] border-b text-(--color) border-md-contrast text-center"],
      [
        "// shape",
        "border-b",
        "// color",
        "text-(--color) border-md-contrast",
        "// text",
        "text-[92%] text-center",
      ],
    ),
    invalid(
      "groups negative and important classes as it does any other",
      ["border-inherit! -mx-1"],
      ["// spacing", "-mx-1", "// color", "border-inherit!"],
    ),
    invalid(
      "puts states last, in order",
      [
        "selected:bg-base",
        "disabled:opacity-50",
        "pressed:bg-base",
        "md:flex",
        "before:flex",
        "hover:bg-base",
        "focus-visible:z-1",
        "flex",
      ],
      [
        "// layout",
        "flex",
        "// before",
        "before:flex",
        "// media",
        "md:flex",
        "// hover",
        "hover:bg-base",
        "// focus",
        "focus-visible:z-1",
        "// pressed",
        "pressed:bg-base",
        "// disabled",
        "disabled:opacity-50",
        "// selected",
        "selected:bg-base",
      ],
    ),
    invalid(
      "puts two states at once below the stronger one's heading",
      ["selected:pressed:bg-base", "selected:bg-base", "pressed:bg-base"],
      [
        "// pressed",
        "pressed:bg-base",
        "// selected",
        "selected:bg-base",
        "selected:pressed:bg-base",
      ],
    ),
    invalid(
      "sorts a group's state as its own",
      ["group-pressed/day:bg-base", "group-hover/day:bg-base"],
      [
        "// hover",
        "group-hover/day:bg-base",
        "// pressed",
        "group-pressed/day:bg-base",
      ],
    ),
    invalid(
      "keeps other variants in the order they're in, below one heading",
      ["last:pr-0 first:pl-0 last:mr-0", "flex"],
      ["// layout", "flex", "// context", "last:pr-0 last:mr-0", "first:pl-0"],
    ),
    invalid(
      "reads the colons in brackets as part of a class",
      ["hover:[&:not([a])]:px-1", "[&:focus-within]:px-1", "[--gap:0px]"],
      [
        "// layout",
        "[--gap:0px]",
        "// hover",
        "hover:[&:not([a])]:px-1",
        "// focus",
        "[&:focus-within]:px-1",
      ],
    ),
    invalid(
      "moves a string with its comment, and keeps its classes together",
      ["px-2", "// a wide area to click", "flex w-full px-1", "grid"],
      [
        "// layout",
        "// a wide area to click",
        "flex w-full px-1",
        "grid",
        "// spacing",
        "px-2",
      ],
    ),
    invalid(
      "removes a heading from a list that needs none",
      ["// hover", "hover:bg-base", "hover:flex"],
      ["hover:bg-base hover:flex"],
    ),
    invalid(
      "removes a heading whose classes are gone",
      ["// layout", "flex", "// hover", "// pressed", "pressed:flex"],
      ["// layout", "flex", "// pressed", "pressed:flex"],
    ),
    {
      code: 'tv({ base: ["flex",\n// hover\n] })',
      errors: [{ messageId: "order" }],
      name: "removes a heading at the end of a list",
      output: 'tv({ base: ["flex",\n] })',
    },
    {
      code: 'tv({ base: ["px-2", // a wide area\n"grid", // rows\n] })',
      errors: [{ messageId: "order" }],
      name: "keeps a comment at the end of a line with its string",
      output:
        'tv({ base: [// layout\n// rows\n"grid",\n// spacing\n// a wide area\n"px-2",\n] })',
    },
    {
      code: 'tv({ base: ["px-2", "flex", // a row\n] })',
      errors: [{ messageId: "order" }],
      name: "gives a comment to the nearest string on its line",
      output:
        'tv({ base: [// layout\n// a row\n"flex",\n// spacing\n"px-2",\n] })',
    },
    invalid(
      "places a commented string the same way in whatever order its classes are",
      ["text-sm", "// a wide area to click", "px-2 flex"],
      [
        "// layout",
        "// a wide area to click",
        "px-2 flex",
        "// text",
        "text-sm",
      ],
    ),
    {
      code: 'twMerge("px-2", "flex", className)',
      errors: [{ messageId: "order" }],
      name: "sorts the strings that a call starts with",
      output: 'twMerge(// layout\n"flex",\n// spacing\n"px-2", className)',
    },
    {
      code: 'tv({ compoundVariants: [{ size: "sm", class: ["px-2", "flex"] }] })',
      errors: [{ messageId: "order" }],
      name: "sorts the classes of a compound variant",
      output:
        'tv({ compoundVariants: [{ size: "sm", class: [// layout\n"flex",\n// spacing\n"px-2"] }] })',
    },
  ],
  valid: [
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
      code: 'twMerge("flex px-2", fn(a /* note */))',
      name: "leaves another argument's comment",
    },
    {
      code: 'tv({ base: [\n// layout\n"flex",\n// hover\n"hover:px-3"] })',
      name: "allows sorted classes, below their headings",
    },
    {
      code: 'tv({ base: ["hover:flex", "hover:before:flex"] })',
      name: "needs no heading in a list with only one section",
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
    {
      code: 'tv({ base: ["px-2", isWide && "flex"] })',
      name: "allows a list of more than strings",
    },
    { code: 'const keys = ["px-2", "flex"]', name: "allows any other list" },
  ],
});
