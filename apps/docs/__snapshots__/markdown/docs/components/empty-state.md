# EmptyState

`EmptyState` stands in for missing data, such as a search with no results, and says what to do.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/empty-state)

```tsx
import { Button, EmptyState } from "@ui-kit.ai/components";
import { LucideSearchX } from "lucide-react";

<EmptyState
  actions={[
    <Button key="secondary" variant="secondary">
      Learn more
    </Button>,
    <Button key="primary" variant="primary">
      Create invoice
    </Button>,
  ]}
  body="They appear here once you send one."
  icon={<LucideSearchX />}
  title="No invoices yet"
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `title` (required) | `string` | The heading, shown as an `h2`. |
| `actions` | `ActionNodes` | Up to two actions, such as buttons, shown below the text. |
| `body` | `React.ReactNode` | More detail, shown below the title. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `icon` | `React.JSX.Element` | The icon shown above the title. Default: `<LucideInfo />` |
