# FieldGroup

`FieldGroup` styles a row of controls as a single field, such as an input together with its buttons.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/field-group)
-   [React Aria](https://react-aria.adobe.com/Group)

```tsx
import { FieldGroup, Input, TextField, TextFieldClearButton, TextFieldCopyButton } from "@ui-kit.ai/components";

<TextField
  aria-label="Repository URL"
  defaultValue="https://github.com/lxmcgvrn/ui-kit.ai"
>
  <FieldGroup>
    <Input />
    <TextFieldClearButton />
    <TextFieldCopyButton />
  </FieldGroup>
</TextField>
```

## Usage guidelines

Use a `FieldGroup` in one of two ways, each of them a single row that's only one line tall:

-   **Inside a field**, like a `TextField`, to join its input and its buttons under one shared focus ring.
-   **Around several fields**, each in a `FieldGroupSegment`, which has a focus ring of its own.

### Dos and don'ts

-   **Do:** Give each joined field its own `aria-label`, unless it already has a visible `Label`.
-   **Do:** Put every item of a row in its own `FieldGroupSegment`, and that includes its buttons.
-   **Don't:** Wrap one field in a `FieldGroup`: its ring would surround the input, not its buttons.
-   **Don't:** Leave an item of a row outside a segment, as it would have no focus ring of its own.
-   **Don't:** Put a `TextArea` in a `FieldGroup`, or stack its items, as it's only ever one line tall.

## Examples

### Select + SearchField

```tsx
import { IconBrandNpm, IconBrandPython, IconBrandRust, IconSearch } from "@tabler/icons-react";
import { FieldGroup, FieldGroupSegment, Input, SearchField, Select, SelectButton } from "@ui-kit.ai/components";

<FieldGroup>
  <FieldGroupSegment>
    <Select
      aria-label="Ecosystem"
      defaultValue="npm"
      items={[
        { icon: <IconBrandNpm />, id: "npm", textValue: "npm" },
        { icon: <IconBrandPython />, id: "pypi", textValue: "PyPI" },
        { icon: <IconBrandRust />, id: "crates", textValue: "crates.io" },
      ]}
    >
      <SelectButton />
    </Select>
  </FieldGroupSegment>
  <FieldGroupSegment className="flex-1">
    <SearchField aria-label="Package">
      <Input icon={<IconSearch />} placeholder="Search packages..." />
    </SearchField>
  </FieldGroupSegment>
</FieldGroup>
```

### ComboBox + Menu

```tsx
import { IconCloudDownload, IconDots, IconFileImport, IconFolderPlus } from "@tabler/icons-react";
import { Button, ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, FieldGroup, FieldGroupSegment, Menu, MenuTrigger, Popover } from "@ui-kit.ai/components";

<FieldGroup>
  <FieldGroupSegment className="flex-1">
    <ComboBox
      aria-label="Project"
      items={[
        { id: "components", textValue: "components" },
        { id: "docs", textValue: "docs" },
        { id: "theme", textValue: "theme" },
      ]}
    >
      <ComboBoxFieldGroup>
        <ComboBoxInput placeholder="Search projects..." />
        <ComboBoxButton />
      </ComboBoxFieldGroup>
    </ComboBox>
  </FieldGroupSegment>
  <FieldGroupSegment>
    <MenuTrigger>
      <Button aria-label="More" isIcon variant="tertiary">
        <IconDots />
      </Button>
      <Popover placement="bottom end">
        <Menu
          items={[
            {
              icon: <IconFolderPlus />,
              id: "new",
              textValue: "New project",
            },
            {
              icon: <IconFileImport />,
              id: "import",
              textValue: "Import project",
            },
            {
              icon: <IconCloudDownload />,
              id: "clone",
              textValue: "Clone repository",
            },
          ]}
        />
      </Popover>
    </MenuTrigger>
  </FieldGroupSegment>
</FieldGroup>
```

### SearchField + Kbd

```tsx
import { IconSearch } from "@tabler/icons-react";
import { FieldGroup, Input, Kbd, SearchField } from "@ui-kit.ai/components";

<SearchField aria-label="Search">
  <FieldGroup>
    <Input icon={<IconSearch />} placeholder="Search..." />
    <Kbd className="mr-1.5">/</Kbd>
  </FieldGroup>
</SearchField>
```

### Select + TextField + Button

```tsx
import { Button, FieldGroup, FieldGroupSegment, Input, Select, SelectButton, TextField } from "@ui-kit.ai/components";

<FieldGroup>
  <FieldGroupSegment>
    <Select
      aria-label="Base branch"
      defaultValue="main"
      items={[
        { id: "main", textValue: "main" },
        { id: "next", textValue: "next" },
      ]}
    >
      <SelectButton />
    </Select>
  </FieldGroupSegment>
  <FieldGroupSegment className="flex-1">
    <TextField aria-label="Branch name">
      <Input placeholder="New branch name..." />
    </TextField>
  </FieldGroupSegment>
  <FieldGroupSegment>
    <Button variant="tertiary">Create</Button>
  </FieldGroupSegment>
</FieldGroup>
```

### SearchField + Loader

```tsx
import { IconSearch } from "@tabler/icons-react";
import { FieldGroup, Input, Loader, SearchField } from "@ui-kit.ai/components";

<SearchField aria-label="Search repositories" defaultValue="ui-kit.ai">
  <FieldGroup>
    <Input icon={<IconSearch />} />
    <Loader className="mr-2" />
  </FieldGroup>
</SearchField>
```

## Props

### FieldGroup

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

Also takes any other prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `role`, `tabIndex` or `onClick`.

### FieldGroupSegment

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<GroupRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<GroupRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isDisabled` | `boolean` | Whether the group is disabled. |
| `isInvalid` | `boolean` | Whether the group is invalid. |
| `isReadOnly` | `boolean` | Whether the group is read only. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", GroupRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<GroupRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

Also takes any other prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `role`, `tabIndex` or `onClick`.
