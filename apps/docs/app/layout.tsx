import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import '@fontsource-variable/inter'

import './global.css'

import { QueryProvider } from '#components/providers/query-provider'
import { UIKitRouterProvider } from '#components/providers/router-provider'
import { SearchDialog } from '#components/search'
import { DrawerThemeEditor } from '#components/theme-editor'
import { ShikiProvider } from '@ui-kit.ai/components/shiki'
import { ThemeProvider } from 'next-themes'

export const metadata: Metadata = {
  description: 'A component library for the AI age.',
  title: {
    default: 'ui-kit.ai',
    template: '%s | ui-kit.ai',
  },
}

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang='en'
      // next-themes sets the theme class before React hydrates.
      suppressHydrationWarning
    >
      <body className='flex min-h-screen flex-col antialiased'>
        <ThemeProvider
          attribute='class'
          disableTransitionOnChange
        >
          <UIKitRouterProvider>
            <QueryProvider>
              <ShikiProvider>
                {children}
                {/* Mounted once, site-wide: they restore saved state and answer ⌘K. */}
                <DrawerThemeEditor />
                <SearchDialog />
              </ShikiProvider>
            </QueryProvider>
          </UIKitRouterProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
