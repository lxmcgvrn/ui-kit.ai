import { RuleTester } from "eslint";
import { parser } from "typescript-eslint";
import { describe, test } from "vitest";

import { classOrder } from "./class-order.mjs";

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

tester.run("class-order", classOrder as never, {
  invalid: [
    invalid(
      "gives each group of classes at rest a string, in order",
      [
        "focus-ring text-sm rounded-sm",
        "font-medium bg-base border",
        "text-lo-contrast px-2 flex",
      ],
      [
        "flex",
        "px-2",
        "rounded-sm border",
        "bg-base text-lo-contrast",
        "text-sm font-medium",
        "focus-ring",
      ],
    ),
    invalid(
      "tells a border's width from its color, and a text's size from its color",
      ["text-[92%] border-b text-(--color) border-md-contrast text-center"],
      [
        "border-b",
        "text-(--color) border-md-contrast",
        "text-[92%] text-center",
      ],
    ),
    invalid(
      "groups negative and important classes as it does any other",
      ["border-inherit! -mx-1 flex"],
      ["flex", "-mx-1", "border-inherit!"],
    ),
    invalid(
      "puts states last, in order",
      [
        "selected:bg-base",
        "disabled:opacity-50",
        "pressed:bg-base",
        "md:flex",
        "hover:bg-base",
        "focus-visible:z-1",
        "flex",
      ],
      [
        "flex",
        "md:flex",
        "hover:bg-base",
        "focus-visible:z-1",
        "pressed:bg-base",
        "disabled:opacity-50",
        "selected:bg-base",
      ],
    ),
    invalid(
      "gives each state a string",
      ["hover:bg-base pressed:bg-base", "hover:border-hi-contrast"],
      ["hover:bg-base hover:border-hi-contrast", "pressed:bg-base"],
    ),
    invalid(
      "puts two states at once after each of them",
      ["selected:pressed:bg-base", "selected:bg-base", "pressed:bg-base"],
      ["pressed:bg-base", "selected:bg-base", "selected:pressed:bg-base"],
    ),
    invalid(
      "sorts a group's state as its own",
      ["group-pressed/day:bg-base", "group-hover/day:bg-base"],
      ["group-hover/day:bg-base", "group-pressed/day:bg-base"],
    ),
    invalid(
      "keeps other variants in the order they're in",
      ["last:pr-0 first:pl-0 last:mr-0", "flex"],
      ["flex", "last:pr-0 last:mr-0", "first:pl-0"],
    ),
    invalid(
      "reads the colons in brackets as part of a class",
      ["in-[td:first-child]:px-1", "hover:[&:not([a])]:px-1", "[--gap:0px]"],
      ["[--gap:0px]", "in-[td:first-child]:px-1", "hover:[&:not([a])]:px-1"],
    ),
    invalid(
      "moves a string with its comment, and keeps its classes together",
      ["px-2", "// a wide area to click", "flex w-full px-1", "grid"],
      ["// a wide area to click", "flex w-full px-1", "grid", "px-2"],
    ),
    {
      code: 'tv({ base: ["px-2", // a wide area\n"grid", // rows\n] })',
      errors: [{ messageId: "order" }],
      name: "keeps a comment at the end of a line with its string",
      output: 'tv({ base: [// rows\n"grid",\n// a wide area\n"px-2",\n] })',
    },
    {
      code: 'twMerge("px-2", "flex", className)',
      errors: [{ messageId: "order" }],
      name: "sorts the strings that a call starts with",
      output: 'twMerge("flex",\n"px-2", className)',
    },
  ],
  valid: [
    {
      code: 'tv({ base: ["flex", "px-2", "hover:px-3"] })',
      name: "allows sorted classes",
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
