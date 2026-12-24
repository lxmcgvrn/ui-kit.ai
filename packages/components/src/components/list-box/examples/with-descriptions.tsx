import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

const tile = 'bg-tint-hi-contrast mr-1 flex size-8 items-center justify-center rounded-sm text-base'

export default function ListBoxWithDescriptions() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <ListBox
                aria-label='Food'
                items={[
                    {
                        description: 'Crisp and sweet',
                        icon: (
                            <div className={tile}>
                                <IconApple />
                            </div>
                        ),
                        id: 'apple',
                        textValue: 'Apple',
                    },
                    {
                        description: 'Soft and creamy',
                        icon: (
                            <div className={tile}>
                                <IconBanana />
                            </div>
                        ),
                        id: 'banana',
                        textValue: 'Banana',
                    },
                    {
                        description: 'Crunchy and earthy',
                        icon: (
                            <div className={tile}>
                                <IconCarrot />
                            </div>
                        ),
                        id: 'carrot',
                        textValue: 'Carrot',
                    },
                    {
                        description: 'Leafy and mild',
                        icon: (
                            <div className={tile}>
                                <IconLeaf />
                            </div>
                        ),
                        id: 'spinach',
                        textValue: 'Spinach',
                    },
                ]}
                selectionMode='single'
            />
        </div>
    )
}
