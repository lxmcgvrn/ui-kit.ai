'use client'

import { Card, CardBody, CardHeader, CardTitle, ScrollArea } from '@ui-kit.ai/components'

const lines = Array.from({ length: 14 }, (_, index) => `Line ${String(index + 1)}: the fade shows while there is more to scroll to.`)

export default function ScrollAreaShims() {
  return (
    <div className='flex w-full flex-wrap gap-4'>
      <ScrollArea
        aria-label='On the page'
        className='border-default h-48 min-w-64 flex-1 rounded-lg border'
        showShims
      >
        <div className='space-y-2 p-4 text-base'>
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </ScrollArea>
      <Card className='min-w-64 flex-1'>
        <CardHeader>
          <CardTitle>On a card</CardTitle>
        </CardHeader>
        <CardBody>
          <ScrollArea
            aria-label='On a card'
            className='h-32 [--scroll-area-shim-color:var(--theme-default-bg-base-raised)]'
            showShims
          >
            <div className='space-y-2 text-base'>
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </ScrollArea>
        </CardBody>
      </Card>
    </div>
  )
}
