import type { ComponentType, ReactNode } from 'react'

import { Button, Card, Tag, TextField } from '@ui-kit.ai/components'
import { createRoot } from 'react-dom/client'

import './styles.css'

type Scheme = 'dark' | 'light'

function SurfaceStack() {
  return (
    <Card className='flex w-96 flex-col gap-3 p-4'>
      <p className='text-neutral-12 text-sm font-medium'>A card, on the page</p>
      <TextField
        aria-label='Reference'
        defaultValue='INV-2291'
      />
      <div className='flex items-center gap-2'>
        <Button>Send</Button>
        <Button variant='secondary'>Cancel</Button>
        <Tag>Draft</Tag>
      </div>
      <div className='bg-neutral-2 border-neutral-a4 rounded-lg border p-3 text-sm'>A panel, nested in the card</div>
      <div className='bg-neutral-2 border-neutral-a4 rounded-lg border p-3 text-sm shadow-lg'>A popover, in front of them all</div>
    </Card>
  )
}
SurfaceStack.displayName = 'SurfaceStack'

/** Swap in whatever needs eyeballing; this file is the whole harness. */
const DEMOS: [name: string, demo: ComponentType][] = [['surfaces, back to front', SurfaceStack]]

/** `from` and `to` params render a slice, so screenshots never need scrolling. */
const params = new URLSearchParams(window.location.search)
const from = Number(params.get('from') ?? 0)
const to = Number(params.get('to') ?? DEMOS.length)
const shown = DEMOS.slice(from, to)

/** `?scheme=light` drops to one column, for screenshots at full size. */
const only = params.get('scheme')
const schemes = (['light', 'dark'] as const).filter((scheme) => only == null || only === scheme)

function Panel({ children, scheme }: { children: ReactNode; scheme: Scheme }) {
  return (
    <div
      className='bg-neutral-3 dark:bg-neutral-1 text-neutral-11 flex flex-col gap-6 p-6'
      data-scheme={scheme}
      style={{ colorScheme: scheme }}
    >
      {children}
    </div>
  )
}
Panel.displayName = 'Panel'

function Preview() {
  return (
    <div
      className='grid min-h-dvh'
      style={{ gridTemplateColumns: `repeat(${schemes.length.toString()}, minmax(0, 1fr))` }}
    >
      {schemes.map((scheme) => (
        <Panel
          key={scheme}
          scheme={scheme}
        >
          {shown.map(([name, Demo]) => (
            <section key={name}>
              <p className='text-neutral-11 mb-2 text-xs'>{name}</p>
              <Demo />
            </section>
          ))}
        </Panel>
      ))}
    </div>
  )
}
Preview.displayName = 'Preview'

const container = document.getElementById('root')
if (container == null) throw new Error('missing #root')
createRoot(container).render(<Preview />)
