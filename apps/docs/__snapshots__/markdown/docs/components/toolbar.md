# Toolbar

`Toolbar` groups controls in a row or a column, and moves between them with the arrow keys.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/toolbar)
-   [React Aria](https://react-aria.adobe.com/Toolbar)

```tsx
import { IconArrowBackUp, IconArrowForwardUp, IconLayoutAlignCenter, IconLayoutAlignCenterFilled, IconLayoutAlignLeft, IconLayoutAlignLeftFilled, IconLayoutAlignRight, IconLayoutAlignRightFilled } from "@tabler/icons-react";
import { AnimatedIcon, Button, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@ui-kit.ai/components";

<Toolbar aria-label="Drawing">
  <ToggleButtonGroup aria-label="Alignment" defaultSelectedKeys={["left"]}>
    <ToggleButton aria-label="Left" id="left" isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? <IconLayoutAlignLeftFilled /> : <IconLayoutAlignLeft />}
        </AnimatedIcon>
      )}
    </ToggleButton>
    <ToggleButton aria-label="Center" id="center" isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? (
            <IconLayoutAlignCenterFilled />
          ) : (
            <IconLayoutAlignCenter />
          )}
        </AnimatedIcon>
      )}
    </ToggleButton>
    <ToggleButton aria-label="Right" id="right" isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? (
            <IconLayoutAlignRightFilled />
          ) : (
            <IconLayoutAlignRight />
          )}
        </AnimatedIcon>
      )}
    </ToggleButton>
  </ToggleButtonGroup>
  <Separator />
  <Button aria-label="Undo" isIcon variant="tertiary">
    <IconArrowBackUp aria-hidden />
  </Button>
  <Button aria-label="Redo" isIcon variant="tertiary">
    <IconArrowForwardUp aria-hidden />
  </Button>
</Toolbar>
```

## Examples

### Vertical

```tsx
import { IconArrowBackUp, IconArrowForwardUp, IconLayoutAlignCenter, IconLayoutAlignCenterFilled, IconLayoutAlignLeft, IconLayoutAlignLeftFilled, IconLayoutAlignRight, IconLayoutAlignRightFilled } from "@tabler/icons-react";
import { AnimatedIcon, Button, Separator, ToggleButton, ToggleButtonGroup, Toolbar } from "@ui-kit.ai/components";

<Toolbar aria-label="Drawing" orientation="vertical">
  <ToggleButtonGroup aria-label="Alignment" defaultSelectedKeys={["left"]}>
    <ToggleButton aria-label="Left" id="left" isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? <IconLayoutAlignLeftFilled /> : <IconLayoutAlignLeft />}
        </AnimatedIcon>
      )}
    </ToggleButton>
    <ToggleButton aria-label="Center" id="center" isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? (
            <IconLayoutAlignCenterFilled />
          ) : (
            <IconLayoutAlignCenter />
          )}
        </AnimatedIcon>
      )}
    </ToggleButton>
    <ToggleButton aria-label="Right" id="right" isIcon>
      {({ isSelected }) => (
        <AnimatedIcon aria-hidden>
          {isSelected ? (
            <IconLayoutAlignRightFilled />
          ) : (
            <IconLayoutAlignRight />
          )}
        </AnimatedIcon>
      )}
    </ToggleButton>
  </ToggleButtonGroup>
  <Separator />
  <Button aria-label="Undo" isIcon variant="tertiary">
    <IconArrowBackUp aria-hidden />
  </Button>
  <Button aria-label="Redo" isIcon variant="tertiary">
    <IconArrowForwardUp aria-hidden />
  </Button>
</Toolbar>
```

## Props

### Toolbar

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<ToolbarRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ToolbarRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `orientation` | `Orientation` | The orientation of the entire toolbar. Default: `"horizontal"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ToolbarRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ToolbarRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
