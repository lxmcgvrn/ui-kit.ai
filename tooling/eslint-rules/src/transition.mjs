/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * Checks that a list of classes with a transition also says how long it takes and
 * how it slows down, and puts what moves on the GPU.
 * @type {TSESLint.RuleModule<'missing'>}
 */
export const transition = {
  create: ({ report }) => {
    /** @param {TSESTree.StringLiteral[]} nodes */
    const check = (nodes) => {
      const classes = nodes.flatMap(readClasses);
      for (const node of nodes) {
        const missing = readClasses(node)
          .filter((name) => TRANSITION.test(name))
          .flatMap((name) => findMissing(name, classes));
        if (missing.length > 0) {
          const names = missing.join(" ");
          report({
            data: { names },
            fix: (fixer) =>
              fixer.insertTextBeforeRange(
                [node.range[1] - 1, node.range[1]],
                ` ${names}`,
              ),
            messageId: "missing",
            node,
          });
        }
      }
    };

    return {
      [`${CLASSES} ArrayExpression`]: (
        /** @type {TSESTree.ArrayExpression} */ { elements },
      ) => {
        check(elements.filter(isString));
      },
      [`${CLASSES} Literal`]: (/** @type {TSESTree.Literal} */ node) => {
        if (isString(node) && node.parent.type !== "ArrayExpression") {
          check([node]);
        }
      },
    };
  },
  meta: {
    docs: { description: "Transitions all work in the same way." },
    fixable: "code",
    messages: { missing: "Add `{{names}}` to go with the transition." },
    schema: [],
    type: "problem",
  },
};

/** @param {TSESTree.StringLiteral} node */
function readClasses({ value }) {
  return value.split(/\s+/).filter(Boolean);
}

/** A class that says what to animate, after any variants, such as `before:transition-colors`. */
const TRANSITION = /^(.*:)?transition-(?!none$)/;

/**
 * The classes that a transition needs, for the same variants, and doesn't have.
 * @param {string} name
 * @param {string[]} classes
 */
function findMissing(name, classes) {
  const variants = (TRANSITION.exec(name)?.[1] ?? "").replace(
    "motion-safe:",
    "",
  );
  const needed = MOVES.test(name) ? ["transform-gpu"] : [];
  return [...needed, "duration-150", "ease-out"]
    .filter((other) => {
      const start = variants + other.replace(/(?<=^(duration|ease)-).+/, "");
      return !classes.some((own) => own.startsWith(start));
    })
    .map((other) => variants + other);
}

/** What moves, turns or resizes an element. */
const MOVES = /transition-(transform|\[.*(rotate|scale|transform|translate))/;

/** Where classes are written. */
const CLASSES =
  ":matches(CallExpression[callee.name=/^(mergeClassName|tv|twMerge)$/], JSXAttribute[name.name=/[cC]lassName$/])";

/**
 * @param {TSESTree.Node | null} node
 * @returns {node is TSESTree.StringLiteral}
 */
function isString(node) {
  return (
    node !== null && node.type === "Literal" && typeof node.value === "string"
  );
}
