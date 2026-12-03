/** Copies a fence's `title="…"` from its code meta onto its `pre`. */
export default function rehypeCodeTitle() {
  /** @param {import('hast').Root | import('hast').Element} node A node whose descendants get titles. */
  const visit = (node) => {
    for (const child of node.children) {
      if (child.type !== 'element') continue
      const code = child.tagName === 'pre' ? child.children[0] : undefined
      const meta = code?.type === 'element' ? code.data?.meta : undefined
      const title = meta == null ? undefined : /title="([^"]*)"/.exec(meta)?.[1]
      if (title != null) child.properties.title = title
      visit(child)
    }
  }

  return visit
}
