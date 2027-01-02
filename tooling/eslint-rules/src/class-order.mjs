import { __unstable__loadDesignSystem } from "@tailwindcss/node";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * @typedef {object} Class
 * @property {string[]} comments Those above its string, if it came first there.
 * @property {number} group Its place in `GROUPS`.
 * @property {number} index The place of the string it came from.
 * @property {string} name
 * @property {number} order Its place in Tailwind's CSS.
 * @property {string[]} path Its section, then its variants. Classes with the same path share a string.
 * @property {number} section Its group if it's at rest, or else one of the sections below them all.
 */

/**
 * Sorts the classes in `tv`, and gives each group of them a string, in the order
 * that `AGENTS.md` describes. Tailwind says which CSS a class sets, which puts it in
 * a group, and the order of the variants, and of the classes in a string, which
 * Prettier keeps too.
 * @type {TSESLint.RuleModule<'order'>}
 */
export const classOrder = {
  create: ({ report, sourceCode }) => ({
    [CLASSES]: (/** @type {TSESTree.Node} */ node) => {
      const strings = readStrings(node, sourceCode);
      const classes = strings.flat();
      if (!classes.every(isKnown)) {
        return;
      }

      const sorted = sortClasses(classes);
      const text = print(sorted);
      const isList = node.type === "ArrayExpression";
      const needsList =
        sorted.length !== 1 || sourceCode.getCommentsInside(node).length > 0;
      const isSorted = isList === needsList && text === print(strings);
      if (isSorted && !/\n\s*\n/.test(sourceCode.getText(node))) {
        return;
      }

      report({
        fix: (fixer) => fixer.replaceText(node, needsList ? `[${text}]` : text),
        messageId: "order",
        node,
      });
    },
  }),
  meta: {
    docs: { description: "Lists of classes read in the same order." },
    fixable: "code",
    messages: {
      order:
        "Sort these classes, or run `eslint --fix`. Their order is in `AGENTS.md`, below “Writing styles”.",
    },
    schema: [],
    type: "layout",
  },
};

/** Where `tv` takes classes, and not the values that a compound variant is for. */
const CLASSES =
  "CallExpression[callee.name='tv'] Property:not([key.name=/^compound/] Property[key.name!=/^class/]) > .value";

/** @type {(node: TSESTree.Node, sourceCode: Readonly<TSESLint.SourceCode>) => Class[][]} */
function readStrings(node, sourceCode) {
  const nodes =
    node.type === "ArrayExpression"
      ? node.elements.filter((element) => element !== null)
      : [node];
  const order = new Map(tailwind.getClassOrder(nodes.flatMap(readNames)));
  const comments = Map.groupBy(sourceCode.getCommentsInside(node), (comment) =>
    findString(nodes, comment),
  );
  return nodes.map((string, index) => {
    const above = (comments.get(string) ?? []).map((comment) =>
      sourceCode.getText(comment),
    );
    // A string that a lint rule is disabled for stays apart from its group.
    const isAlone = above.some((text) => text.includes("eslint-disable"));
    return readNames(string)
      .map((name, i) => {
        const variants = readVariants(name);
        const section = readSection(name, variants);
        return {
          comments: i === 0 ? above : [],
          group: readGroup(name),
          index,
          name,
          order: Number(order.get(name)),
          path: [`${section}`, ...variants, ...(isAlone ? [`${index}`] : [])],
          section,
        };
      })
      .toSorted((a, b) => a.order - b.order);
  });
}

const COMPONENTS = join(import.meta.dirname, "../../../packages/components");

const tailwind = await __unstable__loadDesignSystem(
  await readFile(join(COMPONENTS, "tailwind.css"), "utf8"),
  { base: COMPONENTS },
);

/**
 * The classes in a string. Anything else gives one that Tailwind doesn't know.
 * @type {(node: TSESTree.Node) => string[]}
 */
const readNames = (node) =>
  node.type === "Literal" ? String(node.value).split(/\s+/) : [""];

/**
 * The string that a comment is about: the one that it follows on a line, or the next.
 * @type {(nodes: TSESTree.Node[], comment: TSESTree.Comment) => TSESTree.Node | undefined}
 */
const findString = (nodes, { loc, range }) =>
  nodes.findLast((node) => node.loc.end.line === loc.start.line) ??
  nodes.find((node) => node.range[0] > range[0]) ??
  nodes.at(-1);

/**
 * A class's variants, without `motion-safe`, so that a transition shares a string
 * with its duration. Those that have a section come first, so that it holds together.
 * @type {(name: string) => string[]}
 */
const readVariants = (name) =>
  (tailwind.parseCandidate(name)[0]?.variants ?? [])
    .map((variant) => tailwind.printVariant(variant))
    .filter((variant) => variant !== "motion-safe")
    .toReversed()
    .toSorted((a, b) => Number(SECTION.test(b)) - Number(SECTION.test(a)));

/** A variant with a section of its own, below the others. */
const SECTION = /^(after|before|forced-colors)$/;

/**
 * The group of a class at rest, or a section below them for one that isn't: its
 * variants, then `before` and `after`, then forced colors.
 * @type {(name: string, variants: string[]) => number}
 */
function readSection(name, variants) {
  if (name.includes("forced-color")) {
    return GROUPS.length + 2;
  }
  if (variants.some((variant) => SECTION.test(variant))) {
    return GROUPS.length + 1;
  }
  const isAtRest = variants.every((variant) => WIDTH.test(variant));
  return isAtRest ? readGroup(name) : GROUPS.length;
}

/**
 * How a line of CSS starts in each group of classes at rest, in order. A class that
 * sets the CSS of several groups can be in one by its name, such as `truncate`.
 */
const GROUPS = [
  // name, such as `group/row`, which sets no CSS, or `@container/main`
  /^($|container-type)/,
  // icons
  /svg-lh/,
  // variables
  /^--/,
  // position
  /^(backface|bottom|inset|isolation|left|perspective|position|right|rotate|scale|skew|top|transform-|translate|z-index)/,
  // layout
  /^(align|border-(collapse|spacing)|break|caption|clear|column|display|flex|float|gap|grid|justify|object|order|place|row-gap|table|vertical|visibility)/,
  // spacing
  /^(margin|padding|space)/,
  // size
  /sr-only|^(aspect|block-size|box-sizing|contain|field|height|inline-size|max-|min-|width|zoom)/,
  // text
  /line-clamp|truncate|^(color:|content(?!: var\(--tw)|font|hyphens|letter|line-height|list|overflow-wrap|tab-size|text|white-space|word)/,
  // background
  /^(accent|background|color-scheme|fill|forced|gradient|stroke)/,
  // edges
  /^(border|box-decoration|divide)/,
  // overflow
  /^(overflow|overscroll|scroll)/,
  // shadow
  /^(box-shadow|drop-shadow|ring|shadow)/,
  // effects
  /^(backdrop|filter|mask|mix|opacity)/,
  // interaction
  /^(appearance|caret|cursor|outline|pan|pinch|pointer|resize|touch|user-select)/,
  // motion
  /^(animation|duration|ease|transform:|transition|will-change)/,
];

/** A variant for a width of the screen or a container, such as `md` or `@max-lg`. */
const WIDTH = /^@?((max|min)-.+|\d?xl|lg|md|sm)$/;

/**
 * Whether Tailwind knows a class, or it's a name for others to refer to, such as `group/row`.
 * @type {(item: Class) => boolean}
 */
const isKnown = ({ name }) =>
  /^(group|peer)(\/|$)/.test(name) || readCss(name) !== "";

/** @type {(name: string) => string} */
const readCss = (name) => tailwind.candidatesToCss([name])[0]?.trim() ?? "";

/**
 * Gives the classes of each string, in order.
 * @type {(classes: Class[]) => Class[][]}
 */
const sortClasses = (classes) =>
  groupByPath(
    classes.toSorted((a, b) => a.section - b.section || a.order - b.order),
  ).flatMap(splitString);

/**
 * Brings classes with the same first step in their path together, where the first of
 * them is, then those with the same second step, and so on.
 * @type {(classes: Class[], depth?: number) => Class[][]}
 */
function groupByPath(classes, depth = 0) {
  const groups = Map.groupBy(classes, ({ path }) => path[depth] ?? "");
  const steps = [...groups.keys()];
  return [...groups]
    .toSorted(([a], [b]) => findPlace(steps, a) - findPlace(steps, b))
    .flatMap(([step, group]) =>
      step === "" ? [group] : groupByPath(group, depth + 1),
    );
}

/**
 * Puts the states in `STATES` first, then the rest in Tailwind's order. A variant such
 * as `not-first` goes right below its opposite, if that's there.
 * @type {(steps: string[], step: string) => number}
 */
function findPlace(steps, step) {
  const opposite = step.replace(/^(group-|peer-)?not-/, "$1");
  const variant = steps.includes(opposite) ? opposite : step;
  const state = STATES.findIndex((pattern) => pattern.test(variant));
  return (
    (state === -1 ? STATES.length : state) * steps.length +
    steps.indexOf(variant) +
    (variant === step ? 0 : 0.5)
  );
}

/** The states that most controls have, in the order that people reach them. */
const STATES = [
  // the classes without another variant
  /^$/,
  /^(group-|peer-)?hover\b/,
  /^(group-|peer-)?pressed\b/,
  /^(group-|peer-)?focus\b/,
  /^(group-|peer-)?disabled\b/,
];

/**
 * Splits a string that's too long into its groups, and then fills each string.
 * @type {(classes: Class[]) => Class[][]}
 */
function splitString(classes) {
  if (isShort(classes)) {
    return [classes];
  }
  /** @type {Class[][]} */
  const strings = [];
  for (const item of classes.toSorted((a, b) => a.group - b.group)) {
    const last = strings.at(-1);
    if (last?.[0]?.group === item.group && isShort([...last, item])) {
      last.push(item);
    } else {
      strings.push([item]);
    }
  }
  return strings;
}

/**
 * Short enough to read at a glance, and to fit Prettier's 80 when indented.
 * @type {(classes: Class[]) => boolean}
 */
const isShort = (classes) => joinNames(classes).length <= 60;

/** @type {(classes: Class[]) => string} */
const joinNames = (classes) => classes.map(({ name }) => name).join(" ");

/** @type {(strings: Class[][]) => string} */
const print = (strings) =>
  strings
    .map((classes) => {
      const comments = classes
        .toSorted((a, b) => a.index - b.index)
        .flatMap((item) => item.comments.map((text) => `${text}\n`));
      return `${comments.join("")}${JSON.stringify(joinNames(classes))}`;
    })
    .join(",\n");

/** Every class that Tailwind lists, for a test that each has a group. */
export const readAllNames = () => tailwind.getClassList().map(([name]) => name);

/**
 * The group of the first line of its CSS that's in one. If none is, it comes first.
 * Tailwind's own variables are named like the CSS that they're for.
 * @type {(name: string) => number}
 */
export const readGroup = (name) =>
  readCss(name)
    .split("\n")
    .map((line) => line.trim().replace(/^-(-tw(-inset)?|moz-osx|webkit)-/, ""))
    .map((line) => GROUPS.findIndex((group) => group.test(line)))
    .find((group) => group !== -1) ?? -1;
