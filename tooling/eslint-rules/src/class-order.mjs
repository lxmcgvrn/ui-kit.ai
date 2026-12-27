/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * A string of classes, with the comments above it.
 * @typedef {object} Line
 * @property {string[]} classes
 * @property {string[]} comments
 */

/**
 * Sorts a list of class strings, so that every component's styles read the same
 * way: how it looks at rest, one group to a string, then what each variant
 * changes, one variant to a string, with states such as `hover:` last. A string
 * below a comment moves, but keeps its classes, as the comment is about them.
 * @type {TSESLint.RuleModule<'order'>}
 */
export const classOrder = {
  create: ({ report, sourceCode }) => {
    /**
     * @param {TSESTree.Node} parent
     * @param {(TSESTree.Node | null)[]} nodes
     */
    const check = (parent, nodes) => {
      const first = nodes[0];
      const last = nodes.at(-1);
      if (!first || !last || !nodes.every(isString)) {
        return;
      }

      // A comment is about the string it follows on a line, or else the next one.
      const comments = sourceCode.getCommentsInside(parent).map((comment) => ({
        comment,
        node:
          nodes.find(
            ({ loc, range }) =>
              loc.end.line === comment.loc.start.line &&
              range[1] <= comment.range[0],
          ) ?? nodes.find(({ range }) => comment.range[1] <= range[0]),
      }));
      const lines = nodes.map((node) => ({
        classes: node.value.split(/\s+/).filter(Boolean),
        comments: comments
          .filter((entry) => entry.node === node)
          .map(({ comment }) => sourceCode.getText(comment)),
      }));
      const sorted = sortLines(lines);
      if (sorted.map(print).join() === lines.map(print).join()) {
        return;
      }

      const ranges = [
        ...nodes.map(({ range }) => range),
        ...comments.flatMap(({ comment, node }) =>
          node ? [comment.range] : [],
        ),
      ];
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
          check(node, strings);
        }
      },
      "CallExpression[callee.name=/^(?:mergeClassName|tv|twMerge)$/] ArrayExpression":
        (/** @type {TSESTree.ArrayExpression} */ node) => {
          check(node, node.elements);
        },
    };
  },
  meta: {
    docs: { description: "Lists of classes read in the same order." },
    fixable: "code",
    messages: {
      order:
        "Sort these classes, or run `eslint --fix`. Give layout, spacing, shape, color, text and behavior a string each, in that order, then each variant, with states last: hover, focus, pressed, invalid, disabled, selected.",
    },
    schema: [],
    type: "layout",
  },
};

/**
 * @param {TSESTree.Node | null} node
 * @returns {node is TSESTree.StringLiteral}
 */
function isString(node) {
  return (
    node !== null && node.type === "Literal" && typeof node.value === "string"
  );
}

/** @param {Line[]} lines */
function sortLines(lines) {
  /** @type {Map<string, Line>} */
  const sorted = new Map();
  for (const [index, { classes, comments }] of lines.entries()) {
    if (comments.length > 0) {
      sorted.set(`comment ${index}`, { classes, comments });
      continue;
    }
    for (const name of classes) {
      const variants = readVariants(name);
      const key = variants === "" ? readGroup(name) : variants;
      const line = sorted.get(key) ?? { classes: [], comments: [] };
      line.classes.push(name);
      sorted.set(key, line);
    }
  }
  return [...sorted.values()].sort((a, b) => compare(rank(a), rank(b)));
}

/** @param {string} name */
function readVariants(name) {
  return VARIANTS.exec(name)?.[0] ?? "";
}

// `hover:` in `hover:bg-base`, or nothing in `bg-base` or `[--gap:0px]`
const VARIANTS = /^(?:(?:\[[^\]]*\]|\([^)]*\)|[^:[(])+:)*/;

/** @param {string} name */
function readGroup(name) {
  const utility = name.replace(/^-/, "").replace(/!$/, "");
  return GROUPS.find(({ pattern }) => pattern.test(utility))?.name ?? "layout";
}

/** What the classes at rest are for. Any other class is for layout. */
const GROUPS = [
  { name: "layout", pattern: /^border-(?:collapse|separate|spacing)/ },
  { name: "spacing", pattern: /^(?:[mp][belrstxy]?|space-[xy])-/ },
  { name: "shape", pattern: /^(?:border|divide)(?:-[belrstxy])?(?:-\d+)?$/ },
  { name: "shape", pattern: /^border-(?:dashed|dotted|solid)$/ },
  {
    name: "shape",
    pattern:
      /^(?:rounded|shadow)(?:-(?:[belrst]{1,2}|full))?(?:-(?:\d?x[ls]|sm|md|lg|none))?$/,
  },
  { name: "text", pattern: /^text-(?:\d?x[ls]$|sm$|base$|lg$|\[)/ },
  { name: "text", pattern: /^text-(?:left|center|right|start|end)$/ },
  { name: "text", pattern: /^text-(?:balance|pretty|wrap|nowrap)$/ },
  {
    name: "text",
    pattern: /^(?:font|leading|tracking|whitespace|wrap|break|line)-/,
  },
  {
    name: "text",
    pattern: /^(?:truncate|uppercase|underline|tabular-nums|svg-lh)$/,
  },
  {
    name: "color",
    pattern: /^(?:bg|text|border|divide|decoration|fill|stroke)-/,
  },
  { name: "color", pattern: /^(?:from|via|to|opacity|forced-color-adjust)-/ },
  { name: "color", pattern: /^(?:error|info|success|warning|on-accent)$/ },
  {
    name: "behavior",
    pattern:
      /^(?:focus-ring|outline|cursor|select|appearance|pointer-events)(?:-|$)/,
  },
  {
    name: "behavior",
    pattern: /^(?:transition|duration|ease|delay|animate|will-change)(?:-|$)/,
  },
];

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
 * Where a line goes: its group, then its states from the strongest, so that
 * `selected:pressed:` comes after both `pressed:` and `selected:`.
 * @param {Line} line
 */
function rank({ classes: [name = ""] }) {
  const variants = readVariants(name);
  if (variants === "") {
    return [GROUP_ORDER.indexOf(readGroup(name))];
  }
  const states = variants
    .split(":")
    .map((variant) =>
      STATES.indexOf(variant.replace(/^group-/, "").replace(/\/.*/, "")),
    )
    .filter((state) => state !== -1)
    .sort((a, b) => b - a);
  return [GROUP_ORDER.length, ...states];
}

const GROUP_ORDER = ["layout", "spacing", "shape", "color", "text", "behavior"];

/** The states, from the one that any other wins over to the one that wins. */
const STATES = [
  "hover",
  "focus",
  "focus-within",
  "focus-visible",
  "pressed",
  "dragging",
  "drop-target",
  "invalid",
  "disabled",
  "selected",
  "current",
];

/** @param {Line} line */
function print({ classes, comments }) {
  return [...comments, JSON.stringify(classes.join(" "))].join("\n");
}
