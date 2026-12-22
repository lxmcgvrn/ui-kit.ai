# Select

`Select` lets a user choose one option from a list, which opens in a [`Popover`](https://ui-kit.ai/docs/components/popover) when they press it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/select)
-   [React Aria](https://react-aria.adobe.com/Select)

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { Description, Label, Select, SelectButton } from "@ui-kit.ai/components";

<Select
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
    { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
  ]}
>
  <Label>This is a label for a field</Label>
  <SelectButton />
  <Description>This is a description for a field</Description>
</Select>
```

## Examples

### Disabled keys

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { Description, Label, Select, SelectButton } from "@ui-kit.ai/components";

<Select
  disabledKeys={["carrot", "spinach"]}
  items={[
    {
      id: "fruits",
      items: [
        { icon: <IconBanana />, id: "banana", textValue: "Banana" },
        { icon: <IconApple />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
>
  <Label>This is a label for a field</Label>
  <SelectButton />
  <Description>This is a description for a field</Description>
</Select>
```

### Borderless

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { Description, Label, Select, SelectButton } from "@ui-kit.ai/components";

<Select
  items={[
    {
      id: "fruits",
      items: [
        { icon: <IconBanana />, id: "banana", textValue: "Banana" },
        { icon: <IconApple />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
>
  <Label>This is a label for a field</Label>
  <SelectButton />
  <Description>This is a description for a field</Description>
</Select>
```

### Disabled

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { Description, Label, Select, SelectButton } from "@ui-kit.ai/components";

<Select
  isDisabled
  items={[
    {
      id: "fruits",
      items: [
        { icon: <IconBanana />, id: "banana", textValue: "Banana" },
        { icon: <IconApple />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
>
  <Label>This is a label for a field</Label>
  <SelectButton />
  <Description>This is a description for a field</Description>
</Select>
```

### Invalid

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf } from "@tabler/icons-react";
import { Description, Label, Select, SelectButton } from "@ui-kit.ai/components";

<Select
  isInvalid
  items={[
    {
      id: "fruits",
      items: [
        { icon: <IconBanana />, id: "banana", textValue: "Banana" },
        { icon: <IconApple />, id: "apple", textValue: "Apple" },
      ],
      textValue: "Fruits",
    },
    {
      id: "vegetables",
      items: [
        { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
        { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
      ],
      textValue: "Vegetables",
    },
  ]}
>
  <Label>This is a label for a field</Label>
  <SelectButton />
  <Description>This is a description for a field</Description>
</Select>
```

### With React Hook Form

See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, FieldError, Form, Label, Select, SelectButton } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function SelectWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { license: null | string }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { license: null as null | string },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="license"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <Select
            isInvalid={fieldState.invalid}
            isRequired
            items={[
              { id: "mit", textValue: "MIT" },
              { id: "apache-2.0", textValue: "Apache 2.0" },
              { id: "isc", textValue: "ISC" },
            ]}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>License</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <SelectButton ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </Select>
        )}
        rules={{ required: "Choose a license" }}
      />
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With TanStack Form

See [TanStack Form's docs](https://tanstack.com/form/latest/docs/framework/react/guides/ui-libraries) for more.

```tsx
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { Button, FieldError, Form, Label, Select, SelectButton } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function SelectWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { license: null | string }) => void;
}) {
  const control = useRef<HTMLButtonElement>(null);
  const form = useForm({
    defaultValues: { license: null as null | string },
    onSubmit: ({ value }) => onSubmit?.(value),
    // TanStack Form doesn't move focus, so focus the control when a submit fails.
    onSubmitInvalid: () => control.current?.focus(),
    validationLogic: revalidateLogic(),
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
      validationBehavior="aria"
    >
      <form.Field
        name="license"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Choose a license",
        }}
      >
        {(field) => (
          <Select
            isInvalid={!field.state.meta.isValid}
            isRequired
            items={[
              { id: "mit", textValue: "MIT" },
              { id: "apache-2.0", textValue: "Apache 2.0" },
              { id: "isc", textValue: "ISC" },
            ]}
            name={field.name}
            onBlur={field.handleBlur}
            onChange={(key) => field.handleChange(key?.toString() ?? null)}
            value={field.state.value}
          >
            <Label>License</Label>
            <SelectButton ref={control} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </Select>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With Conform

See [Conform's docs](https://conform.guide/integration/ui-libraries) for more.

```tsx
import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { Button, FieldError, Form, Label, Select, SelectButton } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({ license: v.string("Choose a license") }),
);

export default function SelectWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { license: string }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLButtonElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.license.name} ref={register} />
      <Select
        isInvalid={!fields.license.valid}
        isRequired
        items={[
          { id: "mit", textValue: "MIT" },
          { id: "apache-2.0", textValue: "Apache 2.0" },
          { id: "isc", textValue: "ISC" },
        ]}
        onBlur={blur}
        onChange={(key) => change(key?.toString() ?? null)}
        value={value ?? null}
      >
        <Label>License</Label>
        <SelectButton ref={control} />
        <FieldError>{fields.license.errors}</FieldError>
      </Select>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With Formisch

See [Formisch's docs](https://formisch.dev/react/guides/react-aria/) for more.

```tsx
import type { Ref } from "react";

import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, FieldError, Form, Label, Select, SelectButton } from "@ui-kit.ai/components";
import * as v from "valibot";

// Formisch starts a string field at '', which v.string() accepts, so check that it isn't empty.
const schema = v.object({
  license: v.pipe(v.string(), v.nonEmpty("Choose a license")),
});

export default function SelectWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { license: string }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["license"]}>
        {(field) => (
          <Select
            isInvalid={field.errors !== null}
            isRequired
            items={[
              { id: "mit", textValue: "MIT" },
              { id: "apache-2.0", textValue: "Apache 2.0" },
              { id: "isc", textValue: "ISC" },
            ]}
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={(key) => field.onChange(key?.toString() ?? "")}
            onFocus={field.props.onFocus}
            value={field.input}
          >
            <Label>License</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            {/* Its type expects a form control, but Formisch only focuses it, so a button works. */}
            <SelectButton ref={field.props.ref as Ref<HTMLButtonElement>} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </Select>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
```

### With Formik

See [Formik's docs](https://formik.org/docs/api/useFormik) for more.

```tsx
import { Button, FieldError, Form, Label, Select, SelectButton } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function SelectWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { license: null | string }) => void;
}) {
  const control = useRef<HTMLButtonElement>(null);
  const formik = useFormik({
    initialValues: { license: null as null | string },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("license");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).license !== undefined)
          control.current?.focus();
      }}
      validationBehavior="aria"
    >
      <Select
        isInvalid={touched && error !== undefined}
        isRequired
        items={[
          { id: "mit", textValue: "MIT" },
          { id: "apache-2.0", textValue: "Apache 2.0" },
          { id: "isc", textValue: "ISC" },
        ]}
        name="license"
        onChange={(value) => formik.setFieldValue("license", value)}
        value={formik.values.license}
      >
        <Label>License</Label>
        <SelectButton ref={control} />
        <FieldError>{error}</FieldError>
      </Select>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validate(values: { license: null | string }) {
  return values.license !== null ? {} : { license: "Choose a license" };
}
```

## Props

### Select

| Prop | Type | Description |
| --- | --- | --- |
| `allowsEmptyCollection` | `boolean` | Whether the select should be allowed to be open when the collection is empty. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoComplete` | `string` | Describes the type of autocomplete functionality the input should provide if any. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefautocomplete). |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<SelectRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. Default: `SelectButton` |
| `className` | `ClassNameOrFunction<SelectRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultOpen` | `boolean` | Sets the default open state of the menu. |
| `defaultValue` | `Key \| null` | The default value (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isOpen` | `boolean` | Sets the open state of the menu. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `name` | `string` | The name of the input, used when submitting an HTML form. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: Key \| null) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onOpenChange` | `(isOpen: boolean) => void` | Method that is called when the open state of the menu changes. |
| `placeholder` | `string` | Temporary text that occupies the select when it is empty. Default: `'Select an item' (localized)` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", SelectRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectionMode` | `"single"` | Whether single or multiple selection is enabled. Default: `"single"` |
| `shouldCloseOnSelect` | `boolean` | Whether the Select should close when an item is selected. Defaults to true if selectionMode is single, false otherwise. |
| `showCheckmarkOnSelected` | `boolean` | Whether to show a checkmark next to the selected options. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<SelectRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: Key) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `Key \| null` | The current value (controlled). |

Also takes the standard props of its element.

### SelectButton

| Prop | Type | Description |
| --- | --- | --- |
| `aria-controls` | `string` | Identifies the element (or elements) whose contents or presence are controlled by the current element. |
| `aria-current` | `"date" \| "false" \| "location" \| "page" \| "step" \| "time" \| "true" \| boolean` | Indicates whether this element represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-disabled` | `"false" \| "true" \| boolean` | Indicates whether the element is disabled to users of assistive technology. |
| `aria-expanded` | `"false" \| "true" \| boolean` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-haspopup` | `"dialog" \| "false" \| "grid" \| "listbox" \| "menu" \| "tree" \| "true" \| boolean` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `aria-pressed` | `"false" \| "mixed" \| "true" \| boolean` | Indicates the current "pressed" state of toggle buttons. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ButtonRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `excludeFromTabOrder` | `boolean` | Whether to exclude the element from the sequential tab order. If true, the element will not be focusable via the keyboard by tabbing. This should be avoided except in rare scenarios where an alternative means of accessing the element or its functionality via the keyboard is available. |
| `form` | `string` | The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form). |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. |
| `formEncType` | `string` | Indicates how to encode the form data that is submitted. |
| `formMethod` | `string` | Indicates the HTTP method used to submit the form. |
| `formNoValidate` | `boolean` | Indicates that the form is not to be validated when it is submitted. |
| `formTarget` | `string` | Overrides the target attribute of the button's form owner. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `isDisabled` | `boolean` | Whether the button is disabled. |
| `isPending` | `boolean` | Whether the button is in a pending state. This disables press and hover events while retaining focusability, and announces the pending state to screen readers. |
| `name` | `string` | Submitted as a pair with the button's value as part of the form data. |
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
| `preventFocusOnPress` | `boolean` | Whether to prevent focus from moving to the button when pressing it. Caution, this can make the button inaccessible and should only be used when alternative keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's increment/decrement control. |
| `ref` | `React.ForwardedRef<HTMLButtonElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"button", ButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. Default: `<IconSelector aria-hidden />` |
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `type` | `"button" \| "reset" \| "submit"` | The behavior of the button when used in an HTML form. Default: `"button"` |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |

Also takes the standard props of its element.
