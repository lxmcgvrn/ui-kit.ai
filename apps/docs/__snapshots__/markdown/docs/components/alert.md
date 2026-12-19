# Alert

`Alert` shows a brief message, with an icon and any actions, which screen readers announce.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/alert)

```tsx
import { Alert } from "@ui-kit.ai/components";
import { LucideInfo } from "lucide-react";

<Alert
  icon={<LucideInfo />}
  text="You do not have any active subscriptions."
/>
```

## Examples

### Intent: Error

```tsx
import { Alert } from "@ui-kit.ai/components";
import { LucideInfo } from "lucide-react";

<Alert
  icon={<LucideInfo />}
  intent="error"
  text="You do not have any active subscriptions."
/>
```

### Intent: Success

```tsx
import { Alert } from "@ui-kit.ai/components";
import { LucideInfo } from "lucide-react";

<Alert
  icon={<LucideInfo />}
  intent="success"
  text="You do not have any active subscriptions."
/>
```

### Intent: Warning

```tsx
import { Alert } from "@ui-kit.ai/components";
import { LucideInfo } from "lucide-react";

<Alert
  icon={<LucideInfo />}
  intent="warning"
  text="You do not have any active subscriptions."
/>
```

### Default

```tsx
import { Alert, Button } from "@ui-kit.ai/components";
import { LucideInfo } from "lucide-react";

<Alert
  actions={[
    <Button key="secondary" variant="secondary">
      Secondary
    </Button>,
    <Button key="primary" variant="primary">
      Primary
    </Button>,
  ]}
  icon={<LucideInfo />}
  text="You do not have any active subscriptions."
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `text` (required) | `string` | The message. |
| `actions` | `ActionNodes` | Up to two actions, such as buttons, shown at the end of the alert. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `icon` | `React.JSX.Element` | The icon shown before the text. Default: `<LucideInfo />` |
| `intent` | `Intent` | The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color. |
