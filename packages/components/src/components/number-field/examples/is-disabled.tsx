import {
  FieldGroup,
  Input,
  Label,
  NumberField,
  NumberFieldDecrementButton,
  NumberFieldIncrementButton,
} from "@ui-kit.ai/components";

export default function NumberFieldIsDisabled() {
  return (
    <NumberField className="max-w-sm" defaultValue={3} isDisabled>
      <Label>Copies</Label>
      <FieldGroup>
        <Input />
        <NumberFieldDecrementButton />
        <NumberFieldIncrementButton />
      </FieldGroup>
    </NumberField>
  );
}
