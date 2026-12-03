import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import '@fontsource-variable/inter'

import './global.css'

import { UIKitRouterProvider } from '#components/providers/router-provider'
import { SearchDialog } from '#components/search'
import { DrawerThemeEditor } from '#components/theme-editor'
import { ExamplesProviders } from '@ui-kit.ai/examples/providers'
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
            <ExamplesProviders>
              {children}
              {/* Mounted once, site-wide: they restore saved state and answer ⌘K. */}
              <DrawerThemeEditor />
              <SearchDialog />
            </ExamplesProviders>
          </UIKitRouterProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
