import packageJson from '@ui-kit.ai/components/package.json'

// npm checks this address against the repo on every release.
const githubUrl = packageJson.repository.url

export const hrefs = {
    component: (slug: string) => `/docs/components/${slug}`,
    docs: {
        components: `/docs/components/alert`,
        getting_started: {
            installation: `/docs/getting-started/installation`,
            introduction: `/docs/getting-started/introduction`,
            theme: `/docs/getting-started/theme`,
        },
    },
    githubComponentUrl: (file: string) =>
        `${githubUrl}/blob/main/packages/components/src/components/${file}`,
    githubUrl,
    theme: '/theme',
}
