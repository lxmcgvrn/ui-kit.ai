import type { Meta, StoryObj } from '@storybook/react'

import { AnimatedText, Button } from '@ui-kit.ai/components'
import { useState } from 'react'

const FRUIT = ['Apples', 'Bananas', 'Cherries', 'Dates']

function Template() {
    const [count, setCount] = useState(1)

    return (
        <div className='flex items-center gap-4'>
            <Button
                onPress={() => setCount((count) => (count % FRUIT.length) + 1)}
                variant='secondary'
            >
                Add fruit
            </Button>
            <AnimatedText className='text-hi-contrast text-sm'>
                {FRUIT.slice(0, count).join(', ')}
            </AnimatedText>
        </div>
    )
}

const meta = {
    args: {
        children: 'Apples',
    },
    component: AnimatedText,
    render: () => <Template />,
    title: 'AnimatedText',
} satisfies Meta<typeof AnimatedText>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    parameters: {
        displayName: 'Default',
    },
}
