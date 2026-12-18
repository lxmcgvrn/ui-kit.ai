import createMDX from '@next/mdx'
import packageJson from '@ui-kit.ai/components/package.json' with { type: 'json' }

const withMDX = createMDX({
    options: {
        rehypePlugins: ['rehype-slug', `${import.meta.dirname}/rehype-article.mjs`],
        remarkPlugins: [
            'remark-frontmatter',
            ['remark-mdx-frontmatter', { name: 'metadata' }],
            `${import.meta.dirname}/remark-component-description.mjs`,
        ],
    },
})

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Inlined as a string, so pages don't send the whole manifest to the browser.
    env: { REPOSITORY_URL: packageJson.repository.url },
    images: { unoptimized: true },
    output: 'export',
    pageExtensions: ['mdx', 'ts', 'tsx'],
}

export default withMDX(nextConfig)
