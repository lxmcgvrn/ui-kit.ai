# FormResetOnSubmit

`FormResetOnSubmit` resets its [`Form`](https://ui-kit.ai/docs/components/form) to its default values each time it's submitted successfully.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/form-reset-on-submit)

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormResetOnSubmit, FormTextField } from "@ui-kit.ai/components";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
});

<Form<z.infer<typeof schema>>
  onSubmit={async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  }}
  options={{ resolver: zodResolver(schema) }}
>
  <FormTextField className="mb-4" name="name">
    <input placeholder="Enter your name" />
  </FormTextField>
  <button type="submit">Submit</button>
  <FormResetOnSubmit />
</Form>
```

## Props

Takes the standard props of its HTML element.
