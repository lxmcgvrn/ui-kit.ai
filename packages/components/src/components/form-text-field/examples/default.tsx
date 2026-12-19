'use client'

import { IconAt } from '@tabler/icons-react'
import {
    FieldGroup,
    Form,
    FormTextField,
    Input,
    Label,
    TextFieldClearButton,
} from '@ui-kit.ai/components'

export default function FormTextFieldDefault() {
    return (
        <Form onSubmit={() => {}}>
            <FormTextField name='email'>
                <Label>This is a label for a field</Label>
                <FieldGroup>
                    <Input
                        icon={<IconAt />}
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
        </Form>
    )
}
