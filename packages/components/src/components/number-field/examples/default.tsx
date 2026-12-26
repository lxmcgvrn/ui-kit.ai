import {
  FieldGroup,
  Input,
  Label,
  NumberField,
  NumberFieldDecrementButton,
  NumberFieldIncrementButton,
} from "@ui-kit.ai/components";

export default function NumberFieldDefault() {
  return (
    <NumberField className="max-w-sm" defaultValue={3} minValue={1}>
      <Label>Copies</Label>
      <FieldGroup>
        <Input />
        <NumberFieldDecrementButton />
        <NumberFieldIncrementButton />
      </FieldGroup>
    </NumberField>
  );
}
