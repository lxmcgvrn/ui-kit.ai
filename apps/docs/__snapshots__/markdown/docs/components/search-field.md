# SearchField

`SearchField` lets a user type a search query, and clear it with its button or by pressing Escape.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/search-field)
-   [React Aria](https://react-aria.adobe.com/SearchField)

```tsx
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<SearchField aria-label="Search">
  <FieldGroup>
    <Input icon={<SearchIcon />} isBorderless placeholder="Search..." />
    <SearchFieldClearButton />
  </FieldGroup>
</SearchField>
```

## Examples

### Disabled

```tsx
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<SearchField aria-label="Search" isDisabled>
  <FieldGroup>
    <Input icon={<SearchIcon />} isBorderless placeholder="Search..." />
    <SearchFieldClearButton />
  </FieldGroup>
</SearchField>
```

### Read only

```tsx
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<SearchField
  aria-label="Search"
  defaultValue="Read only search field"
  isReadOnly
>
  <FieldGroup>
    <Input icon={<SearchIcon />} isBorderless placeholder="Search..." />
    <SearchFieldClearButton />
  </FieldGroup>
</SearchField>
```

### With custom width

```tsx
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<SearchField aria-label="Search" className="w-[300px]">
  <FieldGroup>
    <Input icon={<SearchIcon />} isBorderless placeholder="Search..." />
    <SearchFieldClearButton />
  </FieldGroup>
</SearchField>
```

### With default value

```tsx
import { FieldGroup, Input, SearchField, SearchFieldClearButton } from "@ui-kit.ai/components";
import { SearchIcon } from "lucide-react";

<SearchField aria-label="Search" defaultValue="Initial search term">
  <FieldGroup>
    <Input icon={<SearchIcon />} isBorderless placeholder="Search..." />
    <SearchFieldClearButton />
  </FieldGroup>
</SearchField>
```

## Props

`aria-activedescendant`

```ts
string
```

Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application.

`aria-autocomplete`

```ts
"none" | "list" | "inline" | "both"
```

Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made.

`aria-controls`

```ts
string
```

Identifies the element (or elements) whose contents or presence are controlled by the current element.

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

`aria-errormessage`

```ts
string
```

Identifies the element that provides an error message for the object.

`aria-haspopup`

```ts
| boolean
| "true"
| "false"
| "menu"
| "listbox"
| "tree"
| "grid"
| "dialog"
```

Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element.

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

`autoComplete`

```ts
string
```

Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete).

`autoCorrect`

```ts
string
```

An attribute that takes as its value a space-separated string that describes what, if any, type of autocomplete functionality the input should provide. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#autocomplete).

`autoFocus`

```ts
boolean
```

Whether the element should receive focus on render.

`children`

```ts
| React.ReactNode
| ((
    values: SearchFieldRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

Default: `<Input />`

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: SearchFieldRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`defaultValue`

```ts
string
```

The default value (uncontrolled).

`enterKeyHint`

```ts
| "search"
| "enter"
| "done"
| "go"
| "next"
| "previous"
| "send"
```

An enumerated attribute that defines what action label or icon to preset for the enter key on virtual keyboards. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/enterkeyhint).

`excludeFromTabOrder`

```ts
boolean
```

Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available.

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`inputMode`

```ts
| "search"
| "text"
| "none"
| "url"
| "tel"
| "email"
| "numeric"
| "decimal"
```

Hints at the type of data that might be entered by the user while editing the element or its contents. See [MDN](https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute).

`isDisabled`

```ts
boolean
```

Whether the input is disabled.

`isInvalid`

```ts
boolean
```

Whether the input value is invalid.

`isReadOnly`

```ts
boolean
```

Whether the input can be selected but not changed by the user.

`isRequired`

```ts
boolean
```

Whether user input is required on the input before form submission.

`maxLength`

```ts
number
```

The maximum number of characters supported by the input. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefmaxlength).

`minLength`

```ts
number
```

The minimum number of characters required by the input. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefminlength).

`name`

```ts
string
```

The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).

`onBeforeInput`

```ts
React.FormEventHandler<HTMLInputElement>
```

Handler that is called when the input value is about to be modified. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/beforeinput_event).

`onBlur`

```ts
(
  e: React.FocusEvent<HTMLInputElement, Element>,
) => void
```

Handler that is called when the element loses focus.

`onChange`

```ts
(value: string) => void
```

Handler that is called when the value changes.

`onClear`

```ts
() => void
```

Handler that is called when the clear button is pressed.

`onCompositionEnd`

```ts
React.CompositionEventHandler<HTMLInputElement>
```

Handler that is called when a text composition system completes or cancels the current text composition session. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/compositionend_event).

`onCompositionStart`

```ts
React.CompositionEventHandler<HTMLInputElement>
```

Handler that is called when a text composition system starts a new text composition session. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/compositionstart_event).

`onCompositionUpdate`

```ts
React.CompositionEventHandler<HTMLInputElement>
```

Handler that is called when a new character is received in the current text composition session. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/compositionupdate_event).

`onCopy`

```ts
React.ClipboardEventHandler<HTMLInputElement>
```

Handler that is called when the user copies text. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/oncopy).

`onCut`

```ts
React.ClipboardEventHandler<HTMLInputElement>
```

Handler that is called when the user cuts text. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/oncut).

`onFocus`

```ts
(
  e: React.FocusEvent<HTMLInputElement, Element>,
) => void
```

Handler that is called when the element receives focus.

`onFocusChange`

```ts
(isFocused: boolean) => void
```

Handler that is called when the element's focus status changes.

`onInput`

```ts
React.FormEventHandler<HTMLInputElement>
```

Handler that is called when the input value is modified. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/input_event).

`onKeyDown`

```ts
(e: KeyboardEvent) => void
```

Handler that is called when a key is pressed.

`onKeyUp`

```ts
(e: KeyboardEvent) => void
```

Handler that is called when a key is released.

`onPaste`

```ts
React.ClipboardEventHandler<HTMLInputElement>
```

Handler that is called when the user pastes text. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/onpaste).

`onSelect`

```ts
React.ReactEventHandler<HTMLInputElement>
```

Handler that is called when text in the input is selected. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/select_event).

`onSubmit`

```ts
(value: string) => void
```

Handler that is called when the SearchField is submitted.

`pattern`

```ts
string
```

Regex pattern that the value of the input must match to be valid. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefpattern).

`ref`

```ts
React.ForwardedRef<HTMLDivElement>
```

A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`spellCheck`

```ts
string
```

An enumerated attribute that defines whether the element may be checked for spelling errors. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/spellcheck).

`style`

```ts
| React.CSSProperties
| ((
    values: SearchFieldRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`type`

```ts
| (string & {})
| "search"
| "text"
| "url"
| "tel"
| "email"
| "password"
```

The type of input to render. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdeftype).

`validate`

```ts
(
  value: string,
) => true | ValidationError | null | undefined
```

A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead.

`validationBehavior`

```ts
"native" | "aria"
```

Default: `"native"`

Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA.

`value`

```ts
string
```

The current value (controlled).
