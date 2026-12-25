# Wizard

`Wizard` leads a user through a process one step at a time, and lets them go back to earlier ones.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/wizard)
-   [React Aria](https://react-aria.adobe.com/Wizard)

```tsx
import { Button, Wizard, WizardPanel, WizardPanels, WizardStep, WizardStepList } from "@ui-kit.ai/components";

<Wizard defaultSelectedKey="theme">
  <WizardStepList aria-label="Get started">
    <WizardStep id="install">Install</WizardStep>
    <WizardStep id="theme">Theme</WizardStep>
    <WizardStep id="build">Build</WizardStep>
  </WizardStepList>
  <WizardPanels>
    <WizardPanel id="install">
      Add the package with npm, pnpm or Yarn.
    </WizardPanel>
    <WizardPanel id="theme">
      Import the theme, and pick your colors.
    </WizardPanel>
    <WizardPanel id="build">Copy an example, and make it your own.</WizardPanel>
  </WizardPanels>
  <div className="flex justify-between">
    <Button slot="previous" variant="secondary">
      Back
    </Button>
    <Button slot="next">Next</Button>
  </div>
</Wizard>
```

## Examples

### Forms

```tsx
import type { Key as RACKey } from "react-aria-components";

import { Button, FieldError, Form, Input, Label, TextField, Wizard, WizardPanel, WizardPanels, WizardStep, WizardStepList } from "@ui-kit.ai/components";
import { useState } from "react";

export default function WizardForms() {
  const [step, setStep] = useState<RACKey>("name");

  return (
    <Wizard onSelectionChange={setStep} selectedKey={step}>
      <WizardStepList aria-label="Create a project">
        <WizardStep id="name">Name</WizardStep>
        <WizardStep id="website">Website</WizardStep>
        <WizardStep id="done">Done</WizardStep>
      </WizardStepList>
      <WizardPanels>
        <WizardPanel id="name" shouldForceMount>
          <Form
            onSubmit={(event) => {
              event.preventDefault();
              setStep("website");
            }}
          >
            <TextField isRequired name="name">
              <Label>Name</Label>
              <Input />
              <FieldError />
            </TextField>
            <Button type="submit">Next</Button>
          </Form>
        </WizardPanel>
        <WizardPanel id="website" shouldForceMount>
          <Form
            onSubmit={(event) => {
              event.preventDefault();
              setStep("done");
            }}
          >
            <TextField isRequired name="website" type="url">
              <Label>Website</Label>
              <Input />
              <FieldError />
            </TextField>
            <Button type="submit">Next</Button>
          </Form>
        </WizardPanel>
        <WizardPanel id="done">Your project is ready.</WizardPanel>
      </WizardPanels>
    </Wizard>
  );
}
```

### Vertical

```tsx
import { Wizard, WizardPanel, WizardPanels, WizardStep, WizardStepList } from "@ui-kit.ai/components";

<Wizard defaultSelectedKey="theme" orientation="vertical">
  <WizardStepList aria-label="Get started">
    <WizardStep id="install">Install</WizardStep>
    <WizardStep id="theme">Theme</WizardStep>
    <WizardStep id="build">Build</WizardStep>
  </WizardStepList>
  <WizardPanels>
    <WizardPanel id="install">
      Add the package to your project with npm, pnpm or Yarn.
    </WizardPanel>
    <WizardPanel id="theme">
      Import the theme, and choose the colors of your brand.
    </WizardPanel>
    <WizardPanel id="build">
      Copy an example from the docs, and make it your own.
    </WizardPanel>
  </WizardPanels>
</Wizard>
```

### Steps in any order

```tsx
import { Button, Wizard, WizardPanel, WizardPanels, WizardStep, WizardStepList } from "@ui-kit.ai/components";

<Wizard allowsSelectingIncompleteSteps defaultSelectedKey="theme">
  <WizardStepList aria-label="Get started">
    <WizardStep id="install">Install</WizardStep>
    <WizardStep id="theme">Theme</WizardStep>
    <WizardStep id="build">Build</WizardStep>
  </WizardStepList>
  <WizardPanels>
    <WizardPanel id="install">
      Add the package with npm, pnpm or Yarn.
    </WizardPanel>
    <WizardPanel id="theme">
      Import the theme, and pick your colors.
    </WizardPanel>
    <WizardPanel id="build">Copy an example, and make it your own.</WizardPanel>
  </WizardPanels>
  <div className="flex justify-between">
    <Button slot="previous" variant="secondary">
      Back
    </Button>
    <Button slot="next">Next</Button>
  </div>
</Wizard>
```

## Props

### Wizard

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `allowsSelectingIncompleteSteps` | `boolean` | Whether every step that is not in `disabledKeys` is navigable at any time, rather than only the steps up to and including the one after the last completed step. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode` | The children of the component (a `WizardStepList` and optional `WizardPanels`). Buttons with `slot="previous"` and `slot="next"` move to the previous and next steps. |
| `className` | `ClassNameOrFunction<WizardRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `completedKeys` | `Iterable<Key>` | The keys of the completed steps. The application decides when a step is completed, for example, when all its fields are valid. Unless `allowsSelectingIncompleteSteps` is set, any step up to and including the step immediately following the last completed step is navigable, and the `next` button only moves to navigable steps. When omitted, the steps before the current step are considered completed. If `allowsSelectingIncompleteSteps` is set, no steps are considered completed. |
| `defaultSelectedKey` | `Key` | The initially selected step (uncontrolled). |
| `disabledKeys` | `Iterable<Key>` | The item keys that are disabled. These items cannot be selected, focused, or otherwise interacted with. |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the wizard step list is disabled. |
| `onSelectionChange` | `(key: Key) => void` | Handler called when the selected step changes. |
| `orientation` | `Orientation` | The orientation of the wizard. Default: `"horizontal"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", WizardRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `selectedKey` | `Key \| null` | The currently selected step (controlled). |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<WizardRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### WizardStepList

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `ClassNameOrFunction<WizardStepListRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", WizardStepListRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<WizardStepListRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### WizardStep

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<WizardStepRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<WizardStepRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `download` | `string \| boolean` | Causes the browser to download the linked URL. A string may be provided to suggest a file name. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download). |
| `href` | `string` | A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href). |
| `hrefLang` | `string` | Hints at the human language of the linked URL. See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang). |
| `id` | `Key` | The unique id of the step. |
| `isDisabled` | `boolean` | Whether the step is disabled. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onClick` | `(e: React.MouseEvent<FocusableElement, MouseEvent>) => void` | **Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress` provided for compatibility with other libraries. `onPress` provides additional event details for non-mouse interactions. |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `onPress` | `(e: PressEvent) => void` | Handler that is called when the press is released over the target. |
| `onPressChange` | `(isPressed: boolean) => void` | Handler that is called when the press state changes. |
| `onPressEnd` | `(e: PressEvent) => void` | Handler that is called when a press interaction ends, either over the target or when the pointer leaves the target. |
| `onPressStart` | `(e: PressEvent) => void` | Handler that is called when a press interaction starts. |
| `onPressUp` | `(e: PressEvent) => void` | Handler that is called when a press is released over the target, regardless of whether it started on the target or not. |
| `ping` | `string` | A space-separated list of URLs to ping when the link is followed. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping). |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `referrerPolicy` | `React.HTMLAttributeReferrerPolicy` | How much of the referrer to send when following the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy). |
| `rel` | `string` | The relationship between the linked resource and the current page. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel). |
| `render` | `(props: React.DetailedHTMLProps<LinkWithRequiredHref, HTMLAnchorElement> \| React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, renderProps: WizardStepRenderProps) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Note: You can check if `'href' in props` in order to tell whether to render an `<a>` element. Requirements: - You must render the expected element type (e.g. if `<a>` is expected, you cannot render a `<button>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `routerOptions` | `undefined` | Options for the configured client side router. |
| `style` | `StyleOrFunction<WizardStepRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `target` | `React.HTMLAttributeAnchorTarget` | The target window for the link. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target). |

### WizardPanels

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode \| ((item: T) => React.ReactNode)` | The contents of the collection. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `dependencies` | `readonly any[]` | Values that should invalidate the item cache when using dynamic collections. |
| `items` | `Iterable<T>` | Item objects in the collection. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", undefined>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `React.CSSProperties` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. |

### WizardPanel

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<WizardPanelRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<WizardPanelRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `id` | `Key` | The unique id of the corresponding step. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", WizardPanelRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `shouldForceMount` | `boolean` | Whether to mount the wizard panel in the DOM even when it is not currently selected. Inactive panels are inert and cannot be interacted with. They must be styled appropriately so this is clear to the user visually. Default: `false` |
| `style` | `StyleOrFunction<WizardPanelRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
