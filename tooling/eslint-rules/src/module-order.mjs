import path from 'node:path'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * A top-level declaration, with its comments and its `displayName`. If it opens
 * a section, its title is that of the divider above it.
 * @typedef {object} Block
 * @property {boolean} isExported
 * @property {boolean} isType
 * @property {string} name
 * @property {TSESTree.Node} node
 * @property {TSESTree.Range} range From its divider, if it has one.
 * @property {number} start Where it starts below its divider.
 * @property {string} [title]
 */

/**
 * Lays a module out so that it reads from its root down. The export named like
 * the file comes first, and the other exports keep their order. Around each
 * export goes the code that it's the first to use: above it, what it needs to
 * be declared, such as its props, and below it, the rest. If it exports several
 * components, a divider opens the section of each export.
 * @type {TSESLint.RuleModule<'divider' | 'order'>}
 */
export const moduleOrder = {
    create: ({ filename, report, sourceCode }) => ({
        Program() {
            const blocks = readBlocks(sourceCode)
            const sorted = sortBlocks(blocks, sourceCode, path.parse(filename).name)
            const written = sorted.map(({ range, start, title }) => {
                const text = sourceCode.text.slice(start, range[1])
                return title == null ? text : `${formatDivider(title)}\n\n${text}`
            })
            const index = blocks.findIndex(
                ({ range }, i) => sourceCode.text.slice(...range) !== written[i]
            )
            const misplaced = sorted[index]
            if (!misplaced) return

            report({
                data: {
                    name: misplaced.name,
                    place: index === 0 ? 'to the top' : `below \`${sorted[index - 1]?.name}\``,
                },
                fix: (fixer) =>
                    blocks.map(({ range }, i) => fixer.replaceTextRange(range, written[i] ?? '')),
                messageId: misplaced === blocks[index] ? 'divider' : 'order',
                node: misplaced.node,
            })
        },
    }),
    meta: {
        docs: { description: 'Modules read from their root down.' },
        fixable: 'code',
        messages: {
            divider:
                'Fix the divider above `{{name}}` with `--fix`. In a module that exports several components, one opens the section of each export, and names it.',
            order: 'Move `{{name}}` {{place}}, so that the module reads from its root down.',
        },
        schema: [],
        type: 'layout',
    },
}

/** @type {(sourceCode: TSESLint.SourceCode) => Block[]} */
function readBlocks(sourceCode) {
    /** @type {Block[]} */
    const blocks = []

    for (const statement of sourceCode.ast.body) {
        if (isImportOrDirective(statement)) continue

        const previous = blocks.at(-1)
        const text = sourceCode.getText(statement)
        if (previous && text.startsWith(`${previous.name}.displayName =`)) {
            previous.range = [previous.range[0], statement.range[1]]
            continue
        }

        const isExported = statement.type === 'ExportNamedDeclaration'
        const node = isExported ? (statement.declaration ?? statement) : statement
        const comments = sourceCode.getCommentsBefore(statement)
        const dividerIndex = comments.findLastIndex(isDivider)
        const first = comments[dividerIndex + 1] ?? statement
        blocks.push({
            isExported,
            isType:
                node.type === 'TSInterfaceDeclaration' || node.type === 'TSTypeAliasDeclaration',
            name: sourceCode.getDeclaredVariables(node)[0]?.name ?? text,
            node,
            range: [(comments[dividerIndex] ?? first).range[0], statement.range[1]],
            start: first.range[0],
        })
    }

    return blocks
}

/** @type {(statement: TSESTree.ProgramStatement) => boolean} */
const isImportOrDirective = (statement) =>
    statement.type === 'ImportDeclaration' ||
    (statement.type === 'ExpressionStatement' && statement.directive != null)

/** @type {(comment: TSESTree.Comment) => boolean} */
const isDivider = ({ type, value }) => type === 'Block' && /^ ?-{3}/.test(value)

/** @type {(blocks: Block[], sourceCode: TSESLint.SourceCode, fileName: string) => Block[]} */
function sortBlocks(blocks, sourceCode, fileName) {
    /** @type {Set<Block>} */
    const sorted = new Set()
    const uses = new Map(blocks.map((block) => [block, readUses(block, blocks, sourceCode)]))

    /**
     * Adds a block below what it needs, and returns the rest of what they use.
     * @type {(block: Block) => Block[]}
     */
    function add(block) {
        if (sorted.has(block)) return []
        const { above = [], below = [] } = uses.get(block) ?? {}
        const rest = above.flatMap(add)
        sorted.add(block)
        return [...rest, ...below]
    }

    /** @type {(block: Block) => void} */
    const addWithRest = (block) => add(block).forEach(addWithRest)

    const values = blocks.filter(({ isExported, isType }) => isExported && !isType)
    const root = values.find(({ name }) => name.toLowerCase() === fileName.replaceAll('-', ''))
    const hasSections = values.filter(({ name }) => /^[A-Z]/.test(name)).length > 1
    for (const value of root ? [root, ...values] : values) {
        const { size } = sorted
        addWithRest(value)
        const opener = [...sorted][size]
        if (opener && hasSections) opener.title = value.name
    }
    // Last, types that nothing here uses.
    for (const block of blocks) addWithRest(block)

    return [...sorted]
}

/**
 * The blocks that a block uses, in the order it names them.
 * @type {(user: Block, blocks: Block[], sourceCode: TSESLint.SourceCode) => { above: Block[], below: Block[] }}
 */
function readUses(user, blocks, sourceCode) {
    const uses = blocks
        .filter((block) => block !== user)
        .flatMap((block) =>
            sourceCode
                .getDeclaredVariables(block.node)
                .flatMap(({ references }) => references)
                .filter(({ identifier }) => contains(user.range, identifier))
                .map((reference) => ({
                    block,
                    isAbove: !user.isType && isNeededToDeclare(reference),
                    position: reference.identifier.range[0],
                }))
        )
        .sort((a, b) => a.position - b.position)

    return {
        above: uses.filter(({ isAbove }) => isAbove).map(({ block }) => block),
        // Other exports have a place of their own.
        below: uses
            .filter(({ block, isAbove }) => !isAbove && (block.isType || !block.isExported))
            .map(({ block }) => block),
    }
}

/** @type {(range: TSESTree.Range, node: TSESTree.Node) => boolean} */
const contains = ([start, end], { range }) => start <= range[0] && range[1] <= end

/**
 * Whether a reference is a type in a signature, or runs as the module loads.
 * @type {(reference: TSESLint.Scope.Reference) => boolean}
 */
function isNeededToDeclare({ identifier, isTypeReference }) {
    for (let node = identifier.parent; node.parent; node = node.parent) {
        if (!('params' in node && 'body' in node && node.body)) continue
        if (!isTypeReference || contains(node.body.range, identifier)) return false
    }
    return true
}

/** @type {(title: string) => string} */
const formatDivider = (title) => `/* ${'-'.repeat(77)}\n * ${title}\n * ${'-'.repeat(75)}*/`
