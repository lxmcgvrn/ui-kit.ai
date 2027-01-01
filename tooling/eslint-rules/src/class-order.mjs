import { __unstable__loadDesignSystem } from "@tailwindcss/node";
import { readFile } from "node:fs/promises";
import path from "node:path";

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/** @typedef {Awaited<ReturnType<typeof __unstable__loadDesignSystem>>} Tailwind */

/**
 * Classes that share a string, with the comments above it.
 * @typedef {object} Line
 * @property {string[]} classes
 * @property {string[]} comments
 * @property {[block: number, place: number]} rank Where it goes: its block, then its place in it.
 */

/**
 * Sorts a list of class strings, so that every component's styles read the same
 * way, in blocks with a blank line between them: its structure, one group to a
 * string, then its colors, then each variant, such as `hover:`, and last, what
 * changes in forced colors.
 *
 * Tailwind says which CSS each class sets, which puts it in a group, and the
 * order of the variants, in which a later one wins. A string below a comment
 * keeps its classes, as the comment is about them.
 * @param {string} stylesheet The path of the one that sets Tailwind up.
 * @returns {Promise<TSESLint.RuleModule<'group' | 'order'>>}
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
 * @returns {TSESLint.RuleModule<'group' | 'order'>}
 */
const createRule = (tailwind) => ({
  create: ({ report, sourceCode }) => {
    /** @param {TSESTree.StringLiteral[]} nodes */
    const check = (nodes) => {
      const first = nodes[0];
      const last = nodes.at(-1);
      const classes = nodes.map(({ value }) =>
        value.split(/\s+/).filter(Boolean),
      );
      if (!first || !last || !classes.flat().every(isKnown)) {
        return;
      }

      const stray = classes
        .flat()
        .find((name) => !hasVariant(name) && readGroup(name) === -1);
      if (stray !== undefined) {
        report({ data: { name: stray }, messageId: "group", node: first });
        return;
      }

      const comments = readComments(sourceCode, nodes);
      const lines = nodes.map((node, index) => {
        const own = comments.filter((comment) => comment.node === node);
        const start = Math.min(
          ...[node, ...own].map(({ loc }) => loc.start.line),
        );
        return {
          classes: classes[index] ?? [],
          comments: own.map(({ text }) => text),
          hasGap: index > 0 && sourceCode.lines[start - 2]?.trim() === "",
        };
      });
      const sorted = sortLines(lines).map((line, index, all) => ({
        ...line,
        hasGap: index > 0 && line.rank[0] !== all[index - 1]?.rank[0],
      }));
      // Prettier removes a blank line from a list that fits on one.
      const isOneLine = first.loc.start.line === last.loc.end.line;
      const [before, after] = [lines, sorted].map((all) =>
        all
          .map((line) => print(isOneLine ? { ...line, hasGap: false } : line))
          .join(),
      );
      if (before === after) {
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
        // A string on its own is short enough to read as it is.
        readRuns(node.arguments)
          .filter((run) => run.length > 1)
          .forEach(check);
      },
      [CLASS_ARRAY]: (/** @type {TSESTree.ArrayExpression} */ node) => {
        readRuns(node.elements).forEach(check);
      },
    };

    /**
     * Whether a string is a class, and not a value of a variant, for example.
     * @param {string} name
     */
    function isKnown(name) {
      return MARKER.test(name) || compile(name).length > 0;
    }

    /** @param {string} name */
    function compile(name) {
      return tailwind.candidatesToAst([name])[0] ?? [];
    }

    /** @param {string} name */
    function hasVariant(name) {
      return readVariants(name) !== "";
    }

    /** @param {string} name */
    function readVariants(name) {
      return (tailwind.parseCandidate(name)[0]?.variants ?? [])
        .map((variant) => tailwind.printVariant(variant))
        .join();
    }

    /**
     * The group that most of a class's properties are in, or -1.
     * @param {string} name
     */
    function readGroup(name) {
      if (MARKER.test(name)) {
        return 0;
      }
      const properties = readProperties(compile(name));
      const counts = GROUPS.map((group) => countIn(group, properties));
      const most = Math.max(...counts);
      return most === 0 ? -1 : counts.indexOf(most);
    }

    /**
     * @param {string} name
     * @param {number} order Its place in Tailwind's CSS.
     * @returns {Line['rank']}
     */
    function readRank(name, order) {
      const isForced = readProperties(compile(name)).includes(
        "forced-color-adjust",
      );
      if (isForced || readVariants(name).includes("forced-colors")) {
        return [3, order];
      }
      if (hasVariant(name)) {
        return [2, order];
      }
      const group = readGroup(name);
      return group === COLOR ? [1, 0] : [0, group];
    }

    /**
     * @param {Omit<Line, 'rank'>[]} lines
     * @returns {Line[]}
     */
    function sortLines(lines) {
      // Each place is among the classes given, so give them all at once.
      const order = new Map(
        tailwind.getClassOrder(lines.flatMap(({ classes }) => classes)),
      );
      /** @type {Map<string, Line>} */
      const sorted = new Map();
      for (const [index, { classes, comments }] of lines.entries()) {
        for (const name of classes) {
          const variants = readVariants(name);
          const rank = readRank(name, Number(order.get(name)));
          const key =
            comments.length > 0 ? `${index}` : variants || rank.join();
          const line = sorted.get(key) ?? { classes: [], comments, rank };
          line.classes.push(name);
          // Prettier may sort another class first.
          line.rank = compare(rank, line.rank) < 0 ? rank : line.rank;
          sorted.set(key, line);
        }
      }
      return [...sorted.values()].sort((a, b) => compare(a.rank, b.rank));
    }
  },
  meta: {
    docs: { description: "Lists of classes read in the same order." },
    fixable: "code",
    messages: {
      group:
        "`{{name}}` sets CSS that isn't in a group. Add it to one in `class-order.mjs`.",
      order:
        "Sort these classes, or run `eslint --fix`. Give each of these a string, in this order: layout, box, text, interaction, motion. Leave a blank line, then give these a string each: colors, a blank line, each variant in Tailwind's order, a blank line, and each variant for forced colors.",
    },
    schema: [],
    type: "layout",
  },
});

/**
 * The comments among some strings, each with the one it's about: the string it
 * follows on a line, or else the next.
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 * @param {TSESTree.StringLiteral[]} nodes
 */
function readComments(sourceCode, nodes) {
  return nodes
    .flatMap((node, index) => {
      const next = sourceCode.getTokenAfter(node);
      return [
        ...(index === 0 ? readCommentsAbove(sourceCode, node) : []),
        ...sourceCode.getCommentsAfter(node),
        ...(next?.value === "," ? sourceCode.getCommentsAfter(next) : []),
      ];
    })
    .map((comment) => {
      const node =
        nodes.findLast(
          ({ loc, range }) =>
            loc.end.line === comment.loc.start.line &&
            range[1] <= comment.range[0],
        ) ?? nodes.find(({ range }) => comment.range[1] <= range[0]);
      return {
        loc: comment.loc,
        node,
        range: comment.range,
        text: sourceCode.getText(comment),
      };
    })
    .filter(({ node }) => node);
}

/**
 * Leaves out a comment at the end of the line before, which is about what's on it.
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 * @param {TSESTree.StringLiteral} node
 */
function readCommentsAbove(sourceCode, node) {
  const previous = sourceCode.getTokenBefore(node);
  return sourceCode
    .getCommentsBefore(node)
    .filter(
      ({ loc }) =>
        previous?.value !== "," || previous.loc.end.line < loc.start.line,
    );
}

/** @param {Omit<Line, 'rank'> & { hasGap: boolean }} line */
function print({ classes, comments, hasGap }) {
  return (
    (hasGap ? "\n" : "") +
    [...comments, JSON.stringify(classes.join(" "))].join("\n")
  );
}

/**
 * The strings next to each other in a list, such as those after a call.
 * @param {(TSESTree.Node | null)[]} nodes
 */
function readRuns(nodes) {
  /** @type {TSESTree.StringLiteral[][]} */
  const runs = [[]];
  for (const node of nodes) {
    if (isString(node)) {
      runs.at(-1)?.push(node);
    } else {
      runs.push([]);
    }
  }
  return runs;
}

/**
 * @param {TSESTree.Node | null} node
 * @returns {node is TSESTree.StringLiteral}
 */
function isString(node) {
  return (
    node !== null && node.type === "Literal" && typeof node.value === "string"
  );
}

/** An array of classes, rather than of the values that a compound variant is for, or that a condition checks. */
const CLASS_ARRAY =
  "CallExpression[callee.name=/^(?:mergeClassName|tv|twMerge)$/] ArrayExpression:not(MemberExpression > *, Property[key.name=/^compound/] Property:not([key.name=/^class/]) > *)";

/** A class with no styles of its own, which other classes refer to, such as `group/row`. */
const MARKER = /^(group|peer)(\/|$)/;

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

/** The CSS that each group of classes at rest sets, in order. */
const GROUPS = [
  // layout: where it goes, its size, how its content is laid out, and any variables
  [
    /^(bottom|clip|inset|isolation|left|object|overflow|position|right|rotate)/,
    /^(scale|scrollbar|top|translate|visibility|z-index)/,
    /^(aspect|height|max-|min-|width)/,
    /^(align|border-(collapse|spacing)|column|display|flex|gap|grid|justify)/,
    /^(order|place-|row-gap|vertical-align)/,
    /^--(?!theme|tw)/,
  ],
  // box: the space around and inside it, and its edges
  [/^(box-shadow|margin|padding)/, /^border.*-(radius|style|width)$/],
  // text
  [/^(font|letter|line-height|list|overflow-wrap|text|white-space|word)/],
  // interaction: how it answers a pointer or keyboard
  [/^(appearance|cursor|outline|pointer-events|resize|user-select)/],
  // motion
  [/^(animation|transition|will-change)/],
  // color, in a block of its own
  [
    /^(--theme|--tw-gradient|background|fill|filter|opacity|stroke)/,
    /^(border.*color|color|forced-color-adjust)$/,
  ],
];

/**
 * @param {RegExp[]} group
 * @param {string[]} properties
 */
function countIn(group, properties) {
  return properties.filter((property) =>
    group.some((pattern) => pattern.test(property)),
  ).length;
}

const COLOR = GROUPS.length - 1;

/**
 * @param {Line['rank']} a
 * @param {Line['rank']} b
 */
function compare(a, b) {
  return a[0] - b[0] || a[1] - b[1];
}
