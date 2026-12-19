'use client'

import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { Card, CardBody, ListBox, type OptionsSchema } from '@ui-kit.ai/components'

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
                        icon: <IconApple />,
                        id: 'apple',
                        textValue: 'Apple',
                    },
                    {
                        icon: <IconBanana />,
                        id: 'banana',
                        textValue: 'Banana',
                    },
                    {
                        icon: <IconCarrot />,
                        id: 'carrot',
                        textValue: 'Carrot',
                    },
                    {
                        icon: <IconLeaf />,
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
                            icon: <IconApple />,
                            id: 'apple',
                            intent: 'error',
                            textValue: 'Apple',
                        },
                        {
                            icon: <IconBanana />,
                            id: 'banana',
                            intent: 'error',
                            textValue: 'Banana',
                        },
                        {
                            icon: <IconCarrot />,
                            id: 'carrot',
                            intent: 'error',
                            textValue: 'Carrot',
                        },
                        {
                            icon: <IconLeaf />,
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
