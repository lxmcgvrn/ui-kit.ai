import { IconApple, IconBanana, IconCarrot, IconLeaf } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <ListBox
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                ]}
            />
        </div>
    )
}
