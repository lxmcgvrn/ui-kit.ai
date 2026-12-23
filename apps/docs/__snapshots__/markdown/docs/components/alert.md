# Alert

`Alert` shows a brief message, with an icon and any actions, which screen readers announce.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/alert)

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert icon={<IconInfoCircle />} text="Version 2.0 is available." />
```

## Examples

### Intent: Error

```tsx
import { IconAlertCircle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconAlertCircle />}
  intent="error"
  text="Your package could not be published."
/>
```

### Intent: Success

```tsx
import { IconCircleCheck } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconCircleCheck />}
  intent="success"
  text="Your package is published."
/>
```

### Intent: Warning

```tsx
import { IconAlertTriangle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconAlertTriangle />}
  intent="warning"
  text="This package is deprecated."
/>
```

### Default

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert, Button } from "@ui-kit.ai/components";

<Alert
  actions={[
    <Button key="secondary" variant="secondary">
      Dismiss
    </Button>,
    <Button key="primary" variant="primary">
      Update
    </Button>,
  ]}
  icon={<IconInfoCircle />}
  text="Version 2.0 is out."
/>
```

## Props

### Alert

| Prop | Type | Description |
| --- | --- | --- |
| `text` (required) | `string` | The message. |
| `actions` | `ActionNodes` | Up to two actions, such as buttons, shown at the end of the alert. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `icon` | `React.JSX.Element` | The icon shown before the text. Default: `<IconInfoCircle />` |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
