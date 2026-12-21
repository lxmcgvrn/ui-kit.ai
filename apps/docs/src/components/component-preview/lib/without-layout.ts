import ts from 'typescript'

/** Marks the element an example lays itself out with, which the code people read leaves out. */
const LAYOUT = 'data-example-layout'

/**
 * Leaves out the element an example lays itself out with, so that its code shows only how the component is used.
 * Its children take its place: one child on its own, or several in a fragment. Throws unless such an element is the
 * only one, the one the example returns, and has no props but a `className`.
 */
export function withoutLayout(source: string) {
    const file = ts.createSourceFile(
        'example.tsx',
        source,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX
    )
    const [layout, ...others] = findLayouts(file)

    if (layout === undefined) {
        return source
    }
    if (others.length > 0 || !isReturned(layout)) {
        throw new Error(`Only the element an example returns can have \`${LAYOUT}\`.`)
    }
    if (layout.openingElement.attributes.properties.some((prop) => !isAllowed(prop))) {
        throw new Error(`An element with \`${LAYOUT}\` can have no props but a \`className\`.`)
    }

    const children = layout.children.filter(
        (child) => !(ts.isJsxText(child) && child.containsOnlyTriviaWhiteSpaces)
    )
    const [only] = children
    const inner =
        children.length === 1 && only !== undefined && isElement(only)
            ? only.getText()
            : `<>${source.slice(layout.openingElement.end, layout.closingElement.getStart())}</>`

    return source.slice(0, layout.getStart()) + inner + source.slice(layout.end)
}

function findLayouts(node: ts.Node): ts.JsxElement[] {
    const inner: ts.JsxElement[] = []
    ts.forEachChild(node, (child) => {
        inner.push(...findLayouts(child))
    })
    if (ts.isJsxElement(node) && node.openingElement.attributes.properties.some(isLayout)) {
        return [node, ...inner]
    }
    return inner
}

function isAllowed(prop: ts.JsxAttributeLike) {
    return isLayout(prop) || (ts.isJsxAttribute(prop) && prop.name.getText() === 'className')
}

function isElement(node: ts.JsxChild) {
    return ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)
}

function isLayout(prop: ts.JsxAttributeLike) {
    return ts.isJsxAttribute(prop) && prop.name.getText() === LAYOUT
}

function isReturned(node: ts.Node): boolean {
    return ts.isParenthesizedExpression(node.parent)
        ? isReturned(node.parent)
        : ts.isReturnStatement(node.parent)
}
