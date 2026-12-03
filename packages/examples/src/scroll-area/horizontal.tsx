'use client'

import { Card, CardBody, CardTitle, ScrollArea } from '@ui-kit.ai/components'

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea
      aria-label='Projects'
      className='w-full max-w-md'
      orientation='horizontal'
    >
      <div className='flex gap-3 p-1'>
        {Array.from({ length: 8 }, (_, index) => (
          <Card
            className='w-40 shrink-0'
            key={index}
          >
            <CardBody>
              <CardTitle>Project {index + 1}</CardTitle>
            </CardBody>
          </Card>
        ))}
      </div>
    </ScrollArea>
  )
}
