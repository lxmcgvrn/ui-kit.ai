import { CheckboxButton, CheckboxField } from '@ui-kit.ai/components'

export default function CheckboxFieldIsInvalid() {
    return (
        <CheckboxField isInvalid>
            <CheckboxButton>Remember me</CheckboxButton>
        </CheckboxField>
    )
}
