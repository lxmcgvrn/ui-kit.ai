import type { MetadataRoute } from 'next'

import packageJson from '@ui-kit.ai/components/package.json'

import { hrefs } from '../lib/hrefs'
import { getComponentPages } from '../lib/pages'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    const guides = Object.values(hrefs.docs.getting_started)
    const components = getComponentPages().map(({ href }) => href)

    return ['', hrefs.theme, ...guides, ...components].map((href) => ({
        url: `${packageJson.homepage}${href}`,
    }))
}
