/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: true,
    },
    // Static HTML export
    output: 'export',
    turbopack: {
        rules: {
            '*.md': {
                type: 'raw',
            },
        },
    },
}

export default nextConfig
