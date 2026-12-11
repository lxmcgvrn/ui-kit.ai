'use client'

import { AnimatedText, Button } from '@ui-kit.ai/components'
import { useState } from 'react'

const GEAR = ['Tent', 'Stove', 'Lantern', 'Water filter', 'First aid kit']

export default function AnimatedTextDefault() {
  const [packed, setPacked] = useState(1)
  const isDone = packed === GEAR.length

  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Button
        onPress={() => {
          setPacked(isDone ? 1 : packed + 1)
        }}
        variant='secondary'
      >
        {isDone ? 'Unpack' : 'Pack next'}
      </Button>
      <p className='text-hi-contrast text-sm'>
        <AnimatedText>{`Packed: ${GEAR.slice(0, packed).join(', ')}`}</AnimatedText>
      </p>
    </div>
  )
}
