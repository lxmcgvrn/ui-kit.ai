import path from 'node:path'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * A top-level declaration, with its comments and the statements below it that
 * declare nothing else, such as its `displayName`. If it opens a section, its
 * title is that of the divider above it.
 * @typedef {object} Block
 * @property {TSESTree.Identifier} id
 * @property {boolean} isExported
 * @property {boolean} isType
 * @property {TSESTree.Range} range From its divider, if it has one.
 * @property {TSESLint.Scope.Reference[]} references Where it's used.
 * @property {number} start Where it starts below its divider.
 * @property {string} [title]
 * @property {Use[]} uses What it uses, in order.
 */

/**
 * A block that another one uses.
 * @typedef {object} Use
 * @property {Block} block
 * @property {boolean} isAbove Whether it has to be above the one that uses it.
 */

/**
 * Lays a module out so that it reads from its root down. The export named like
 * the file comes first, and the other exports keep their order. Around each
 * export goes the code that it's the first to use: above it, what it needs to
 * be declared, such as its props, and below it, the rest. If it exports several
 * components, a divider opens the section of each export, and the code that they
 * share goes in a section at the end.
 * @type {TSESLint.RuleModule<'divider' | 'leftover' | 'noDivider' | 'order'>}
 */
export const moduleOrder = {
    create: ({ filename, report, sourceCode }) => ({
        Program() {
            const blocks = readBlocks(sourceCode)
            for (const comment of sourceCode.getAllComments().filter(isDivider)) {
                if (blocks.some(({ range }) => contains(range, comment))) {
                    continue
                }
                report({
                    fix: (fixer) => fixer.remove(comment),
                    loc: comment.loc,
                    messageId: 'leftover',
                })
            }

            const sorted = sortBlocks(blocks, path.parse(filename).name)
            const written = sorted.map(({ range, start, title }) => {
                const text = sourceCode.text.slice(start, range[1])
                return title === undefined ? text : `${formatDivider(title)}\n\n${text}`
            })
            const index = blocks.findIndex(
                ({ range }, i) => sourceCode.text.slice(...range) !== written[i]
            )
            const misplaced = sorted[index]
            if (!misplaced) {
                return
            }

            const { id, title } = misplaced
            const previous = sorted[index - 1]
            const dividerMessage = title === undefined ? 'noDivider' : 'divider'
            report({
                data: {
                    name: id.name,
                    place: previous ? `below \`${previous.id.name}\`` : 'to the top',
                    title,
                },
                fix: (fixer) =>
                    blocks.map(({ range }, i) => fixer.replaceTextRange(range, written[i] ?? '')),
                loc: id.loc,
                messageId: misplaced === blocks[index] ? dividerMessage : 'order',
            })
        },
    }),
    meta: {
        docs: { description: 'Modules read from their root down.' },
        fixable: 'code',
        messages: {
            divider:
                'Put a `{{title}}` divider above `{{name}}`, or run `eslint --fix`. A module that exports several components has one above each export, and a `Shared` one above the code they share.',
            leftover: 'Remove this divider, or run `eslint --fix`. Its section has no code.',
            noDivider:
                'Remove the divider above `{{name}}`, or run `eslint --fix`. Only a module that exports several components has dividers: one above each export, and one above the code they share.',
            order: 'Move `{{name}}` {{place}}, or run `eslint --fix`. The export named like the file comes first, and each export goes below its props and above the code it uses.',
        },
        schema: [],
        type: 'layout',
    },
}

/** @type {(sourceCode: TSESLint.SourceCode) => Block[]} */
function readBlocks(sourceCode) {
    /** @type {Block[]} */
    const blocks = []
    let end = 0

    for (const statement of sourceCode.ast.body) {
        const comments = sourceCode
            .getCommentsBefore(statement)
            .filter(({ range }) => range[0] >= end)
        end = findEnd(statement, sourceCode)
        if (statement.type === 'ImportDeclaration') {
            continue
        }

        const isExported = 'declaration' in statement
        const node = (isExported ? statement.declaration : null) ?? statement
        const variables = sourceCode.getDeclaredVariables(node)
        const id = variables[0]?.identifiers[0]
        const previous = blocks.at(-1)
        if (id && id !== previous?.id) {
            const dividerIndex = comments.findLastIndex(isDivider)
            const start = (comments[dividerIndex + 1] ?? statement).range[0]
            blocks.push({
                id,
                isExported,
                isType: variables.every(
                    ({ defs }) => !defs.some((def) => def.isVariableDefinition)
                ),
                range: [comments[dividerIndex]?.range[0] ?? start, end],
                references: variables.flatMap(({ references }) => references),
                start,
                uses: [],
            })
        } else if (previous) {
            previous.range[1] = end
        }
    }

    for (const block of blocks) {
        block.uses = readUses(block, blocks)
    }
    return blocks
}

/**
 * Where a statement ends, with the comments on its last line.
 * @type {(statement: TSESTree.Node, sourceCode: TSESLint.SourceCode) => number}
 */
function findEnd(statement, sourceCode) {
    const comment = sourceCode
        .getCommentsAfter(statement)
        .findLast(({ loc }) => loc.start.line === statement.loc.end.line)
    return (comment ?? statement).range[1]
}

/** @type {(comment: TSESTree.Comment) => boolean} */
const isDivider = ({ type, value }) => type === 'Block' && /^ ?-{3,} *(\n|$)/.test(value)

/** @type {(user: Block, blocks: Block[]) => Use[]} */
const readUses = (user, blocks) =>
    blocks
        .filter((block) => block !== user)
        .flatMap((block) => block.references.map((reference) => ({ block, reference })))
        .filter(({ reference }) => contains(user.range, reference.identifier))
        .sort((a, b) => a.reference.identifier.range[0] - b.reference.identifier.range[0])
        .map(({ block, reference }) => ({
            block,
            isAbove: !user.isType && isNeededToDeclare(reference),
        }))

/** @type {(range: TSESTree.Range, node: TSESTree.Node | TSESTree.Comment) => boolean} */
const contains = ([start, end], { range }) => start <= range[0] && range[1] <= end

/**
 * Whether a reference is a type in a signature, or runs as the module loads. A
 * function that's part of a call, such as a callback, may run then too.
 * @type {(reference: TSESLint.Scope.Reference) => boolean}
 */
function isNeededToDeclare({ identifier, isTypeReference }) {
    for (let node = identifier.parent; node.parent; node = node.parent) {
        if (!('params' in node && 'body' in node && node.body)) {
            continue
        }
        const isNeeded = isTypeReference ? !contains(node.body.range, identifier) : isInCall(node)
        if (!isNeeded) {
            return false
        }
    }
    return true
}

/**
 * Whether a node is what a call calls, or one of its arguments.
 * @type {(node: TSESTree.Node) => boolean}
 */
const isInCall = ({ parent }) => parent != null && 'callee' in parent

/** @type {(blocks: Block[], fileName: string) => Block[]} */
function sortBlocks(blocks, fileName) {
    const values = blocks.filter(({ isExported, isType }) => isExported && !isType)
    const root = values.filter(({ id }) => id.name.toLowerCase() === fileName.replaceAll('-', ''))
    // An export goes below the others that it needs as the module loads.
    const needed = [...root, ...values].flatMap((value) => [
        ...values.filter((other) => needs(value, other)),
        value,
    ])
    const exports = [...new Set(needed)]
    const hasSections = values.filter(({ id }) => /^[A-Z]/.test(id.name)).length > 1
    const users = readUsers(exports)
    /** @type {Set<Block>} */
    const seen = new Set()
    /** @type {Block[]} */
    const sorted = []

    for (const value of exports) {
        addSection(value.id.name, [value], value)
    }
    addSection('Shared', [...users.keys(), ...blocks])

    return sorted

    /** @type {(title: string, roots: Block[], owner?: Block) => void} */
    function addSection(title, roots, owner) {
        const { length } = sorted
        roots.forEach(addWithRest)
        const opener = sorted[length]
        if (opener && hasSections) {
            opener.title = title
        }

        /** @type {(block: Block) => void} */
        function addWithRest(block) {
            add(block).forEach(addWithRest)
        }

        /**
         * Adds a block below what it needs, and returns the rest of what they use.
         * @type {(block: Block) => Block[]}
         */
        function add(block) {
            if (seen.has(block)) {
                return []
            }
            seen.add(block)
            const above = block.uses.filter(({ isAbove }) => isAbove).map((use) => use.block)
            const below = block.uses.filter(({ isAbove }) => !isAbove).map((use) => use.block)
            // Code that runs as the module loads can't wait for its own section.
            const rest = above.filter((used) => !used.isType || belongs(used)).flatMap(add)
            sorted.push(block)
            return [...rest, ...below.filter(belongs)]
        }

        /** @type {(block: Block) => boolean} */
        function belongs(block) {
            const [user, anotherUser] = users.get(block) ?? []
            return owner === (hasSections && anotherUser ? undefined : user)
        }
    }
}

/** @type {(user: Block, used: Block) => boolean} */
const needs = ({ uses }, used) => uses.some(({ block, isAbove }) => isAbove && block === used)

/**
 * The exports that use each block, directly or through other code. What only one
 * export needs to be declared, such as its props, is only that export's.
 * @type {(exports: Block[]) => Map<Block, Set<Block>>}
 */
function readUsers(exports) {
    /** @type {Map<Block, Set<Block>>} */
    const users = new Map()
    for (const value of exports) {
        follow(value, value)
    }
    return users

    /** @type {(user: Block, value: Block) => void} */
    function follow({ uses }, value) {
        for (const { block } of uses) {
            const owners = exports.filter((owner) => needs(owner, block))
            const isElsewhere = owners.length === 1 && owners[0] !== value
            const usedBy = users.get(block) ?? new Set()
            if (exports.includes(block) || isElsewhere || usedBy.has(value)) {
                continue
            }
            users.set(block, usedBy.add(value))
            follow(block, value)
        }
    }
}

/** @type {(title: string) => string} */
const formatDivider = (title) => `/* ${'-'.repeat(77)}\n * ${title}\n * ${'-'.repeat(75)}*/`
