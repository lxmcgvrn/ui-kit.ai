# Form

`Form` holds a set of fields, which `react-hook-form` validates before it calls its `onSubmit` prop.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form)

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, FieldGroup, Form, FormCheckboxGroup, FormComboBox, FormSubmitButton, FormTextField, Input, Label, TextFieldClearButton } from "@ui-kit.ai/components";
import { AtSignIcon, GlobeIcon } from "lucide-react";
import { z } from "zod";

const schema = z.object({
  communication_preference: z.array(
    z.enum(["account_updates", "newsletter", "promotions"]),
  ),
  country_of_residence: z.string().nonempty(),
  email: z.string().email().nonempty(),
});

type FieldValues = z.infer<typeof schema>;

<Form<FieldValues>
  onError={(errors) => {
    alert(`Errors:\n\n${JSON.stringify(errors, null, 4)}`);
  }}
  onSubmit={async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1_000));
    alert(`Submitted:\n\n${JSON.stringify(data, null, 4)}`);
  }}
  options={{ resolver: zodResolver(schema) }}
>
  <FormTextField className="mb-4" isRequired name="email" type="email">
    <Label>Email address</Label>
    <FieldGroup>
      <Input
        icon={<AtSignIcon />}
        isBorderless
        placeholder="Enter your email address"
      />
      <TextFieldClearButton />
    </FieldGroup>
  </FormTextField>

  <FormComboBox
    className="mb-4"
    items={[
      { id: "apple", textValue: "Apple" },
      { id: "banana", textValue: "Banana" },
      { id: "carrot", textValue: "Carrot" },
      { id: "spinach", textValue: "Spinach" },
    ]}
    name="country_of_residence"
  >
    <Label>Country of residence</Label>
    <ComboBoxFieldGroup>
      <ComboBoxInput
        icon={<GlobeIcon />}
        isBorderless
        placeholder="Type to search..."
      />
      <ComboBoxClearButton />
      <ComboBoxButton />
    </ComboBoxFieldGroup>
  </FormComboBox>

  <FormCheckboxGroup
    className="mb-4"
    defaultValue={["account_updates"]}
    name="communication_preference"
  >
    <Label>Communication preferences</Label>
    <Checkbox
      description="Necessary emails about your account & security."
      isDisabled
      isRequired
      label="Account updates"
      value="account_updates"
    />
    <Checkbox
      description="Max 1 email per month with updates from our team."
      label="Newsletter"
      value="newsletter"
    />
    <Checkbox
      description="Deals, discounts and suggestions we think you'll love."
      label="Promotions and Offers"
      value="promotions"
    />
    <Description>This is a description for a field</Description>
  </FormCheckboxGroup>

  <FormSubmitButton />
</Form>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` (required) | `React.ReactNode` |  | The fields and submit button, which can use the form's `react-hook-form` context. |
| `onSubmit` (required) | `SubmitHandler<TFieldValues>` |  | Called by `react-hook-form`'s [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit) with the form's values, once they're valid. |
| `className` | `string` |  | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `onError` | `SubmitErrorHandler<TFieldValues>` |  | Called by `react-hook-form`'s [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit) when validation fails. |
| `options` | `UseFormProps<TFieldValues>` |  | Options for `react-hook-form`'s [`useForm`](https://react-hook-form.com/docs/useform). |
