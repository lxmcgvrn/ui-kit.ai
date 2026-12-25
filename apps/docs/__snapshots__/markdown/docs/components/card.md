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

Don't wrap a whole card in a link. A screen reader reads all of the card's text as the link's name, and a link can't contain other links or buttons. Instead, link the title, and stretch it over the card.

```tsx
import { Card, CardBody, CardHeader, CardTitle, CopyButton, Link } from "@ui-kit.ai/components";

<Card className="hover:border-md-contrast transition-colors">
  <CardHeader>
    <CardTitle>
      {/* A link's name is all of the text in it, so link only the title. */}
      {/* Card is `relative`, so the `after` element fills it, and makes it all clickable. */}
      <Link className="after:absolute after:inset-0" href="#">
        Installation
      </Link>
    </CardTitle>
    {/* `relative` puts the button above the `after` element, so it can still be pressed. */}
    <CopyButton className="relative" value="npm i @ui-kit.ai/components" />
  </CardHeader>
  <CardBody>Install the package, then set up Tailwind CSS.</CardBody>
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

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The card's content, such as a `CardHeader`, `CardBody` and `CardFooter`. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |

### CardHeader

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The header's content, such as a `CardTitle` and a button. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `variant` | `"bordered" \| "default"` | The header's style. `bordered` is more compact, with a line below it. Default: `"default"` |

### CardTitle

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The heading's text. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `ref` | `React.ForwardedRef<HTMLHeadingElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"h1", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |

### CardBody

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The card's main content. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |

### CardFooter

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The footer's content, such as buttons. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
