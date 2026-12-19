# Card

`Card` groups related content in a framed box, with an optional header, title, body and a footer.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/card)

```tsx
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle } from "@ui-kit.ai/components";

<Card className="w-full max-w-lg">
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

<Card className="w-full max-w-lg">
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

<Card className="w-full max-w-lg">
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

<Card className="w-full max-w-lg">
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

### CardLink

| Prop | Type | Description |
| --- | --- | --- |
| `aria-current` | `boolean \| "true" \| "false" \| "page" \| "step" \| "location" \| "date" \| "time"` | Indicates whether this element represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<LinkRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<LinkRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. Default: `"react-aria-Link"` |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the link is disabled. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ping` | `string` | A space-separated list of URLs to ping when the link is followed. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping). |
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `(props: React.DetailedHTMLProps<LinkWithRequiredHref, HTMLAnchorElement> \| React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, renderProps: LinkRenderProps) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Note: You can check if `'href' in props` in order to tell whether to render an `<a>` element. Requirements: - You must render the expected element type (e.g. if `<a>` is expected, you cannot render a `<button>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<LinkRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |

Also takes the [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) and events that every element does.
