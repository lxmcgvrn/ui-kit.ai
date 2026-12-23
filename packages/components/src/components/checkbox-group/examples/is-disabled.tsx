import {
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    Description,
    Label,
} from '@ui-kit.ai/components'

export default function CheckboxGroupIsDisabled() {
    return (
        <CheckboxGroup isDisabled>
            <Label>Notify me about</Label>
            <CheckboxField value='releases'>
                <CheckboxButton>Releases</CheckboxButton>
                <Description>When a new version is out</Description>
            </CheckboxField>
            <CheckboxField value='discussions'>
                <CheckboxButton>Discussions</CheckboxButton>
                <Description>When someone replies to you</Description>
            </CheckboxField>
            <Description>You can change this at any time.</Description>
        </CheckboxGroup>
    )
}
