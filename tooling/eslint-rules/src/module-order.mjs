import path from 'node:path'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * A top-level declaration, with its comments and its `displayName`.
 * @typedef {object} Block
 * @property {boolean} isExported
 * @property {boolean} isType
 * @property {string} name
 * @property {TSESTree.Node} node
 * @property {TSESTree.Range} range
 */

/**
 * Lays a module out so that it reads from its root down. The export named like
 * the file comes first, and the other exports keep their order. Around each
 * export goes the code that it's the first to use: above it, what it needs to
 * be declared, such as its props, and below it, the rest.
 * @type {TSESLint.RuleModule<'order'>}
 */
export const moduleOrder = {
    create: ({ filename, report, sourceCode }) => ({
        Program() {
            const blocks = readBlocks(sourceCode)
            const sorted = sortBlocks(blocks, sourceCode, path.parse(filename).name)
            const index = blocks.findIndex((block, i) => block !== sorted[i])
            const misplaced = sorted[index]
            if (!misplaced) return

            report({
                data: {
                    name: misplaced.name,
                    place: index === 0 ? 'to the top' : `below \`${sorted[index - 1]?.name}\``,
                },
                fix: (fixer) =>
                    blocks.map(({ range }, i) =>
                        fixer.replaceTextRange(
                            range,
                            sourceCode.text.slice(...(sorted[i] ?? misplaced).range)
                        )
                    ),
                messageId: 'order',
                node: misplaced.node,
            })
        },
    }),
    meta: {
        docs: { description: 'Modules read from their root down.' },
        fixable: 'code',
        messages: {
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
        const [first = statement] = sourceCode.getCommentsBefore(statement)
        blocks.push({
            isExported,
            isType:
                node.type === 'TSInterfaceDeclaration' || node.type === 'TSTypeAliasDeclaration',
            name: sourceCode.getDeclaredVariables(node)[0]?.name ?? text,
            node,
            range: [first.range[0], statement.range[1]],
        })
    }

    return blocks
}

/** @type {(statement: TSESTree.ProgramStatement) => boolean} */
const isImportOrDirective = (statement) =>
    statement.type === 'ImportDeclaration' ||
    (statement.type === 'ExpressionStatement' && statement.directive != null)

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
    // Last, types that nothing here uses.
    for (const block of root ? [root, ...values, ...blocks] : [...values, ...blocks]) {
        addWithRest(block)
    }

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
