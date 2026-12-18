# FieldGroup

`FieldGroup` styles several controls as a single field, such as an input together with its buttons.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/field-group)
-   [React Aria](https://react-aria.adobe.com/Group)

```tsx
import { FieldGroup, Input, TextField, TextFieldClearButton, TextFieldCopyButton, TextFieldVisibilityButton } from "@ui-kit.ai/components";

<FieldGroup>
  <TextField aria-label="City">
    <Input isBorderless placeholder="Enter your city..." />
  </TextField>
  <TextFieldClearButton />
  <TextFieldVisibilityButton />
  <TextFieldCopyButton />
</FieldGroup>
```

## Examples

### Select + TextField

```tsx
import { FieldGroup, Input, Select, SelectButton, TextField } from "@ui-kit.ai/components";

<FieldGroup>
  <Select
    aria-label="Country"
    className="border-r-mid border-r"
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
import { FieldGroup, Input, Kbd, SearchField } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<FieldGroup>
  <SearchField aria-label="Search">
    <Input icon={<SearchIcon />} isBorderless placeholder="Search..." />
  </SearchField>
  <Kbd className="mr-1.5">/</Kbd>
</FieldGroup>
```

## Props

`aria-describedby`

```ts
string
```

Identifies the element (or elements) that describes the object.

`aria-details`

```ts
string
```

Identifies the element (or elements) that provide a detailed, extended description for the object.

`aria-label`

```ts
string
```

Defines a string value that labels the current element.

`aria-labelledby`

```ts
string
```

Identifies the element (or elements) that labels the current element.

`children`

```ts
| React.ReactNode
| ((
    values: GroupRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: GroupRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`isBorderless`

```ts
boolean
```

Whether to hide the field's border, such as when it sits inside another bordered element.

`isDisabled`

```ts
boolean
```

Whether the group is disabled.

`isInvalid`

```ts
boolean
```

Whether the group is invalid.

`onHoverChange`

```ts
(isHovering: boolean) => void
```

Handler that is called when the hover state changes.

`onHoverEnd`

```ts
(e: HoverEvent) => void
```

Handler that is called when a hover interaction ends.

`onHoverStart`

```ts
(e: HoverEvent) => void
```

Handler that is called when a hover interaction starts.

`ref`

```ts
React.ForwardedRef<HTMLDivElement>
```

A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.

`role`

```ts
"group" | "region" | "presentation"
```

Default: `"group"`

An accessibility role for the group. By default, this is set to `'group'`. Use `'region'` when the contents of the group is important enough to be included in the page table of contents. Use `'presentation'` if the group is visual only and does not represent a semantic grouping of controls.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: GroupRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

Also takes the standard props of its HTML element.
