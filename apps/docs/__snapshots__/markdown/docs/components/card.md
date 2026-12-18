# Card

`Card` groups related content in a framed box, with an optional header, title, body and a footer.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/card)

```tsx
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card className="w-full max-w-128">
  <CardHeader>
    <CardTitle>Card title</CardTitle>
  </CardHeader>
  <CardBody>
    This is the card body content. Lorem ipsum dolor sit amet, consectetur
    adipiscing elit, sed do eiusmod tempor incididunt ut labore.
  </CardBody>
  <CardFooter className="flex justify-end gap-2">
    <Button variant="secondary">Secondary</Button>
    <Button variant="primary">Primary</Button>
  </CardFooter>
</Card>
```

## Examples

### Bordered header

```tsx
import { Button, Card, CardBody, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card className="w-full max-w-128">
  <CardHeader variant="bordered">
    <CardTitle>Card title</CardTitle>
    <Button variant="tertiary">Edit</Button>
  </CardHeader>
  <CardBody>
    This is the card body content. Lorem ipsum dolor sit amet, consectetur
    adipiscing elit, sed do eiusmod tempor incididunt ut labore.
  </CardBody>
</Card>
```

### Custom ClassName

```tsx
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card className="w-full max-w-128">
  <CardHeader>
    <CardTitle>Card title</CardTitle>
  </CardHeader>
  <CardBody>
    This is the card body content. Lorem ipsum dolor sit amet, consectetur
    adipiscing elit, sed do eiusmod tempor incididunt ut labore.
  </CardBody>
  <CardFooter className="flex justify-end gap-2">
    <Button variant="secondary">Secondary</Button>
    <Button variant="primary">Primary</Button>
  </CardFooter>
</Card>
```

### Card with form

```tsx
import { Card, CardBody, CardFooter, CardHeader, CardTitle, FieldGroup, Form, FormSubmitButton, FormTextField, Input, Label, TextFieldClearButton } from "@ui-kit.ai/components";

<Card className="w-full max-w-128">
  <Form onSubmit={() => {}}>
    <CardHeader>
      <CardTitle>Card title</CardTitle>
    </CardHeader>
    <CardBody>
      <FormTextField className="mb-4" name="username" type="username">
        <Label>Username</Label>
        <FieldGroup>
          <Input isBorderless />
          <TextFieldClearButton />
        </FieldGroup>
      </FormTextField>
      <FormTextField className="mb-4" name="email" type="email">
        <Label>Email address</Label>
        <FieldGroup>
          <Input isBorderless />
          <TextFieldClearButton />
        </FieldGroup>
      </FormTextField>
    </CardBody>
    <CardFooter className="flex justify-end gap-2">
      <FormSubmitButton>Submit</FormSubmitButton>
    </CardFooter>
  </Form>
</Card>
```

## Props

Takes the standard props of its HTML element.

### CardHeader

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"bordered" \| "default"` | `"default"` | The header's style. `bordered` is more compact, with a line below it. |

Also takes the standard props of its HTML element.
