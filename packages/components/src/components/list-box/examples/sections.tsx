import { ListBox } from '@ui-kit.ai/components'

export default function ListBoxSections() {
    return (
        <ListBox
            aria-label='Food'
            items={[
                {
                    id: 'fruits',
                    items: [
                        { id: 'apple', textValue: 'Apple' },
                        { id: 'banana', textValue: 'Banana' },
                    ],
                    textValue: 'Fruits',
                },
                {
                    id: 'vegetables',
                    items: [
                        { id: 'carrot', textValue: 'Carrot' },
                        { id: 'spinach', textValue: 'Spinach' },
                    ],
                    textValue: 'Vegetables',
                },
            ]}
        />
    )
}
