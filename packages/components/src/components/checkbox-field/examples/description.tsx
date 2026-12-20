import { CheckboxButton, CheckboxField, Description } from '@ui-kit.ai/components'

export default function CheckboxFieldDescription() {
    return (
        <CheckboxField>
            <CheckboxButton>Email me about new features</CheckboxButton>
            <Description>Once a month</Description>
        </CheckboxField>
    )
}
