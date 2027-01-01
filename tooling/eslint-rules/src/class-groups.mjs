import { __unstable__loadDesignSystem } from "@tailwindcss/node";
import { readFile } from "node:fs/promises";
import path from "node:path";

/** @typedef {Awaited<ReturnType<typeof __unstable__loadDesignSystem>>} Tailwind */

/**
 * @typedef {object} ClassGroups
 * @property {(name: string, variants: string[]) => number[]} readRank Where a class goes: its headings, from the last, then whether it has a variant.
 * @property {(name: string) => string[]} readVariants
 */

/** @typedef {ReturnType<Tailwind['candidatesToAst']>[number]} Css */

/**
 * Says what each class is for, from the CSS that Tailwind makes for it.
 * @param {string} stylesheet The path of the one that sets Tailwind up.
 * @returns {Promise<ClassGroups>}
 */
export async function createClassGroups(stylesheet) {
  const tailwind = await __unstable__loadDesignSystem(
    await readFile(stylesheet, "utf8"),
    { base: path.dirname(stylesheet) },
  );
  return { readRank, readVariants };

  /** @param {string} name */
  function readVariants(name) {
    const variants = tailwind.parseCandidate(name)[0]?.variants ?? [];
    return variants.map((variant) => tailwind.printVariant(variant)).reverse();
  }

  /**
   * @param {string} name
   * @param {string[]} variants
   */
  function readRank(name, variants) {
    if (variants.length > 0) {
      const headings = variants.map(readVariantHeading);
      const states = headings.filter((heading) => heading > CONTEXT);
      return [
        ...(states.length > 0
          ? states.sort((a, b) => b - a)
          : [Math.max(...headings)]),
        1,
      ];
    }
    return [
      findHeading(readProperties(tailwind.candidatesToAst([name])[0] ?? [])),
      0,
    ];
  }
}

/**
 * The heading for `focus` in `group-focus-visible/row`, or for `hover` in `[&:hover]`.
 * @param {string} variant
 */
function readVariantHeading(variant) {
  const state = variant.replace(
    /^(?:\[&:|(?:aria|group|has|in|max|peer)-)*([\w-]+).*/,
    "$1",
  );
  const heading = HEADINGS.findIndex(
    ({ name, variant }) => name === state || variant?.test(state) === true,
  );
  return heading === -1 ? CONTEXT : heading;
}

/**
 * The headings, in order, and what goes below each: at rest, the classes that
 * set a CSS property, and otherwise those with a variant of the same name.
 * @type {{ name: string, property?: RegExp, variant?: RegExp }[]}
 */
export const HEADINGS = [
  { name: "layout" },
  { name: "spacing", property: /^(margin|padding)/ },
  { name: "shape", property: /^(border.*-(radius|style|width)|box-shadow)$/ },
  {
    name: "color",
    property:
      /^(?!outline).*color|^(--theme|--tw-gradient|background|fill|filter|opacity|stroke)/,
  },
  {
    name: "text",
    property:
      /^(font|letter|line-height|list|overflow-wrap|text|white-space|word)/,
  },
  {
    name: "behavior",
    property: /^(appearance|cursor|pointer-events|resize|user-select)/,
  },
  { name: "motion", property: /^(animation|transition|will-change)/ },
  { name: "before" },
  { name: "after" },
  { name: "placeholder", variant: /^placeholder-shown$/ },
  {
    name: "media",
    variant: /^(\d?xl|sm|md|lg|dark|forced-colors|motion-\w+|print)$/,
  },
  { name: "context" },
  { name: "expanded", variant: /^open$/ },
  { name: "hover" },
  { name: "focus", property: /^outline/, variant: /^focus-(visible|within)$/ },
  { name: "pressed", variant: /^active$/ },
  { name: "dragging" },
  { name: "drop-target" },
  { name: "invalid" },
  { name: "disabled" },
  { name: "selected" },
  { name: "current" },
  { name: "entering" },
  { name: "exiting" },
];

const CONTEXT = HEADINGS.findIndex(({ name }) => name === "context");

/**
 * The CSS properties that a class sets, in any of its rules.
 * @param {Css} nodes
 * @returns {string[]}
 */
function readProperties(nodes) {
  return nodes.flatMap((node) => {
    if (node.kind === "declaration") {
      return [node.property];
    }
    return "nodes" in node ? readProperties(node.nodes) : [];
  });
}

/**
 * The heading that some CSS properties belong below.
 * @param {string[]} properties
 */
export function findHeading(properties) {
  const heading = HEADINGS.findIndex(({ property }) =>
    properties.some((name) => property?.test(name) === true),
  );
  return Math.max(heading, 0);
}

/**
 * @param {number[]} a
 * @param {number[]} b
 */
export function compare(a, b) {
  const index = a.findIndex((value, i) => value !== b[i]);
  return index === -1
    ? a.length - b.length
    : (a[index] ?? -1) - (b[index] ?? -1);
}
