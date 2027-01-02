import { RuleTester } from "eslint";
import { parser } from "typescript-eslint";
import { describe, expect, test } from "vitest";

import { classOrder, readAllNames, readGroup } from "./class-order.mjs";

RuleTester.describe = describe;
RuleTester.it = test;

const tester = new RuleTester({ languageOptions: { parser } });

const errors = [{ messageId: "order" }];

/** Checks that a list of strings, with comments among them, is sorted into another. */
const sorts = (name: string, strings: string[], sorted: string[]) => ({
  code: print(strings),
  errors,
  name,
  output: print(sorted),
});

const print = (strings: string[]) => {
  const lines = strings.map((text) =>
    text.startsWith("//") ? `${text}\n` : `"${text}",\n`,
  );
  return `tv({ base: [${lines.join("").replace(/,\n$/, "")}] })`;
};

tester.run("class-order", classOrder as never, {
  invalid: [
    sorts(
      "gives each group of classes at rest a string, in order",
      [
        "transition-colors shadow-xs border-md-contrast bg-base truncate",
        "sr-only -mx-1 flex absolute [--gap:0px] svg-lh group/row",
        "cursor-pointer opacity-50 overflow-auto border text-hi-contrast w-full px-2",
      ],
      [
        "group/row",
        "svg-lh",
        "[--gap:0px]",
        "absolute",
        "flex",
        "-mx-1 px-2",
        "sr-only w-full",
        "truncate text-hi-contrast",
        "bg-base",
        "border border-md-contrast",
        "overflow-auto",
        "shadow-xs",
        "opacity-50",
        "cursor-pointer",
        "transition-colors",
      ],
    ),
    sorts(
      "puts a class that's in no group first, and apart from the rest",
      ["flex", "[quotes:none]"],
      ["[quotes:none]", "flex"],
    ),
    sorts(
      "keeps a transition with its duration, for people who allow motion",
      ["motion-safe:transition-colors", "duration-150 flex"],
      ["flex", "duration-150 motion-safe:transition-colors"],
    ),
    sorts(
      "gives each variant a string, in Tailwind's order, below the classes at rest",
      [
        "selected:flex disabled:flex",
        "selected:pressed:flex hover:flex",
        "flex",
        "[&:focus-within]:flex",
        "disabled:opacity-50",
      ],
      [
        "flex",
        "hover:flex",
        "disabled:flex disabled:opacity-50",
        "selected:flex",
        "selected:pressed:flex",
        "[&:focus-within]:flex",
      ],
    ),
    sorts(
      "puts hover, pressed, focus and disabled above the other variants",
      [
        "first:flex disabled:flex focus-visible:flex group-pressed/row:flex",
        "hover:flex group-disabled/row:flex pressed:flex group-hover/row:flex",
      ],
      [
        "group-hover/row:flex",
        "hover:flex",
        "group-pressed/row:flex",
        "pressed:flex",
        "focus-visible:flex",
        "group-disabled/row:flex",
        "disabled:flex",
        "first:flex",
      ],
    ),
    sorts(
      "keeps what `before` and `after` change together, below the other variants",
      [
        "hover:after:flex hover:before:flex before:absolute",
        "selected:flex after:flex",
      ],
      [
        "selected:flex",
        "before:absolute",
        "hover:before:flex",
        "after:flex",
        "hover:after:flex",
      ],
    ),
    sorts(
      "keeps variants that start the same together, where the first of them goes",
      [
        "group-first/row:last:flex",
        "group-last/row:flex",
        "group-first/row:flex",
      ],
      [
        "group-first/row:flex",
        "group-first/row:last:flex",
        "group-last/row:flex",
      ],
    ),
    sorts(
      "puts the opposite of a state below the state, if it's there",
      [
        "focus:not-last:flex focus:flex",
        "not-first:flex",
        "group-not-first/row:flex",
        "hover:not-first:flex",
        "hover:first:flex",
        "first:hover:flex",
        "first:flex",
        "group-first/row:flex",
      ],
      [
        "hover:first:flex",
        "hover:not-first:flex",
        "focus:flex",
        "focus:not-last:flex",
        "group-first/row:flex",
        "group-not-first/row:flex",
        "first:flex",
        "first:hover:flex",
        "not-first:flex",
      ],
    ),
    sorts(
      "puts what changes with the width below the group it changes",
      ["md:w-96 max-md:border-0 md:hover:flex", "border w-full"],
      ["w-full", "md:w-96", "border", "max-md:border-0", "md:hover:flex"],
    ),
    sorts(
      "puts what changes in forced colors last",
      [
        "selected:pressed:forced-colors:flex selected:forced-colors:flex",
        "forced-color-adjust-none before:flex",
      ],
      [
        "before:flex",
        "forced-color-adjust-none",
        "selected:forced-colors:flex",
        "selected:pressed:forced-colors:flex",
      ],
    ),
    sorts(
      "splits a string of over 60 characters into its groups, and fills each string",
      [
        "hover:cursor-pointer hover:bg-base hover:select-none hover:flex",
        "group-hover/table:flex-wrap group-hover/table:justify-center group-hover/table:gap-1",
      ],
      [
        "group-hover/table:flex-wrap group-hover/table:justify-center",
        "group-hover/table:gap-1",
        "hover:flex",
        "hover:bg-base",
        "hover:cursor-pointer hover:select-none",
      ],
    ),
    sorts(
      "keeps each comment above the class it was above, whatever its string becomes",
      [
        "// a wide area to click",
        "px-1 flex",
        "// that wraps",
        "flex-wrap",
        "// in a column",
        "flex-col",
      ],
      [
        "// that wraps",
        "// in a column",
        "flex flex-col flex-wrap",
        "// a wide area to click",
        "px-1",
      ],
    ),
    {
      code: 'tv({ base: [\n"px-2", // wide\n"flex", // a row\n// the end\n] })',
      errors,
      name: "keeps a comment that isn't above a string with the one before it",
      output: 'tv({ base: [// a row\n// the end\n"flex",\n// wide\n"px-2"] })',
    },
    sorts(
      "keeps a string that a lint rule is disabled for apart from its group",
      [
        "// eslint-disable-next-line no-undef -- over any color",
        "border-[#ffffff]",
        "rounded-full flex",
      ],
      [
        "flex",
        "rounded-full",
        "// eslint-disable-next-line no-undef -- over any color",
        "border-[#ffffff]",
      ],
    ),
    {
      code: 'tv({ base: [\n"flex",\n\n// wide\n\n"px-2",\n] })',
      errors,
      name: "removes blank lines",
      output: 'tv({ base: ["flex",\n// wide\n"px-2"] })',
    },
    {
      code: 'tv({ variants: { size: { sm: "px-2 flex" } } })',
      errors,
      name: "turns a string of several groups into a list",
      output: 'tv({ variants: { size: { sm: ["flex",\n"px-2"] } } })',
    },
    {
      code: 'tv({ base: ["flex flex-col"] })',
      errors,
      name: "turns a list of one group into a string",
      output: 'tv({ base: "flex flex-col" })',
    },
    {
      code: 'tv({ compoundVariants: [{ display: ["table", "block"], class: ["px-2", "flex"] }] })',
      errors,
      name: "sorts the classes of a compound variant, and not the values it's for",
      output:
        'tv({ compoundVariants: [{ display: ["table", "block"], class: ["flex",\n"px-2"] }] })',
    },
  ],
  valid: [
    {
      code: 'tv({ base: "flex-col flex" })',
      name: "leaves the order in a string to Prettier",
    },
    {
      code: 'tv({ base: [// a row\n"flex"] })',
      name: "leaves a list of one string that has a comment",
    },
    {
      code: 'tv({ base: ["px-2 a-new-token", "flex"] })',
      name: "leaves a list with a class that Tailwind doesn't know",
    },
    {
      code: 'tv({ base: ["px-2", "flex", isWide && "w-full"] })',
      name: "leaves a list with anything other than strings",
    },
    {
      code: 'cn({ base: ["px-2", "flex"] })',
      name: "leaves classes outside `tv`",
    },
  ],
});

test("every class that Tailwind has is in a group", () => {
  const names = readAllNames();
  expect(names).toContain("flex");
  expect(names.filter((name) => readGroup(name) === -1)).toEqual([]);
});
