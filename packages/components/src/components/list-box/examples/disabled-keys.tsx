import { IconApple, IconBanana, IconCherry } from '@tabler/icons-react'
import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxDisabledKeys() {
    return (
        <div
            className='w-3xs'
            data-example-layout
        >
            <ListBox
                aria-label='Fruit'
                disabledKeys={['banana']}
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCherry />, id: 'cherry', textValue: 'Cherry' },
                ]}
                selectionMode='single'
            />
        </div>
    )
}
