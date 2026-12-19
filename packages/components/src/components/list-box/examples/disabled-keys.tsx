import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxDisabledKeys() {
    return (
        <ListBox
            aria-label='Food'
            disabledKeys={['banana']}
            items={[
                { id: 'apple', textValue: 'Apple' },
                { id: 'banana', textValue: 'Banana' },
                { id: 'cherry', textValue: 'Cherry' },
            ]}
        />
    )
}
