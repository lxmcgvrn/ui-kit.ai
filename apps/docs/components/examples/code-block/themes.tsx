'use client'

import type { ShikiThemes } from '@ui-kit.ai/components/shiki'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@ui-kit.ai/components'
import { ShikiProvider } from '@ui-kit.ai/components/shiki'

const SOURCE = `export function fibonacci(n: number): number {
  if (n < 2) return n

  return fibonacci(n - 1) + fibonacci(n - 2)
}`

const THEMES: { name: string; themes: ShikiThemes }[] = [
  { name: 'Catppuccin', themes: { dark: 'catppuccin-mocha', light: 'catppuccin-latte' } },
  { name: 'One', themes: { dark: 'one-dark-pro', light: 'one-light' } },
  { name: 'Rosé Pine', themes: { dark: 'rose-pine', light: 'rose-pine-dawn' } },
]

export default function CodeBlockThemes() {
  return (
    <div className='flex w-full flex-col gap-4'>
      {THEMES.map(({ name, themes }) => (
        <ShikiProvider
          key={name}
          themes={themes}
        >
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>{name}</CodeBlockTitle>
              <CodeBlockCopyButton />
            </CodeBlockHeader>
            <CodeBlockBody language='ts'>{SOURCE}</CodeBlockBody>
          </CodeBlock>
        </ShikiProvider>
      ))}
    </div>
  )
}
