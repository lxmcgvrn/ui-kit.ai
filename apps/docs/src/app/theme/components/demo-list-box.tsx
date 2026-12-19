'use client'

import { Card, CardBody, ListBox, type OptionsSchema } from '@ui-kit.ai/components'
import { LucideApple, LucideBanana, LucideCarrot, LucideLeafyGreen } from 'lucide-react'

import { DemoContainer } from './demo-container'

export function DemoListBox() {
    return (
        <DemoContainer className='grid grid-cols-2 gap-4 items-center'>
            <div className='grid grid-cols-2 gap-4'>
                <ListBoxes />
            </div>

            <Card>
                <CardBody className='grid grid-cols-2 gap-4'>
                    <ListBoxes />
                </CardBody>
            </Card>
        </DemoContainer>
    )
}

function ListBoxes() {
    return (
        <>
            <ListBox
                defaultSelectedKeys={['apple']}
                items={[
                    {
                        icon: <LucideApple />,
                        id: 'apple',
                        textValue: 'Apple',
                    },
                    {
                        icon: <LucideBanana />,
                        id: 'banana',
                        textValue: 'Banana',
                    },
                    {
                        icon: <LucideCarrot />,
                        id: 'carrot',
                        textValue: 'Carrot',
                    },
                    {
                        icon: <LucideLeafyGreen />,
                        id: 'spinach',
                        textValue: 'Spinach',
                    },
                ]}
                selectionMode='single'
            />
            <ListBox<OptionsSchema<'listbox'>>
                defaultSelectedKeys={['apple']}
                items={
                    [
                        {
                            icon: <LucideApple />,
                            id: 'apple',
                            intent: 'error',
                            textValue: 'Apple',
                        },
                        {
                            icon: <LucideBanana />,
                            id: 'banana',
                            intent: 'error',
                            textValue: 'Banana',
                        },
                        {
                            icon: <LucideCarrot />,
                            id: 'carrot',
                            intent: 'error',
                            textValue: 'Carrot',
                        },
                        {
                            icon: <LucideLeafyGreen />,
                            id: 'spinach',
                            intent: 'error',
                            textValue: 'Spinach',
                        },
                    ] as const
                }
                selectionMode='single'
            />
        </>
    )
}
