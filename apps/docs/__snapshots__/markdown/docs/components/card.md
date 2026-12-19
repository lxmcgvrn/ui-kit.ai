# Card

`Card` groups related content in a framed box, with an optional header, title, body and a footer.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/card)

```tsx
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card className="w-full max-w-lg">
  <CardHeader>
    <CardTitle>Weekly report</CardTitle>
  </CardHeader>
  <CardBody>A summary of your orders, sent every Monday.</CardBody>
  <CardFooter className="flex justify-end gap-2">
    <Button variant="secondary">Unsubscribe</Button>
    <Button variant="primary">Preview</Button>
  </CardFooter>
</Card>
```

## Examples

### Bordered header

```tsx
import { Button, Card, CardBody, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card className="w-full max-w-lg">
  <CardHeader variant="bordered">
    <CardTitle>Weekly report</CardTitle>
    <Button variant="tertiary">Edit</Button>
  </CardHeader>
  <CardBody>A summary of your orders, sent every Monday.</CardBody>
</Card>
```

### Linked

The link is only the card's title, so that's all a screen reader reads out, but clicking anywhere in the card follows it. Give other links and buttons in the card `className='relative'`, so they still work.

```tsx
import { Card, CardBody, CardHeader, CardTitle, Link } from "@ui-kit.ai/components";

<Card className="hover:border-field transition-colors">
  <CardHeader>
    <CardTitle className="overflow-visible">
      <Link className="after:absolute after:inset-0" href="#">
        Weekly report
      </Link>
    </CardTitle>
  </CardHeader>
  <CardBody>A summary of your orders, sent every Monday.</CardBody>
</Card>
```

### Card with form

```tsx
import { Card, CardBody, CardFooter, CardHeader, CardTitle, Form, FormSubmitButton, FormTextField, Input, Label } from "@ui-kit.ai/components";

<Card className="w-full max-w-lg">
  <Form onSubmit={() => {}}>
    <CardHeader>
      <CardTitle>Subscribe to the newsletter</CardTitle>
    </CardHeader>
    <CardBody>
      <FormTextField name="email" type="email">
        <Label>Email</Label>
        <Input />
      </FormTextField>
    </CardBody>
    <CardFooter className="justify-end">
      <FormSubmitButton>Subscribe</FormSubmitButton>
    </CardFooter>
  </Form>
</Card>
```

## Props

Takes the standard props of its [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section) element.

### CardHeader

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `"bordered" \| "default"` | The header's style. `bordered` is more compact, with a line below it. Default: `"default"` |

Also takes the standard props of its [`<header>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header) element.

### CardTitle

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. Default: `"react-aria-Heading"` |
| `render` | `DOMRenderFunction<"h1", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

Also takes the standard props of its [heading](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) element.

### CardBody

Takes the standard props of its [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) element.

### CardFooter

Takes the standard props of its [`<footer>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer) element.
