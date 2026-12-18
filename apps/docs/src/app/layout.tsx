import type { Metadata, Viewport } from 'next'

import '../index.css'

import { Inter, JetBrains_Mono } from 'next/font/google'

import { PagesProvider } from '../components/providers/pages-provider'
import { RouterProvider } from '../components/providers/router-provider'
import { ThemeProvider } from '../components/providers/theme-provider'
import { TopNav } from '../components/top-nav'
import { getComponentPages } from '../lib/pages'

const inter = Inter({
    preload: true,
    subsets: ['latin', 'latin-ext'],
})

// Code looks, and measures, the same on every system.
const jetBrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
    description: 'A component library for the AI age.',
    icons: [
        {
            media: '(prefers-color-scheme: light)',
            rel: 'icon',
            type: 'image/x-icon',
            url: '/favicon-light.ico',
        },
        {
            media: '(prefers-color-scheme: dark)',
            rel: 'icon',
            type: 'image/x-icon',
            url: '/favicon-dark.ico',
        },
    ],
    title: { default: 'ui-kit.ai', template: '%s | ui-kit.ai' },
}

export const viewport: Viewport = {
    initialScale: 1.0,
    maximumScale: 1.0,
    userScalable: false,
    width: 'device-width',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html
            className={`${jetBrainsMono.variable} scroll-pt-14 scroll-smooth`}
            data-scroll-behavior='smooth'
            lang='en'
        >
            <body className={`${inter.className} antialiased relative overscroll-none`}>
                <ThemeProvider>
                    <RouterProvider>
                        <PagesProvider
                            pages={getComponentPages().map(
                                ({ descriptionText, href, slug, title }) => ({
                                    descriptionText,
                                    href,
                                    slug,
                                    title,
                                })
                            )}
                        >
                            <TopNav />
                            {children}
                        </PagesProvider>
                    </RouterProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
