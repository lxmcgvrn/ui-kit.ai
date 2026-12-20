# FieldGroup

`FieldGroup` styles several controls as a single field, such as an input together with its buttons.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/field-group)
-   [React Aria](https://react-aria.adobe.com/Group)

```tsx
import { FieldGroup, Input, TextField, TextFieldClearButton, TextFieldCopyButton, TextFieldVisibilityButton } from "@ui-kit.ai/components";

<TextField aria-label="City">
  <FieldGroup>
    <Input isBorderless placeholder="Enter your city..." />
    <TextFieldClearButton />
    <TextFieldVisibilityButton />
    <TextFieldCopyButton />
  </FieldGroup>
</TextField>
```

## Usage guidelines

Use a `FieldGroup` in one of two ways:

-   **Inside a field**, like a `TextField`, to join its input and buttons under a single focus ring.
-   **Around several fields**, to join them into one row while each keeps its own focus ring.

### Dos and don'ts

-   **Don't:** Wrap one field in a `FieldGroup`: its ring would surround the input, not its buttons.
-   **Do:** Set `isBorderless` on the fields in a `FieldGroup`, as the group draws the border.
-   **Do:** Give each joined field its own `aria-label`, unless it already has a visible `Label`.

## Examples

### Select + TextField

```tsx
import { FieldGroup, Input, Select, SelectButton, TextField } from "@ui-kit.ai/components";

<FieldGroup>
  <Select
    aria-label="Country"
    className="border-field border-r"
    items={[
      { id: "ireland", textValue: "Ireland" },
      { id: "united-kingdom", textValue: "United Kingdom" },
    ]}
    name="country"
  >
    <SelectButton isBorderless />
  </Select>
  <TextField aria-label="City">
    <Input isBorderless placeholder="Enter your city..." />
  </TextField>
</FieldGroup>
```

### SearchField + Kbd

```tsx
import { IconSearch } from "@tabler/icons-react";
import { FieldGroup, Input, Kbd, SearchField } from "@ui-kit.ai/components";

<SearchField aria-label="Search">
  <FieldGroup>
    <Input icon={<IconSearch />} isBorderless placeholder="Search..." />
    <Kbd className="mr-1.5">/</Kbd>
  </FieldGroup>
</SearchField>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<GroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<GroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `isDisabled` | `boolean` | Whether the group is disabled. |
| `isInvalid` | `boolean` | Whether the group is invalid. |
| `isReadOnly` | `boolean` | Whether the group is read only. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", GroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `role` | `"group" \| "presentation" \| "region"` | An accessibility role for the group. By default, this is set to `'group'`. Use `'region'` when the contents of the group is important enough to be included in the page table of contents. Use `'presentation'` if the group is visual only and does not represent a semantic grouping of controls. Default: `"group"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<GroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes the standard props of its element.
