# Alert

`Alert` shows a brief message, with an icon and any actions, which screen readers announce.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/alert)

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconInfoCircle />}
  text="You do not have any active subscriptions."
/>
```

## Examples

### Intent: Error

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconInfoCircle />}
  intent="error"
  text="You do not have any active subscriptions."
/>
```

### Intent: Success

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconInfoCircle />}
  intent="success"
  text="You do not have any active subscriptions."
/>
```

### Intent: Warning

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert } from "@ui-kit.ai/components";

<Alert
  icon={<IconInfoCircle />}
  intent="warning"
  text="You do not have any active subscriptions."
/>
```

### Default

```tsx
import { IconInfoCircle } from "@tabler/icons-react";
import { Alert, Button } from "@ui-kit.ai/components";

<Alert
  actions={[
    <Button key="secondary" variant="secondary">
      Secondary
    </Button>,
    <Button key="primary" variant="primary">
      Primary
    </Button>,
  ]}
  icon={<IconInfoCircle />}
  text="You do not have any active subscriptions."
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
