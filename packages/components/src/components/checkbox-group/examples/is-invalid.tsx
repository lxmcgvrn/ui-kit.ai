import { Checkbox, CheckboxGroup, Description, Label } from '@ui-kit.ai/components'

export default function CheckboxGroupIsInvalid() {
    return (
        <CheckboxGroup isInvalid>
            <Label>Email me about</Label>
            <Checkbox
                description='Once a month'
                label='New features'
                value='features'
            />
            <Checkbox
                description='As soon as something happens'
                label='Security'
                value='security'
            />
            <Description>You can change this at any time.</Description>
        </CheckboxGroup>
    )
}
