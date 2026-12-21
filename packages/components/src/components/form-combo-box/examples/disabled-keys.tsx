'use client'

import { IconApple, IconBanana, IconCarrot, IconLeaf, IconSearch } from '@tabler/icons-react'
import {
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Description,
    Form,
    FormComboBox,
    Label,
} from '@ui-kit.ai/components'

export default function FormComboBoxDisabledKeys() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Form onSubmit={() => {}}>
                <FormComboBox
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
                    name='combobox'
                >
                    <Label>This is a label for a field</Label>
                    <ComboBoxFieldGroup>
                        <ComboBoxInput
                            icon={<IconSearch />}
                            isBorderless
                            placeholder='Type to search...'
                        />
                        <ComboBoxClearButton />
                        <ComboBoxButton />
                    </ComboBoxFieldGroup>
                    <Description>This is a description for a field</Description>
                </FormComboBox>
            </Form>
        </div>
    )
}
