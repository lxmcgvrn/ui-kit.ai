import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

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
                        icon: <IconApple />,
                        id: 'apple',
                        textValue: 'Apple',
                    },
                    {
                        description: 'Soft and creamy',
                        icon: <IconBanana />,
                        id: 'banana',
                        textValue: 'Banana',
                    },
                    {
                        description: 'Crunchy and earthy',
                        icon: <IconCarrot />,
                        id: 'carrot',
                        textValue: 'Carrot',
                    },
                    {
                        description: 'Leafy and mild',
                        icon: <IconLeaf />,
                        id: 'spinach',
                        textValue: 'Spinach',
                    },
                ]}
                selectionMode='single'
            />
        </div>
    )
}
