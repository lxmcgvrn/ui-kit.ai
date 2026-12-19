import type { MetadataRoute } from 'next'

import packageJson from '@ui-kit.ai/components/package.json'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: { allow: '/', userAgent: '*' },
        sitemap: `${packageJson.homepage}/sitemap.xml`,
    }
}
