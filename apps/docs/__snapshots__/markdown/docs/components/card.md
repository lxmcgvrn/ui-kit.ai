# Card

`Card` groups related content in a framed box, with an optional header, title, body and a footer.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/card)

```tsx
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card>
  <CardHeader>
    <CardTitle>Theme</CardTitle>
  </CardHeader>
  <CardBody>
    The colors come from a Tailwind CSS theme, which you can change in the theme
    editor. Choose a color, and you get a light and a dark mode, ready to use.
  </CardBody>
  <CardFooter className="flex justify-end gap-2">
    <Button variant="secondary">Learn more</Button>
    <Button variant="primary">Open editor</Button>
  </CardFooter>
</Card>
```

## Examples

### Bordered header

```tsx
import { Button, Card, CardBody, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card>
  <CardHeader variant="bordered">
    <CardTitle>Accessibility</CardTitle>
    <Button variant="tertiary">Learn more</Button>
  </CardHeader>
  <CardBody>
    Interactive components are built on React Aria, so they work with a
    keyboard, a mouse, a touchscreen and a screen reader. Keyboard focus is easy
    to see.
  </CardBody>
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
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Form, Input, Label, TextField } from "@ui-kit.ai/components";

<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Invite a maintainer</CardTitle>
  </CardHeader>
  <CardBody>
    <Form id="invite">
      <TextField isRequired name="email" type="email">
        <Label>Email address</Label>
        <Input />
      </TextField>
    </Form>
  </CardBody>
  <CardFooter className="justify-end">
    <Button form="invite" type="submit" variant="primary">
      Send invite
    </Button>
  </CardFooter>
</Card>
```

## Props

### Card

Takes the standard props of its element.

### CardHeader

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `"bordered" \| "default"` | The header's style. `bordered` is more compact, with a line below it. Default: `"default"` |

Also takes the standard props of its element.

### CardTitle

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `ref` | `React.ForwardedRef<HTMLHeadingElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"h1", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

Also takes the standard props of its element.

### CardBody

Takes the standard props of its element.

### CardFooter

Takes the standard props of its element.
