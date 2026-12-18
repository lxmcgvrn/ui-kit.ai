# ColorField

`ColorField` lets a user type a color as a hex value, or edit one of its channels, such as the hue.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-field)
-   [React Aria](https://react-aria.adobe.com/ColorField)

```tsx
import { ColorField, Input, Label } from "@ui-kit.ai/components";

<ColorField defaultValue="#5000ff">
  <Label>This is a label for a field</Label>
  <Input />
</ColorField>
```

## Examples

### Disabled

```tsx
import { ColorField, Input, Label } from "@ui-kit.ai/components";

<ColorField defaultValue="#5000ff" isDisabled>
  <Label>This is a label for a field</Label>
  <Input />
</ColorField>
```

### Composed with ColorSwatch, Popover, DialogTrigger, and ColorSlider

```tsx
import type { ComponentProps } from "react";

import { ColorField, ColorSlider, ColorSwatch, DialogTrigger, FieldButton, FieldGroup, Input, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";
import { PipetteIcon } from "lucide-react";
import { useState } from "react";

export default function ColorFieldThemePicker() {
  const [value, setValue] = useState("#5000ff");

  const onChange = (v: ComponentProps<typeof ColorField>["value"]) => {
    setValue(v != null ? v.toString("hex") : "#ffffff");
  };

  return (
    <div className="w-64">
      <ColorField className="mb-2" onChange={onChange} value={value}>
        <div className="flex items-center justify-between">
          <Label>Accent Color</Label>
        </div>
        <FieldGroup>
          <Input
            icon={<ColorSwatch className="size-5" color={value} />}
            isBorderless
          />
          <DialogTrigger>
            <FieldButton>
              <PipetteIcon />
            </FieldButton>
            <Popover>
              <PopoverDialog className="min-w-64">
                <ColorSlider
                  channel="hue"
                  className="mb-4"
                  colorSpace="hsl"
                  onChange={onChange}
                  value={value}
                >
                  <Label>Hue</Label>
                </ColorSlider>
                <ColorSlider
                  channel="saturation"
                  className="mb-4"
                  colorSpace="hsl"
                  onChange={onChange}
                  value={value}
                >
                  <Label>Saturation</Label>
                </ColorSlider>
                <ColorSlider
                  channel="lightness"
                  className="mb-4"
                  colorSpace="hsl"
                  onChange={onChange}
                  value={value}
                >
                  <Label>Lightness</Label>
                </ColorSlider>
              </PopoverDialog>
            </Popover>
          </DialogTrigger>
        </FieldGroup>
      </ColorField>
    </div>
  );
}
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

`aria-errormessage`

```ts
string
```

Identifies the element that provides an error message for the object.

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

`autoFocus`

```ts
boolean
```

Whether the element should receive focus on render.

`channel`

```ts
ColorChannel
```

The color channel that this field edits. If not provided, the color is edited as a hex value.

`children`

```ts
| React.ReactNode
| ((
    values: ColorFieldRenderProps & {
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
    values: ColorFieldRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`colorSpace`

```ts
ColorSpace
```

The color space that the color field operates in if a `channel` prop is provided. If no `channel` is provided, the color field always displays the color as an RGB hex value.

`defaultValue`

```ts
string | Color | null
```

The default value (uncontrolled).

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

`isWheelDisabled`

```ts
boolean
```

Enables or disables changing the value with scroll.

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
(e: React.FocusEvent<Element, Element>) => void
```

Handler that is called when the element loses focus.

`onChange`

```ts
(color: Color | null) => void
```

Handler that is called when the value changes.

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
(e: React.FocusEvent<Element, Element>) => void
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

`style`

```ts
| React.CSSProperties
| ((
    values: ColorFieldRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`validate`

```ts
(
  value: Color | null,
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
string | Color | null
```

The current value (controlled).
