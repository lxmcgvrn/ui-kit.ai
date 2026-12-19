# FormResetOnSubmit

`FormResetOnSubmit` resets its [`Form`](https://ui-kit.ai/docs/components/form) to its default values each time it's submitted successfully.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form-reset-on-submit)

```tsx
import { Form, FormResetOnSubmit, FormSubmitButton, FormTextField, Input, Label } from "@ui-kit.ai/components";

<Form onSubmit={() => {}}>
  <FormResetOnSubmit />
  <FormTextField className="mb-4" name="name">
    <Label>Name</Label>
    <Input />
  </FormTextField>
  <FormSubmitButton />
</Form>
```

## Props

Takes no props.
