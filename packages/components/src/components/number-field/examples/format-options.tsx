import {
  FieldGroup,
  Input,
  Label,
  NumberField,
  NumberFieldDecrementButton,
  NumberFieldIncrementButton,
} from "@ui-kit.ai/components";

export default function NumberFieldFormatOptions() {
  return (
    <NumberField
      className="max-w-sm"
      defaultValue={20}
      formatOptions={{ style: "unit", unit: "megabyte" }}
      minValue={0}
      step={5}
    >
      <Label>Upload limit</Label>
      <FieldGroup>
        <Input />
        <NumberFieldDecrementButton />
        <NumberFieldIncrementButton />
      </FieldGroup>
    </NumberField>
  );
}
