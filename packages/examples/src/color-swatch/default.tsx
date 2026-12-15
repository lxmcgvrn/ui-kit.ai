'use client'

import { ColorSwatch } from '@ui-kit.ai/components'

export default function ColorSwatchDefault() {
    return (
        <div className='flex items-center gap-2'>
            <ColorSwatch color='#3E63DD' />
            <ColorSwatch color='#E54666' />
            <ColorSwatch color='#29A383' />
            <ColorSwatch color='#FFC53D' />
        </div>
    )
}
