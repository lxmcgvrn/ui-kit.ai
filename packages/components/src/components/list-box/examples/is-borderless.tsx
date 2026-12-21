import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxIsBorderless() {
    return (
        <ListBox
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
    )
}
