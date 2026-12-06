'use client'

import { AnimatedText, Button } from '@ui-kit.ai/components'
import { useState } from 'react'

const FORECAST = ['Saturday: sunny, 21°', 'Sunday: showers, 16°', 'Monday: overcast, 18°']

export default function AnimatedTextReplace() {
  const [day, setDay] = useState(0)

  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Button
        onPress={() => {
          setDay((day + 1) % FORECAST.length)
        }}
        variant='secondary'
      >
        Next day
      </Button>
      <p className='text-hi-contrast text-sm'>
        <AnimatedText>{FORECAST[day] ?? ''}</AnimatedText>
      </p>
    </div>
  )
}
