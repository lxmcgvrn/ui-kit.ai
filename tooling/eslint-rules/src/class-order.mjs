import { __unstable__loadDesignSystem } from "@tailwindcss/node";
import { readFile } from "node:fs/promises";
import path from "node:path";

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/** @typedef {Awaited<ReturnType<typeof __unstable__loadDesignSystem>>} Tailwind */

/**
 * Classes that share a line, with the comments above it.
 * @typedef {object} Line
 * @property {string[]} classes
 * @property {string[]} comments
 * @property {number[]} rank Where it goes: its headings, from the last, then whether it has a variant.
 */

/**
 * Sorts a list of class strings, so that every component's styles read the same
 * way: how it looks at rest, one group to a line, then what each variant
 * changes, one variant to a line, with states such as `hover:` last. If the
 * list needs several headings, such as `// hover`, each goes above its lines. A
 * string below any other comment keeps its classes, as the comment is about them.
 *
 * Tailwind says what each class is for, from the CSS it makes for it.
 * @param {string} stylesheet The path of the one that sets Tailwind up.
 * @returns {Promise<TSESLint.RuleModule<'order'>>}
 */
export async function createClassOrder(stylesheet) {
  const tailwind = await __unstable__loadDesignSystem(
    await readFile(stylesheet, "utf8"),
    { base: path.dirname(stylesheet) },
  );
  return createRule(tailwind);
}

/**
 * @param {Tailwind} tailwind
 * @returns {TSESLint.RuleModule<'order'>}
 */
const createRule = (tailwind) => ({
  create: ({ report, sourceCode }) => {
    /** @param {(TSESTree.Node | null)[]} nodes */
    const check = (nodes) => {
      const first = nodes[0];
      const last = nodes.at(-1);
      if (!first || !last || !nodes.every(isString)) {
        return;
      }

      const texts = nodes.map(({ value }) =>
        value.split(/\s+/).filter(Boolean),
      );
      if (!texts.flat().every(isKnown)) {
        return;
      }

      const comments = readComments(sourceCode, nodes);
      const lines = nodes.map((node, index) => ({
        classes: texts[index] ?? [],
        comments: comments
          .filter((comment) => comment.node === node)
          .map(({ text }) => text),
      }));
      const sorted = sortLines(lines);
      if (sorted.map(print).join() === lines.map(print).join()) {
        return;
      }

      const ranges = [...nodes, ...comments].map(({ range }) => range);
      const start = Math.min(...ranges.map((range) => range[0]));
      const end = Math.max(...ranges.map((range) => range[1]));
      const next = sourceCode.getTokenAfter(last);
      const hasComma = next?.value === "," && next.range[1] <= end;
      report({
        fix: (fixer) =>
          fixer.replaceTextRange(
            [start, end],
            sorted.map(print).join(",\n") + (hasComma ? "," : ""),
          ),
        loc: { end: last.loc.end, start: first.loc.start },
        messageId: "order",
      });
    };

    return {
      "CallExpression[callee.name='twMerge']": (
        /** @type {TSESTree.CallExpression} */ node,
      ) => {
        const end = node.arguments.findIndex((argument) => !isString(argument));
        const strings =
          end === -1 ? node.arguments : node.arguments.slice(0, end);
        if (strings.length > 1) {
          check(strings);
        }
      },
      [CLASS_ARRAY]: (/** @type {TSESTree.ArrayExpression} */ node) => {
        check(node.elements);
      },
    };

    /**
     * Whether a string is a class, and not a value of a variant, for example.
     * @param {string} name
     */
    function isKnown(name) {
      return MARKER.test(name) || compile(name).length > 0;
    }

    /**
     * @param {Omit<Line, 'rank'>[]} lines
     * @returns {Omit<Line, 'rank'>[]}
     */
    function sortLines(lines) {
      /** @type {Map<string, Line>} */
      const sorted = new Map();
      for (const [index, { classes, comments }] of lines.entries()) {
        const kept = comments.filter((comment) => !isHeading(comment));
        for (const name of classes) {
          const variants = readVariants(name);
          const rank = readRank(name, variants);
          const key =
            kept.length > 0
              ? `${index}`
              : variants.join(":") || `at rest ${rank}`;
          const line = sorted.get(key) ?? { classes: [], comments: kept, rank };
          line.classes.push(name);
          // Prettier may sort another class first.
          line.rank = compare(rank, line.rank) < 0 ? rank : line.rank;
          sorted.set(key, line);
        }
      }

      const result = [...sorted.values()].sort((a, b) =>
        compare(a.rank, b.rank),
      );
      const headings = result.map(({ rank }) => HEADINGS[rank[0] ?? 0]?.name);
      const hasHeadings = new Set(headings).size > 1;
      return result.map(({ classes, comments }, index) => ({
        classes,
        comments:
          hasHeadings && headings[index] !== headings[index - 1]
            ? [`// ${headings[index]}`, ...comments]
            : comments,
      }));
    }

    /** @param {string} name */
    function compile(name) {
      return tailwind.candidatesToAst([name])[0] ?? [];
    }

    /** @param {string} name */
    function readVariants(name) {
      const variants = tailwind.parseCandidate(name)[0]?.variants ?? [];
      return variants
        .map((variant) => tailwind.printVariant(variant))
        .reverse();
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
      const properties = readProperties(compile(name));
      const heading = HEADINGS.findIndex(({ property }) =>
        properties.some((name) => property?.test(name) === true),
      );
      return [Math.max(heading, 0), 0];
    }
  },
  meta: {
    docs: { description: "Lists of classes read in the same order." },
    fixable: "code",
    messages: {
      order: `Sort these classes, or run \`eslint --fix\`. Give each of these a string, in this order, and a heading if there are several: ${HEADINGS.map(({ name }) => name).join(", ")}.`,
    },
    schema: [],
    type: "layout",
  },
});

/**
 * @param {TSESTree.Node | null} node
 * @returns {node is TSESTree.StringLiteral}
 */
function isString(node) {
  return (
    node !== null && node.type === "Literal" && typeof node.value === "string"
  );
}

/**
 * The comments among some strings, each with the one it's about: the string it
 * follows on a line, or else the next. A heading with nothing below it goes with
 * the last, to be removed.
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 * @param {TSESTree.StringLiteral[]} nodes
 */
function readComments(sourceCode, nodes) {
  return nodes
    .flatMap((node, index) => {
      const next = sourceCode.getTokenAfter(node);
      return [
        ...(index === 0 ? sourceCode.getCommentsBefore(node) : []),
        ...sourceCode.getCommentsAfter(node),
        ...(next?.value === "," ? sourceCode.getCommentsAfter(next) : []),
      ];
    })
    .map((comment) => {
      const text = sourceCode.getText(comment);
      const node =
        nodes.findLast(
          ({ loc, range }) =>
            loc.end.line === comment.loc.start.line &&
            range[1] <= comment.range[0],
        ) ??
        nodes.find(({ range }) => comment.range[1] <= range[0]) ??
        (isHeading(text) ? nodes.at(-1) : undefined);
      return { node, range: comment.range, text };
    })
    .filter(({ node }) => node);
}

/** @param {string} comment */
function isHeading(comment) {
  return HEADINGS.some(({ name }) => comment === `// ${name}`);
}

/**
 * The headings, in order, and what goes below each: at rest, the classes that
 * set a CSS property, and otherwise those with a variant of the same name.
 * @type {{ name: string, property?: RegExp, variant?: RegExp }[]}
 */
const HEADINGS = [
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

/** @param {Omit<Line, 'rank'>} line */
function print({ classes, comments }) {
  return [...comments, JSON.stringify(classes.join(" "))].join("\n");
}

/** An array of classes, rather than of the values that a compound variant is for, or that a condition checks. */
const CLASS_ARRAY =
  "CallExpression[callee.name=/^(?:mergeClassName|tv|twMerge)$/] ArrayExpression:not(MemberExpression > *, Property[key.name=/^compound/] Property:not([key.name=/^class/]) > *)";

/** A class with no styles of its own, which other classes refer to, such as `group/row`. */
const MARKER = /^(group|peer)(\/|$)/;

/**
 * @param {number[]} a
 * @param {number[]} b
 */
function compare(a, b) {
  const index = a.findIndex((value, i) => value !== b[i]);
  return index === -1
    ? a.length - b.length
    : (a[index] ?? -1) - (b[index] ?? -1);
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

const CONTEXT = HEADINGS.findIndex(({ name }) => name === "context");

/**
 * The CSS properties that a class sets, in any of its rules.
 * @param {ReturnType<Tailwind['candidatesToAst']>[number]} nodes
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
