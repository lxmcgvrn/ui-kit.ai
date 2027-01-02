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
    "../../../packages/components/tailwind.css",
  ),
);

tester.run("class-order", classOrder as never, {
  invalid: [
    invalid(
      "gives each group of classes at rest a string, in order",
      [
        "focus-ring text-sm rounded-sm",
        "font-medium bg-base border",
        "text-lo-contrast px-2 flex svg-lh",
        "ease-out cursor-pointer transition-colors",
      ],
      [
        "svg-lh",
        "flex",
        "px-2",
        "text-sm font-medium text-lo-contrast",
        "bg-base",
        "rounded-sm border",
        "focus-ring cursor-pointer",
        "ease-out transition-colors",
      ],
    ),
    invalid(
      "keeps a transition with its duration, for people who allow motion",
      [
        "motion-safe:transition-colors bg-base",
        "relative transform-gpu",
        "before:motion-safe:transition-colors",
        "duration-150",
        "before:duration-150",
      ],
      [
        "relative",
        "bg-base",
        "motion-safe:transition-colors transform-gpu duration-150",
        "before:motion-safe:transition-colors before:duration-150",
      ],
    ),
    invalid(
      "puts the color of an edge with the edge, and of text or an underline with the text",
      [
        "border-b underline",
        "",
        "border-md-contrast text-hi-contrast decoration-current",
      ],
      [
        "underline text-hi-contrast decoration-current",
        "border-b border-md-contrast",
      ],
    ),
    invalid(
      "gives each variant a string, in Tailwind's order",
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
        "hover:bg-base",
        "focus-visible:z-1",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "pressed:bg-base",
        "selected:bg-base",
        "selected:pressed:bg-base",
      ],
    ),
    invalid(
      "keeps a variant's strings together, where the first of them goes",
      [
        "group-last/row:border-b-0",
        "group-first/row:flex",
        "hover:flex",
        "group-first/row:last:flex",
        "hover:before:flex",
      ],
      [
        "group-first/row:flex",
        "group-first/row:last:flex",
        "group-last/row:border-b-0",
        "hover:flex",
        "hover:before:flex",
      ],
    ),
    invalid(
      "puts what's for the opposite of a state below what's for the state",
      [
        "not-first:border-t",
        "not-first:hover:flex",
        "group-not-first/row:flex",
        "hover:not-first:flex",
        "not-last:mb-px",
        "hover:first:flex",
        "focus:flex",
        "group-first/row:flex",
        "first:flex",
        "first:hover:flex",
      ],
      [
        "not-last:mb-px",
        "group-first/row:flex",
        "group-not-first/row:flex",
        "first:flex",
        "first:hover:flex",
        "not-first:border-t",
        "not-first:hover:flex",
        "hover:first:flex",
        "hover:not-first:flex",
        "focus:flex",
      ],
    ),
    invalid(
      "splits a variant of over 60 characters into its groups, in the same order",
      [
        "hover:cursor-pointer hover:bg-tint-lo-contrast hover:select-none",
        "before:ease-out before:rounded-sm before:absolute before:inset-1.5 before:transition-colors",
      ],
      [
        "before:absolute before:inset-1.5",
        "before:rounded-sm",
        "before:ease-out before:transition-colors",
        "hover:bg-tint-lo-contrast",
        "hover:cursor-pointer hover:select-none",
      ],
    ),
    invalid(
      "splits a group of over 60 characters, and fills each line",
      [
        "group-data-compact/table:flex group-data-compact/table:flex-col group-data-compact/table:gap-1",
      ],
      [
        "group-data-compact/table:flex",
        "group-data-compact/table:flex-col",
        "group-data-compact/table:gap-1",
      ],
    ),
    {
      code: 'tv({ variants: { size: { sm: "px-2 hover:flex w-full flex" } } })',
      errors: [{ messageId: "order" }],
      name: "sorts a string of more than one group into an array",
      output:
        'tv({ variants: { size: { sm: ["flex",\n"px-2",\n"w-full",\n"hover:flex"] } } })',
    },
    {
      code: 'tv({ base: ["flex flex-col"] })',
      errors: [{ messageId: "array" }],
      name: "takes the only string out of an array",
      output: 'tv({ base: "flex flex-col" })',
    },
    invalid(
      "puts what changes in forced colors last",
      [
        "forced-color-adjust-none",
        "disabled:forced-colors:text-[GrayText]",
        "forced-colors:flex bg-base",
        "selected:bg-base",
      ],
      [
        "bg-base",
        "selected:bg-base",
        "forced-color-adjust-none",
        "forced-colors:flex",
        "disabled:forced-colors:text-[GrayText]",
      ],
    ),
    invalid(
      "removes every blank line",
      ["flex", "", "px-2", "", "hover:flex", "", "hover:before:flex"],
      ["flex", "px-2", "hover:flex", "hover:before:flex"],
    ),
    invalid(
      "puts a class in the group that most of its CSS is in",
      ["truncate sr-only"],
      ["sr-only", "truncate"],
    ),
    invalid(
      "groups negative and important classes as it does any other",
      ["border-inherit! -mx-1"],
      ["-mx-1", "border-inherit!"],
    ),
    invalid(
      "puts a name that other classes refer to first",
      ["hover:flex", "px-2 flex group/row"],
      ["group/row", "flex", "px-2", "hover:flex"],
    ),
    invalid(
      "puts what changes with the width below the group it changes",
      [
        "text-sm border h-dvh bg-base",
        "md:entering:scale-95",
        "md:h-auto md:max-h-full md:border-2 md:bg-base-raised",
        "max-md:border-0",
      ],
      [
        "h-dvh",
        "md:h-auto md:max-h-full",
        "text-sm",
        "bg-base",
        "md:bg-base-raised",
        "border",
        "max-md:border-0",
        "md:border-2",
        "md:entering:scale-95",
      ],
    ),
    invalid(
      "gives position, layout and size a string each",
      ["relative flex h-dvh max-w-dvw flex-col"],
      ["relative", "flex flex-col", "h-dvh max-w-dvw"],
    ),
    invalid(
      "gives what scrolls or clips an element a string, apart from its layout",
      ["p-1 flex scrollbar-thin overflow-auto", "items-center"],
      ["flex items-center", "p-1", "scrollbar-thin overflow-auto"],
    ),
    invalid(
      "puts a shadow below the edges",
      ["text-sm rounded-sm border shadow-xs border-md-contrast"],
      ["text-sm", "rounded-sm border border-md-contrast", "shadow-xs"],
    ),
    invalid(
      "puts a variable above the rest",
      ["px-2 flex relative [--gap:0px]"],
      ["[--gap:0px]", "relative", "flex", "px-2"],
    ),
    invalid(
      "reads the colons in brackets as part of a class",
      ["[&:focus-within]:px-1 hover:[&:not([a])]:px-1", "flex"],
      ["flex", "[&:focus-within]:px-1", "hover:[&:not([a])]:px-1"],
    ),
    invalid(
      "groups classes as if there were no comments, and keeps each above the class it was above",
      [
        "text-sm",
        "// a wide area to click",
        "px-1 flex",
        "// in a column",
        "flex-col",
        "// unless it's pressed",
        "hover:z-1",
        "hover:flex",
      ],
      [
        "// in a column",
        "flex flex-col",
        "// a wide area to click",
        "px-1",
        "text-sm",
        "// unless it's pressed",
        "hover:z-1 hover:flex",
      ],
    ),
    invalid(
      "keeps every comment when their classes share a string",
      ["// a row", "flex", "// that wraps", "flex-wrap"],
      ["// a row", "// that wraps", "flex flex-wrap"],
    ),
    invalid(
      "sorts a string that a lint rule is disabled for, but keeps it apart from its group",
      [
        "// eslint-disable-next-line no-undef -- over any color",
        "border-[#ffffff]",
        "shadow-lg",
        "flex",
        "rounded-full",
      ],
      [
        "flex",
        "rounded-full",
        "// eslint-disable-next-line no-undef -- over any color",
        "border-[#ffffff]",
        "shadow-lg",
      ],
    ),
    invalid(
      "removes a blank line above or below a comment",
      ["flex", "", "// unless it's disabled", "", "hover:flex"],
      ["flex", "// unless it's disabled", "hover:flex"],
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
      code: 'tv({ base: ["px-2", "flex", fn(a /* note */)] })',
      errors: [{ messageId: "order" }],
      name: "sorts a call's strings, and keeps its other arguments",
      output: 'tv({ base: ["flex",\n"px-2", fn(a /* note */)] })',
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
      code: `tv({
  base: [
    "svg-lh",
    "inline-flex shrink-0 items-center justify-center gap-1.5",
    "px-4 py-1.25",
    "text-center text-sm font-medium",
    "rounded-sm border",
    "focus-ring cursor-pointer",
    "transition-colors ease-out",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "in-data-field-group:focus-visible:outline-0",
    "in-data-field-group-segment:border-0",
    "has-data-[slot=slot-left]:pl-3",
    "has-data-[slot=slot-right]:pr-3",
  ],
})`,
      name: "allows a button's classes",
    },
    {
      code: `tv({
  base: [
    "relative isolate",
    "flex items-center",
    "px-5 py-2.75",
    "text-sm font-medium whitespace-nowrap text-lo-contrast",
    "cursor-pointer outline-0",
    "transition-colors ease-out",
    "group-orientation-horizontal/tabs:border-b",
    "group-orientation-horizontal/tabs:border-lo-contrast",
    "group-orientation-vertical/tabs:border-r",
    "group-orientation-vertical/tabs:border-lo-contrast",
    // outlines and tints the text, so that the tab's own corners, and its line, stay straight
    "before:absolute before:inset-1.5 before:-z-10",
    "before:rounded-sm",
    "before:outline-focus",
    "before:transition-colors before:ease-out",
    "hover:text-hi-contrast",
    "hover:before:bg-tint-lo-contrast",
    "focus-visible:before:outline-2",
    "disabled:text-placeholder disabled:cursor-not-allowed",
    "pressed:text-hi-contrast",
    "pressed:before:bg-tint-md-contrast",
    "selected:text-hi-contrast",
    "selected:border-(--theme-default-bg-accent-lo-contrast)",
    "selected:disabled:text-lo-contrast",
    "forced-color-adjust-none",
  ],
})`,
      name: "allows a tab's classes",
    },
    {
      code: 'tv({ base: [\n"flex",\n"px-2",\n"hover:px-3",\n"pressed:px-3"] })',
      name: "allows sorted classes",
    },
    {
      code: 'tv({ compoundVariants: [{ display: ["table", "block"], class: "flex" }] })',
      name: "leaves the values that a compound variant is for",
    },
    {
      code: 'tv({ base: [["table", "block"].includes(display) && "p-2"] })',
      name: "leaves the values that a condition checks",
    },
    {
      code: 'tv({ base: ["px-2 a-new-token", "flex"] })',
      name: "leaves a list with a class that Tailwind doesn't know",
    },
    {
      code: 'tv({ base: "flex-col flex" })',
      name: "leaves the order in a string of one group to Prettier",
    },
    {
      code: 'tv({ base: [// a row\n"flex"] })',
      name: "leaves the only string in an array that has a comment",
    },
    {
      code: 'twMerge("group relative flex", className)',
      name: "leaves the one string that `twMerge` takes",
    },
    { code: 'const keys = ["px-2", "flex"]', name: "allows any other list" },
  ],
});
