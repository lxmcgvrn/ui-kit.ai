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
 * @property {[section: number, group: number, order: number]} rank Where it goes: its section, its group in that, then its place in Tailwind's CSS.
 * @property {string} key Lines with the same one stay together: their first variant, or their section.
 * @property {string[]} variants The ones that its classes have, such as `first` and `hover` in `first:hover:flex`.
 */

/**
 * Sorts a list of class strings, so that every component's styles read the same
 * way: the name that other classes know it by, such as `group/row`, how it looks at
 * rest, one group to a string, its variants, one to a string, and last, what changes
 * in forced colors. What changes with the width, such as `md:`, goes below the group
 * that it changes, and a `not-` variant below its opposite. A variant's string that
 * gets too long is split into the same groups. There are no blank lines.
 *
 * Tailwind says which CSS each class sets, which puts it in a group, and the
 * order of the variants, in which a later one wins. A comment changes
 * none of this, and stays above the first class of the string that it was above,
 * unless it disables a lint rule, which then can't cover any other string's classes.
 * @param {string} stylesheet The path of the one that sets Tailwind up.
 * @returns {Promise<TSESLint.RuleModule<'array' | 'group' | 'order'>>}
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
 * @returns {TSESLint.RuleModule<'array' | 'group' | 'order'>}
 */
const createRule = (tailwind) => ({
  create: ({ report, sourceCode }) => {
    /** @param {TSESTree.StringLiteral[]} nodes */
    const check = (nodes) => {
      const first = nodes[0];
      const last = nodes.at(-1);
      const classes = nodes.map(readClasses);
      if (!first || !last || !classes.flat().every(isKnown)) {
        return;
      }

      const stray = classes
        .flat()
        .find(
          (name) =>
            !MARKER.test(name) && !hasState(name) && readGroup(name) === -1,
        );
      if (stray !== undefined) {
        report({ data: { name: stray }, messageId: "group", node: first });
        return;
      }

      const comments = readComments(sourceCode, nodes);
      const lines = nodes.map((node, index) => {
        const own = comments.filter((comment) => comment.node === node);
        return {
          classes: classes[index] ?? [],
          comments: own.map(({ text }) => text),
        };
      });
      const text = printAll(sortLines(lines));
      const hasGap = sourceCode.lines
        .slice(first.loc.start.line, last.loc.end.line)
        .some((line) => line.trim() === "");
      if (!hasGap && text === printAll(lines)) {
        return;
      }

      const ranges = [...nodes, ...comments].map(({ range }) => range);
      const start = Math.min(...ranges.map((range) => range[0]));
      const end = Math.max(...ranges.map((range) => range[1]));
      const next = sourceCode.getTokenAfter(last);
      const hasComma = next?.value === "," && next.range[1] <= end;
      report({
        fix: (fixer) =>
          fixer.replaceTextRange([start, end], text + (hasComma ? "," : "")),
        loc: { end: last.loc.end, start: first.loc.start },
        messageId: "order",
      });
    };

    return {
      [CLASS_ARRAY]: (/** @type {TSESTree.ArrayExpression} */ node) => {
        const [first, ...others] = node.elements;
        if (isString(first ?? null) && others.length === 0) {
          checkOnly(node, /** @type {TSESTree.StringLiteral} */ (first));
        }
        for (const run of readRuns(node.elements)) {
          check(run);
        }
      },
      [CLASS_STRING]: (/** @type {TSESTree.StringLiteral} */ node) => {
        const classes = readClasses(node);
        if (!classes.every(isKnown)) {
          return;
        }
        const sorted = sortLines([{ classes, comments: [] }]);
        if (sorted.length > 1) {
          report({
            fix: (fixer) => fixer.replaceText(node, `[${printAll(sorted)}]`),
            messageId: "order",
            node,
          });
        }
      },
    };

    /**
     * Takes a string out of an array that holds nothing else.
     * @param {TSESTree.ArrayExpression} array
     * @param {TSESTree.StringLiteral} node
     */
    function checkOnly(array, node) {
      const classes = readClasses(node);
      if (
        classes.every(isKnown) &&
        sourceCode.getCommentsInside(array).length === 0 &&
        sortLines([{ classes, comments: [] }]).length === 1
      ) {
        report({
          fix: (fixer) => fixer.replaceText(array, node.raw),
          messageId: "array",
          node: array,
        });
      }
    }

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

    /**
     * Whether a class has a variant other than the widths that it's for, or `motion-safe`.
     * @param {string} name
     */
    function hasState(name) {
      return readStates(name).some((variant) => !WIDTH.test(variant));
    }

    /**
     * A class's variants, other than `motion-safe`, so that a transition shares a
     * string with its duration.
     * @param {string} name
     */
    function readStates(name) {
      return readVariants(name).filter((variant) => variant !== "motion-safe");
    }

    /** @param {string} name */
    function readVariants(name) {
      return (tailwind.parseCandidate(name)[0]?.variants ?? []).map((variant) =>
        tailwind.printVariant(variant),
      );
    }

    /**
     * The group that most of a class's properties are in, or -1 if there's none. A tie
     * goes to the later one, such as to size for `sr-only`, which also sets spacing.
     * @param {string} name
     */
    function readGroup(name) {
      const css = compile(name);
      if (css.some((rule) => rule.kind === "rule" && SVG.test(rule.selector))) {
        return ICON;
      }
      const properties = readProperties(css);
      const counts = GROUPS.map((group) => countIn(group, properties));
      const most = Math.max(...counts);
      return most === 0 ? -1 : counts.lastIndexOf(most);
    }

    /**
     * @param {string} name
     * @param {number} order Its place in Tailwind's CSS.
     * @returns {Line['rank']}
     */
    function readRank(name, order) {
      if (MARKER.test(name)) {
        return [NAME, 0, order];
      }
      const isForced = readProperties(compile(name)).includes(
        "forced-color-adjust",
      );
      if (isForced || readVariants(name).includes("forced-colors")) {
        return [FORCED_COLORS, 0, order];
      }
      if (hasState(name)) {
        return [VARIANTS, 0, order];
      }
      return [REST, readGroup(name), order];
    }

    /**
     * A class's first variant, such as `hover` in `hover:before:flex`.
     * @param {string} name
     */
    function readFirstVariant(name) {
      return readVariants(name).at(-1) ?? "";
    }

    /**
     * Splits classes that are too long for a string into their groups, so that
     * each one starts a string of its own.
     * @param {string[]} sorted
     * @param {string[]} names The same classes, in the order that Prettier keeps them in.
     */
    function splitLine(sorted, names) {
      if (isShort(sorted)) {
        return [names];
      }
      return [...Map.groupBy(sorted, readGroup)]
        .toSorted(([a], [b]) => a - b)
        .flatMap(([, group]) => fillLines(group, names));
    }

    /**
     * @param {Pick<Line, 'classes' | 'comments'>[]} lines
     */
    function sortLines(lines) {
      // Each place is among the classes given, so give them all at once.
      const order = new Map(
        tailwind.getClassOrder(lines.flatMap(({ classes }) => classes)),
      );
      /** @param {string} name */
      const rankOf = (name) => readRank(name, Number(order.get(name)));
      /**
       * @param {string} a
       * @param {string} b
       */
      const compareNames = (a, b) => compare(rankOf(a), rankOf(b));

      const groups = Map.groupBy(
        lines.flatMap(({ classes, comments }, line) =>
          classes.map((name, index) => ({
            comments: index === 0 ? comments : [],
            name,
            // Keeps its string apart from the rest of its group.
            only: isDisabled(comments) ? line : "",
          })),
        ),
        ({ name, only }) =>
          [only, ...rankOf(name).slice(0, 2), ...readStates(name)].join(),
      );
      return sortByRank(
        [...groups.values()].flatMap((group) => {
          const names = group.map(({ name }) => name);
          // Prettier may have put them in another order.
          const sorted = names.toSorted(compareNames);
          const rank = rankOf(sorted[0] ?? "");
          return splitLine(sorted, names).map((classes) => ({
            classes,
            comments: pickComments(group, classes),
            key:
              rank[0] === VARIANTS
                ? readFirstVariant(sorted[0] ?? "")
                : `${rank[0]}`,
            rank,
            variants: readVariants(sorted[0] ?? "").toReversed(),
          }));
        }),
      );
    }
  },
  meta: {
    docs: { description: "Lists of classes read in the same order." },
    fixable: "code",
    messages: {
      array: "Use a plain string, as these classes are all in one group.",
      group:
        "`{{name}}` sets CSS that isn't in a group. Add it to one in `class-order.mjs`.",
      order:
        "Sort these classes, or run `eslint --fix`. Leave no blank lines. Start with a name, such as `group/row`. Then give each of these a string, in this order: icon size, variables, position, layout, spacing, size, text, background, edges, overflow, shadow, interaction, motion. An edge's color goes with the edge, and a text's with the text. Then add the variants, with a string for each, and forced colors. Put `not-first:` and the like below their opposite, such as `first:`. Put `md:` and other widths in a string below the group they change. Split a variant of over 60 characters into the same groups.",
    },
    schema: [],
    type: "layout",
  },
});

/** @param {TSESTree.StringLiteral} node */
function readClasses({ value }) {
  return value.split(/\s+/).filter(Boolean);
}

/** A class with no styles of its own, which other classes refer to, such as `group/row`. */
const MARKER = /^(group|peer)(\/|$)/;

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

/** @param {Pick<Line, 'classes' | 'comments'>[]} lines */
function printAll(lines) {
  return lines
    .map(({ classes, comments }) =>
      [...comments, JSON.stringify(classes.join(" "))].join("\n"),
    )
    .join(",\n");
}

/** An array of classes, rather than of the values that a compound variant is for, or that a condition checks. */
const CLASS_ARRAY =
  "CallExpression[callee.name='tv'] ArrayExpression:not(MemberExpression > *, Property[key.name=/^compound/] Property:not([key.name=/^class/]) > *)";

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

/** Several classes in a string of their own, such as `base: "flex w-full"`. */
const CLASS_STRING =
  "CallExpression[callee.name='tv'] Property > Literal.value[value=/\\s/]";

/** A variant for a width of the screen or a container, such as `md` or `@max-lg`. */
const WIDTH = /^@?((max|min)-.+|\d?xl|lg|md|sm)$/;

const SVG = /\bsvg\b/;

const ICON = 0;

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
  // icon: the size of the icons inside it, which no property tells apart
  [],
  // variables: those that we set, rather than the theme's or Tailwind's
  [/^--(?!theme|tw)/],
  // position: where it goes, and what it's above
  [
    /^(bottom|inset|isolation|left|position|right|rotate|scale|top)/,
    /^(translate|z-index)/,
  ],
  // layout: how its content is laid out
  [
    /^(clip|object|visibility)/,
    /^(align|border-(collapse|spacing)|column|display|flex|gap|grid|justify)/,
    /^(order|place-|row-gap|vertical-align)/,
  ],
  // spacing: around and inside it
  [/^(margin|padding)/],
  // size
  [/^(aspect|height|max-|min-|width)/],
  // text
  [
    /^(font|letter|line-height|list|white-space|word)/,
    /^(-webkit-text-|color$|text)/,
  ],
  // background, and anything else that paints it
  [
    /^(--theme|--tw-gradient|background|fill|filter|opacity|stroke)/,
    /^forced-color-adjust$/,
  ],
  // edges
  [/^border.*-(color|radius|style|width)$/],
  // overflow: what happens to content that doesn't fit
  [/^(overflow|overscroll|scrollbar)/],
  // shadow
  [/^box-shadow$/],
  // interaction: how it answers a pointer or keyboard
  [/^(appearance|cursor|outline|pointer-events|resize|user-select)/],
  // motion: what animates, and `transform-gpu`, which makes it smooth
  [/^(animation|transform$|transition|will-change)/],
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

/** The sections of a list, in order. */
const [NAME, REST, VARIANTS, FORCED_COLORS] = [0, 1, 2, 3];

/** @param {string[]} names */
function isShort(names) {
  return names.join(" ").length <= MAX_LENGTH;
}

/** Short enough to read at a glance, and to fit Prettier's 80 when indented. */
const MAX_LENGTH = 60;

/**
 * Splits classes between strings, each as long as it can be.
 * @param {string[]} sorted
 * @param {string[]} names The same classes, in the order that Prettier keeps them in.
 */
function fillLines(sorted, names) {
  /** @type {string[][]} */
  const lines = [];
  for (const name of sorted) {
    const line = lines.at(-1);
    if (line && isShort([...line, name])) {
      line.push(name);
    } else {
      lines.push([name]);
    }
  }
  return lines.map((line) => names.filter((name) => line.includes(name)));
}

/**
 * @param {Line['rank']} a
 * @param {Line['rank']} b
 */
function compare(a, b) {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

/**
 * Whether a comment disables a lint rule for the string below it.
 * @param {string[]} comments
 */
function isDisabled(comments) {
  return comments.some((comment) =>
    comment.includes("eslint-disable-next-line"),
  );
}

/**
 * Sorts lines by their place, then brings each variant's together, where the
 * first of them is.
 * @param {Line[]} lines
 */
function sortByRank(lines) {
  const sorted = lines.toSorted((a, b) => compare(a.rank, b.rank));
  const keys = sorted.map(({ key }) => key);
  const grouped = sorted.toSorted(
    (a, b) => keys.indexOf(a.key) - keys.indexOf(b.key),
  );
  return pairOpposites(grouped);
}

/**
 * Moves what's for the opposite of a state, such as `not-first:`, below what's for
 * the state. Both never apply at once, so neither has to win.
 * @param {Line[]} lines
 */
function pairOpposites(lines) {
  const paired = [...lines];
  // Each goes right below its state, so start with the last.
  for (const line of lines.toReversed()) {
    const index = line.variants.findIndex((variant) => NOT.test(variant));
    const state = line.variants
      .slice(0, index + 1)
      .map((variant) => variant.replace(NOT, "$1"));
    const pair = paired.findLast(
      ({ rank, variants }) =>
        rank[0] === line.rank[0] &&
        state.every((variant, place) => variant === variants[place]),
    );
    if (index !== -1 && pair) {
      paired.splice(paired.indexOf(line), 1);
      paired.splice(paired.indexOf(pair) + 1, 0, line);
    }
  }
  return paired;
}

/** A variant for the opposite of a state, such as `not-first` or `group-not-first/row`. */
const NOT = /^(group-|peer-)?not-/;

/**
 * The comments that go above a string, which are those of the classes in it.
 * @param {{ comments: string[], name: string }[]} group
 * @param {string[]} classes
 */
function pickComments(group, classes) {
  return group
    .filter(({ name }) => classes.includes(name))
    .flatMap(({ comments }) => comments);
}
