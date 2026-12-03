import createMDX from '@next/mdx'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '../..')

/* Plugins go by name: Turbopack passes loader options as JSON. */
const withMDX = createMDX({
  options: {
    rehypePlugins: ['rehype-slug', path.resolve(import.meta.dirname, 'lib/rehype-code-title.mjs')],
    remarkPlugins: ['remark-gfm', 'remark-frontmatter', ['remark-mdx-frontmatter', { name: 'metadata' }]],
  },
})

/** @type {import('next').NextConfig} */
const config = {
  // AGENTS.md is ours; Next must not write its own blocks into it.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    // Next's image optimizer is unavailable in a static export.
    unoptimized: true,
  },
  // Fully static site — the build output in `out/` is what gets deployed.
  output: 'export',
  // Next otherwise guesses the tracing root, and warns about it.
  outputFileTracingRoot: repoRoot,
  // Every docs page is an `app/**/page.mdx` route.
  pageExtensions: ['mdx', 'ts', 'tsx'],
  turbopack: {
    // Otherwise inferred from the lockfile dir, breaking `app/` lookup.
    root: repoRoot,
  },
}

export default withMDX(config)
