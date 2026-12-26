import {
  FieldError,
  FieldGroup,
  Input,
  Label,
  NumberField,
  NumberFieldDecrementButton,
  NumberFieldIncrementButton,
} from "@ui-kit.ai/components";

export default function NumberFieldIsInvalid() {
  return (
    <NumberField className="max-w-sm" defaultValue={12} isInvalid>
      <Label>Copies</Label>
      <FieldGroup>
        <Input />
        <NumberFieldDecrementButton />
        <NumberFieldIncrementButton />
      </FieldGroup>
      <FieldError>The printer has paper for 10</FieldError>
    </NumberField>
  );
}
