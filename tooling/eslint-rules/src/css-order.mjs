import path from "node:path";

import { compare, findHeading, HEADINGS } from "./class-groups.mjs";
import { isComponentClass } from "./one-css-file.mjs";

/** @import { CSSRuleDefinition } from '@eslint/css' */
/** @import { AtrulePlain, BlockPlain, CssNodePlain, DeclarationPlain, RulePlain } from '@eslint/css-tree' */
/** @import { ClassGroups } from './class-groups.mjs' */

/**
 * A line of a block, or a block inside it, with the comments above it.
 * @typedef {object} Item
 * @property {string[]} classes What it applies, if that's all it does.
 * @property {string} comments
 * @property {boolean} isBlock
 * @property {number[]} rank
 * @property {string} text
 */

/**
 * Keeps every component's CSS in one shape: how it looks at rest, with an
 * `@apply` for each group of classes, then a block for what each variant
 * changes, with one `@apply`. States such as `hover` go last, in the order that they should win.
 * @param {ClassGroups} groups
 * @returns {CSSRuleDefinition<{ MessageIds: 'base' | 'important' | 'name' | 'order' | 'parent' | 'variant' }>}
 */
export const createCssOrder = ({ readRank, readVariants }) => ({
  create: ({ filename, report, sourceCode }) => {
    const block = path.basename(filename, ".css");

    return {
      Atrule: (node) => {
        if (node.name === "variant" && node.block) {
          check(node.block, false);
        }
      },
      Rule: (node) => {
        const selector = sourceCode.getText(node.prelude);
        const isAtRest = sourceCode.getParent(node)?.type === "StyleSheet";
        if (!isAtRest) {
          // `.list &` styles the element itself, but `& svg` styles another.
          if (!selector.endsWith("&")) {
            report({ messageId: "parent", node: node.prelude });
          }
        } else if (!isComponentClass(selector.slice(1), [block])) {
          report({ data: { block }, messageId: "name", node: node.prelude });
        }
        check(node.block, isAtRest);
      },
      StyleSheet: (node) => {
        const rules = node.children.filter((child) => child.type === "Rule");
        const names = rules.map(({ prelude }) => sourceCode.getText(prelude));
        for (const [index, name] of names.entries()) {
          const base = name.replace(/--.*/, "");
          if (names.indexOf(base) > index) {
            report({
              data: { base },
              messageId: "base",
              node: rules[index] ?? node,
            });
          }
        }
      },
    };

    /**
     * @param {BlockPlain} block
     * @param {boolean} isAtRest
     */
    function check(block, isAtRest) {
      const nodes =
        /** @type {(AtrulePlain | DeclarationPlain | RulePlain)[]} */ (
          block.children
        );
      const first = nodes[0];
      const last = nodes.at(-1);
      if (!first || !last) {
        return;
      }

      const items = nodes.map((node, index) =>
        readItem(node, nodes[index - 1]?.loc?.end.offset ?? start(block) + 1),
      );
      const variant = items.findIndex(({ classes }) =>
        classes.some((name) => readVariants(name).length > 0),
      );
      if (variant !== -1) {
        report({ messageId: "variant", node: nodes[variant] ?? first });
        return;
      }
      const important = items.findIndex(({ classes }) =>
        classes.some((name) => name.endsWith("!")),
      );
      if (important !== -1) {
        report({ messageId: "important", node: nodes[important] ?? first });
        return;
      }

      const sorted = sortItems(items, isAtRest);
      if (sorted.map(print).join() === items.map(print).join()) {
        return;
      }
      const end = last.loc?.end.offset ?? 0;
      const hasSemicolon = sourceCode.text[end] === ";";
      report({
        fix: (fixer) =>
          fixer.replaceTextRange(
            [start(block) + 1, hasSemicolon ? end + 1 : end],
            sorted
              .map((item, index) =>
                index > 0 && (item.isBlock || item.comments !== "")
                  ? `\n\n${print(item)}`
                  : `\n${print(item)}`,
              )
              .join(""),
          ),
        messageId: "order",
        node: first,
      });
    }

    /**
     * @param {AtrulePlain | DeclarationPlain | RulePlain} node
     * @param {number} from Where the last one ends.
     * @returns {Item}
     */
    function readItem(node, from) {
      const text = sourceCode.getText(node);
      const comments = sourceCode.text
        .slice(from, start(node))
        .replace(/^;/, "")
        .trim();
      if (node.type === "Declaration") {
        const rank = [0, findHeading([node.property])];
        return {
          classes: [],
          comments,
          isBlock: false,
          rank,
          text: `${text.trim()};`,
        };
      }

      const prelude = node.prelude ? sourceCode.getText(node.prelude) : "";
      if (node.type === "Atrule" && node.name === "apply") {
        // The parser leaves a last `!` out of the prelude.
        const classes = text
          .split(/[\s;]+/)
          .slice(1)
          .filter(Boolean);
        const ranks = classes.map((name) => readRank(name, []));
        const rank = [0, ...(ranks.toSorted(compare)[0] ?? [])];
        return { classes, comments, isBlock: false, rank, text };
      }
      // A selector, such as `.list &`, is as much context as `in-list` is.
      const rank = [
        1,
        ...readRank("", [node.type === "Atrule" ? prelude : "context"]),
      ];
      return { classes: [], comments, isBlock: true, rank, text };
    }

    /**
     * @param {Item[]} items
     * @param {boolean} isAtRest
     * @returns {Item[]}
     */
    function sortItems(items, isAtRest) {
      /** @type {Map<string, Item>} */
      const sorted = new Map();
      for (const item of items.flatMap(splitItem)) {
        const isMerged = item.classes.length === 1 && item.comments === "";
        const group = isAtRest ? `at rest ${item.rank}` : "variant";
        const key = isMerged ? group : `${sorted.size}`;
        const line = sorted.get(key);
        sorted.set(key, {
          ...item,
          classes: [...(line?.classes ?? []), ...item.classes],
          rank:
            line && compare(line.rank, item.rank) < 0 ? line.rank : item.rank,
        });
      }
      return [...sorted.values()].sort((a, b) => compare(a.rank, b.rank));
    }

    /**
     * An item for each class, unless a comment is about them all.
     * @param {Item} item
     */
    function splitItem(item) {
      if (item.classes.length === 0 || item.comments !== "") {
        return [item];
      }
      return item.classes.map((name) => ({
        ...item,
        classes: [name],
        rank: [0, ...readRank(name, [])],
      }));
    }
  },
  meta: {
    docs: { description: "Every component's CSS has the same shape." },
    fixable: "code",
    messages: {
      base: "Put this below `{{ base }}`, so that it wins.",
      important:
        "Put this where it wins without `!`, such as below what it changes.",
      name: "Name this after its file: `.{{ block }}`, a part such as `.{{ block }}__item`, or a variant of either, such as `.{{ block }}--primary`.",
      order: `Sort this, or run \`eslint --fix\`. Give each of these an \`@apply\` at rest, or a block if it's a variant, in this order: ${HEADINGS.map(({ name }) => name).join(", ")}.`,
      parent:
        "Give the element a class of its own, instead of styling it from around it.",
      variant:
        "Put what a variant changes in a block, such as `@variant hover { … }`.",
    },
    schema: [],
    type: "layout",
  },
});

/** @param {CssNodePlain} node */
function start(node) {
  return node.loc?.start.offset ?? 0;
}

/** @param {Item} item */
function print({ classes, comments, text }) {
  const line = classes.length > 0 ? `@apply ${classes.join(" ")};` : text;
  return comments === "" ? line : `${comments}\n${line}`;
}
