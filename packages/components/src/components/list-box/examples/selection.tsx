import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxSelection() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <ListBox
                aria-label='Food'
                defaultSelectedKeys={['apple', 'carrot']}
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                ]}
                selectionMode='multiple'
            />
        </div>
    )
}
