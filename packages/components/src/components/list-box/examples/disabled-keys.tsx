import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxDisabledKeys() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <ListBox
                disabledKeys={['carrot', 'spinach']}
                items={[
                    {
                        id: 'fruits',
                        items: [
                            { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                            { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                        ],
                        textValue: 'Fruits',
                    },
                    {
                        id: 'vegetables',
                        items: [
                            { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                            { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                        ],
                        textValue: 'Vegetables',
                    },
                ]}
            />
        </div>
    )
}
