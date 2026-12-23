import { CheckboxButton, CheckboxField } from '@ui-kit.ai/components'

export default function CheckboxFieldIsInvalid() {
    return (
        <CheckboxField isInvalid>
            <CheckboxButton>I agree to the code of conduct</CheckboxButton>
        </CheckboxField>
    )
}
