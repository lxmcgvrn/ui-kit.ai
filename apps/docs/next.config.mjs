import createMDX from '@next/mdx'

const withMDX = createMDX({
    options: {
        rehypePlugins: ['rehype-slug', `${import.meta.dirname}/rehype-article.mjs`],
        remarkPlugins: ['remark-frontmatter', ['remark-mdx-frontmatter', { name: 'metadata' }]],
    },
})

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: { unoptimized: true },
    output: 'export',
    pageExtensions: ['mdx', 'ts', 'tsx'],
}

export default withMDX(nextConfig)
