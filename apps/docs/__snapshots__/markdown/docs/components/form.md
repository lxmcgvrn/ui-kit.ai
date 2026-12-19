# Form

`Form` holds a set of fields, which `react-hook-form` validates before it calls its `onSubmit` prop.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form)

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormSubmitButton, FormTextField, Input, Label } from "@ui-kit.ai/components";
import { z } from "zod";

const schema = z.object({
  email: z.email("Enter an email address"),
  name: z.string().min(1, "Enter your name"),
});

<Form<z.infer<typeof schema>>
  onSubmit={(values) => {
    alert(JSON.stringify(values));
  }}
  options={{ resolver: zodResolver(schema) }}
>
  <FormTextField className="mb-4" name="name">
    <Label>Name</Label>
    <Input />
  </FormTextField>
  <FormTextField className="mb-4" name="email" type="email">
    <Label>Email</Label>
    <Input />
  </FormTextField>
  <FormSubmitButton />
</Form>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The fields and submit button, which can use the form's `react-hook-form` context. |
| `onSubmit` (required) | `SubmitHandler<TFieldValues>` | Called by `react-hook-form`'s [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit) with the form's values, once they're valid. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `onError` | `SubmitErrorHandler<TFieldValues>` | Called by `react-hook-form`'s [`handleSubmit`](https://react-hook-form.com/docs/useform/handlesubmit) when validation fails. |
| `options` | `UseFormProps<TFieldValues>` | Options for `react-hook-form`'s [`useForm`](https://react-hook-form.com/docs/useform). |
