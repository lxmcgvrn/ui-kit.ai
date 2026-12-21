'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { IconAt, IconWorld } from '@tabler/icons-react'
import {
    CheckboxButton,
    CheckboxField,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Description,
    FieldGroup,
    Form,
    FormCheckboxGroup,
    FormComboBox,
    FormSubmitButton,
    FormTextField,
    Input,
    Label,
    TextFieldClearButton,
} from '@ui-kit.ai/components'
import { z } from 'zod'

const schema = z.object({
    communication_preference: z.array(z.enum(['account_updates', 'newsletter', 'promotions'])),
    country_of_residence: z.string().nonempty(),
    email: z.email().nonempty(),
})

type FieldValues = z.infer<typeof schema>

export default function FormDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Form<FieldValues>
                onError={(errors) => {
                    alert(`Errors:\n\n${JSON.stringify(errors, null, 4)}`)
                }}
                onSubmit={async (data) => {
                    await new Promise((resolve) => setTimeout(resolve, 1_000))
                    alert(`Submitted:\n\n${JSON.stringify(data, null, 4)}`)
                }}
                options={{ resolver: zodResolver(schema) }}
            >
                <FormTextField
                    className='mb-4'
                    isRequired
                    name='email'
                    type='email'
                >
                    <Label>Email address</Label>
                    <FieldGroup>
                        <Input
                            icon={<IconAt />}
                            isBorderless
                            placeholder='Enter your email address'
                        />
                        <TextFieldClearButton />
                    </FieldGroup>
                </FormTextField>

                <FormComboBox
                    className='mb-4'
                    items={[
                        { id: 'apple', textValue: 'Apple' },
                        { id: 'banana', textValue: 'Banana' },
                        { id: 'carrot', textValue: 'Carrot' },
                        { id: 'spinach', textValue: 'Spinach' },
                    ]}
                    name='country_of_residence'
                >
                    <Label>Country of residence</Label>
                    <ComboBoxFieldGroup>
                        <ComboBoxInput
                            icon={<IconWorld />}
                            isBorderless
                            placeholder='Type to search...'
                        />
                        <ComboBoxClearButton />
                        <ComboBoxButton />
                    </ComboBoxFieldGroup>
                </FormComboBox>

                <FormCheckboxGroup
                    className='mb-4'
                    defaultValue={['account_updates']}
                    name='communication_preference'
                >
                    <Label>Communication preferences</Label>
                    <CheckboxField
                        isDisabled
                        isRequired
                        value='account_updates'
                    >
                        <CheckboxButton>Account updates</CheckboxButton>
                        <Description>Necessary emails about your account & security.</Description>
                    </CheckboxField>
                    <CheckboxField value='newsletter'>
                        <CheckboxButton>Newsletter</CheckboxButton>
                        <Description>Max 1 email per month with updates from our team.</Description>
                    </CheckboxField>
                    <CheckboxField value='promotions'>
                        <CheckboxButton>Promotions and Offers</CheckboxButton>
                        <Description>
                            Deals, discounts and suggestions we think you'll love.
                        </Description>
                    </CheckboxField>
                    <Description>This is a description for a field</Description>
                </FormCheckboxGroup>

                <FormSubmitButton />
            </Form>
        </div>
    )
}
