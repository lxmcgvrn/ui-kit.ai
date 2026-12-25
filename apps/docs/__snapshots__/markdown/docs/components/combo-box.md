# ComboBox

`ComboBox` lets a user filter a list of options by typing in its input, then select one of the matches.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/combo-box)
-   [React Aria](https://react-aria.adobe.com/ComboBox)

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf, IconSearch } from "@tabler/icons-react";
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Description, Label } from "@ui-kit.ai/components";

<ComboBox
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCarrot />, id: "carrot", textValue: "Carrot" },
    { icon: <IconLeaf />, id: "spinach", textValue: "Spinach" },
  ]}
>
  <Label>Favorite food</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput icon={<IconSearch />} placeholder="Type to search..." />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <Description>You can change this at any time.</Description>
</ComboBox>
```

## Examples

### With disabled keys

```tsx
import { IconApple, IconBanana, IconCherry, IconSearch } from "@tabler/icons-react";
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Label } from "@ui-kit.ai/components";

<ComboBox
  disabledKeys={["banana"]}
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCherry />, id: "cherry", textValue: "Cherry" },
  ]}
>
  <Label>Favorite fruit</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput icon={<IconSearch />} placeholder="Type to search..." />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
</ComboBox>
```

### Borderless

```tsx
import { IconApple, IconBanana, IconSearch } from "@tabler/icons-react";
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Label } from "@ui-kit.ai/components";

<ComboBox
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
  ]}
>
  <Label>Favorite fruit</Label>
  <ComboBoxFieldGroup isBorderless>
    <ComboBoxInput icon={<IconSearch />} placeholder="Type to search..." />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
</ComboBox>
```

### Disabled

```tsx
import { IconApple, IconBanana, IconCherry, IconSearch } from "@tabler/icons-react";
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Label } from "@ui-kit.ai/components";

<ComboBox
  isDisabled
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCherry />, id: "cherry", textValue: "Cherry" },
  ]}
>
  <Label>Favorite fruit</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput icon={<IconSearch />} placeholder="Type to search..." />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
</ComboBox>
```

### Invalid

```tsx
import { IconApple, IconBanana, IconCherry, IconSearch } from "@tabler/icons-react";
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Label } from "@ui-kit.ai/components";

<ComboBox
  isInvalid
  items={[
    { icon: <IconApple />, id: "apple", textValue: "Apple" },
    { icon: <IconBanana />, id: "banana", textValue: "Banana" },
    { icon: <IconCherry />, id: "cherry", textValue: "Cherry" },
  ]}
>
  <Label>Favorite fruit</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput icon={<IconSearch />} placeholder="Type to search..." />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
</ComboBox>
```

### Sections

```tsx
import { IconApple, IconBanana, IconCarrot, IconLeaf, IconSearch } from "@tabler/icons-react";
import { ComboBox, ComboBoxButton, ComboBoxClearButton, ComboBoxFieldGroup, ComboBoxInput, Label } from "@ui-kit.ai/components";

<ComboBox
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
  <Label>Favorite food</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput icon={<IconSearch />} placeholder="Type to search..." />
    <ComboBoxClearButton />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
</ComboBox>
```

### Several options

```tsx
import { ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, ComboBoxValue, Label } from "@ui-kit.ai/components";

<ComboBox
  defaultValue={["bug", "docs"]}
  items={[
    { id: "bug", textValue: "Bug" },
    { id: "docs", textValue: "Docs" },
    { id: "design", textValue: "Design" },
    { id: "tests", textValue: "Tests" },
  ]}
  selectionMode="multiple"
>
  <Label>Labels</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput placeholder="Type to search..." />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <ComboBoxValue placeholder="No labels" />
</ComboBox>
```

### Several options, with tags

```tsx
import { ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, ComboBoxValue, Label, TagGroup, TagList, TagListItem } from "@ui-kit.ai/components";

<ComboBox
  defaultValue={["bug", "docs"]}
  items={[
    { id: "bug", textValue: "Bug" },
    { id: "docs", textValue: "Docs" },
    { id: "design", textValue: "Design" },
    { id: "tests", textValue: "Tests" },
  ]}
  selectionMode="multiple"
>
  <Label>Labels</Label>
  <ComboBoxFieldGroup>
    <ComboBoxInput placeholder="Type to search..." />
    <ComboBoxButton />
  </ComboBoxFieldGroup>
  <ComboBoxValue>
    {({ state }) => (
      <TagGroup
        aria-label="Selected labels"
        onRemove={(removed) => {
          state.setValue(
            state.selectedItems
              .map((item) => item.key)
              .filter((key) => !removed.has(key)),
          );
        }}
      >
        <TagList items={state.selectedItems}>
          {(item) => <TagListItem id={item.key}>{item.textValue}</TagListItem>}
        </TagList>
      </TagGroup>
    )}
  </ComboBoxValue>
</ComboBox>
```

### With React Hook Form

See [React Hook Form's docs](https://react-hook-form.com/get-started#IntegratingwithUIlibraries) for more.

```tsx
import { Button, ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function ComboBoxWithReactHookForm({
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
          <ComboBox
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
            <ComboBoxFieldGroup>
              <ComboBoxInput ref={ref} />
              <ComboBoxButton />
            </ComboBoxFieldGroup>
            <FieldError>{fieldState.error?.message}</FieldError>
          </ComboBox>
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
import { Button, ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useRef } from "react";

export default function ComboBoxWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { license: null | string }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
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
          <ComboBox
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
            <ComboBoxFieldGroup>
              <ComboBoxInput ref={control} />
              <ComboBoxButton />
            </ComboBoxFieldGroup>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </ComboBox>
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
import { Button, ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({ license: v.string("Choose a license") }),
);

export default function ComboBoxWithConform({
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
  const control = useRef<HTMLInputElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.license.name} ref={register} />
      <ComboBox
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
        <ComboBoxFieldGroup>
          <ComboBoxInput ref={control} />
          <ComboBoxButton />
        </ComboBoxFieldGroup>
        <FieldError>{fields.license.errors}</FieldError>
      </ComboBox>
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
import { Field, handleSubmit, useForm } from "@formisch/react";
import { Button, ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import * as v from "valibot";

// Formisch starts a string field at '', which v.string() accepts, so check that it isn't empty.
const schema = v.object({
  license: v.pipe(v.string(), v.nonEmpty("Choose a license")),
});

export default function ComboBoxWithFormisch({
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
          <ComboBox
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
            <ComboBoxFieldGroup>
              <ComboBoxInput ref={field.props.ref} />
              <ComboBoxButton />
            </ComboBoxFieldGroup>
            <FieldError>{field.errors?.[0]}</FieldError>
          </ComboBox>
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
import { Button, ComboBox, ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput, FieldError, Form, Label } from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function ComboBoxWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { license: null | string }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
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
        if (validate(formik.values).license !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <ComboBox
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
        <ComboBoxFieldGroup>
          <ComboBoxInput ref={control} />
          <ComboBoxButton />
        </ComboBoxFieldGroup>
        <FieldError>{error}</FieldError>
      </ComboBox>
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

### ComboBox

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `allowsCustomValue` | `boolean` | Whether the ComboBox allows a non-item matching input value to be set. |
| `allowsEmptyCollection` | `boolean` | Whether the combo box allows the menu to be open when the collection is empty. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<ComboBoxRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ComboBoxRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultFilter` | `(textValue: string, inputValue: string) => boolean` | The filter function used to determine if an option should be included in the combo box list. By default, a language-sensitive "contains" filter from `useFilter` is used. |
| `defaultInputValue` | `string` | The default value of the ComboBox input (uncontrolled). |
| `defaultItems` | `Iterable<T>` | The list of ComboBox items (uncontrolled). |
| `defaultValue` | `ValueType<M>` | The default value (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `formValue` | `"key" \| "text"` | Whether the text or key of the selected item is submitted as part of an HTML form. When `allowsCustomValue` is `true`, this option does not apply and the text is always submitted. Default: `"key"` |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `inputValue` | `string` | The value of the ComboBox input (controlled). |
| `isDisabled` | `boolean` | Whether the input is disabled. |
| `isInvalid` | `boolean` | Whether the input value is invalid. |
| `isReadOnly` | `boolean` | Whether the input can be selected but not changed by the user. |
| `isRequired` | `boolean` | Whether user input is required on the input before form submission. |
| `items` | `Iterable<T>` | The list of ComboBox items (controlled). |
| `menuTrigger` | `MenuTriggerAction` | The interaction required to display the ComboBox menu. Default: `"input"` |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onBlur` | `(e: React.FocusEvent<HTMLInputElement, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: ChangeValueType<M>) => void` | Handler that is called when the value changes. |
| `onFocus` | `(e: React.FocusEvent<HTMLInputElement, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onInputChange` | `(value: string) => void` | Handler that is called when the ComboBox input value changes. |
| `onKeyDown` | `(e: KeyboardEvent) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: KeyboardEvent) => void` | Handler that is called when a key is released. |
| `onOpenChange` | `(isOpen: boolean, menuTrigger?: MenuTriggerAction \| undefined) => void` | Method that is called when the open state of the menu changes. Returns the new open state and the action that caused the opening of the menu. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ComboBoxRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `renderEmptyState` | `(props: ListBoxRenderProps) => React.ReactNode` | Provides content to display when there are no items in the list. |
| `selectionMode` | `M` | Whether single or multiple selection is enabled. Default: `"single"` |
| `shouldFocusWrap` | `boolean` | Whether keyboard navigation is circular. |
| `showCheckmarkOnSelected` | `boolean` | Whether to show a checkmark next to the selected options. Default: `true` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ComboBoxRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `validate` | `(value: ComboBoxValidationValue<M>) => true \| ValidationError \| null \| undefined` | A function that returns an error message if a given value is invalid. Validation errors are displayed to the user when the form is submitted if `validationBehavior="native"`. For realtime validation, use the `isInvalid` prop instead. |
| `validationBehavior` | `"aria" \| "native"` | Whether to use native HTML form validation to prevent form submission when the value is missing or invalid, or mark the field as required or invalid via ARIA. Default: `"native"` |
| `value` | `ValueType<M>` | The current value (controlled). |

### ComboBoxButton

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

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
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `form` | `string` | The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form). |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. |
| `formEncType` | `string` | Indicates how to encode the form data that is submitted. |
| `formMethod` | `string` | Indicates the HTTP method used to submit the form. |
| `formNoValidate` | `boolean` | Indicates that the form is not to be validated when it is submitted. |
| `formTarget` | `string` | Overrides the target attribute of the button's form owner. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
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
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `preventFocusOnPress` | `boolean` | Whether to prevent focus from moving to the button when pressing it. Caution, this can make the button inaccessible and should only be used when alternative keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's increment/decrement control. |
| `ref` | `React.ForwardedRef<HTMLButtonElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"button", ButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. |
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `type` | `"button" \| "reset" \| "submit"` | The behavior of the button when used in an HTML form. Default: `"button"` |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |

### ComboBoxClearButton

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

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
| `className` | `ClassNameOrFunction<ButtonRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `form` | `string` | The `<form>` element to associate the button with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#form). |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | The URL that processes the information submitted by the button. Overrides the action attribute of the button's form owner. |
| `formEncType` | `string` | Indicates how to encode the form data that is submitted. |
| `formMethod` | `string` | Indicates the HTTP method used to submit the form. |
| `formNoValidate` | `boolean` | Indicates that the form is not to be validated when it is submitted. |
| `formTarget` | `string` | Overrides the target attribute of the button's form owner. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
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
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `preventFocusOnPress` | `boolean` | Whether to prevent focus from moving to the button when pressing it. Caution, this can make the button inaccessible and should only be used when alternative keyboard interaction is provided, such as ComboBox's MenuTrigger or a NumberField's increment/decrement control. |
| `ref` | `React.ForwardedRef<HTMLButtonElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"button", ButtonRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slotLeft` | `React.JSX.Element` | A decorative element, such as an icon, before the content, with less padding on that side. |
| `slotRight` | `React.JSX.Element` | A decorative element, such as an icon, after the content, with less padding on that side. |
| `style` | `StyleOrFunction<ButtonRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `type` | `"button" \| "reset" \| "submit"` | The behavior of the button when used in an HTML form. Default: `"button"` |
| `value` | `string` | The value associated with the button's name when it's submitted with the form data. |

### ComboBoxFieldGroup

Takes any prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `role` or `onClick`, and these of its own:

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

### ComboBoxInput

Takes any prop of [the `<input>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `className` | `ClassNameOrFunction<InputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `icon` | `React.ReactNode` | An icon shown at the start of the input. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `placeholder` | `string` | Temporary text that occupies the text input when it is empty. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/placeholder). |
| `ref` | `React.ForwardedRef<HTMLInputElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"input", InputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<InputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### ComboBoxValue

Takes any prop of [the `<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div), such as `role` or `onClick`, and these of its own:

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<ComboBoxValueRenderProps<T>>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ComboBoxValueRenderProps<T>>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `placeholder` | `React.ReactNode` | A value to display when no items are selected. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ComboBoxValueRenderProps<T>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<ComboBoxValueRenderProps<T>>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
