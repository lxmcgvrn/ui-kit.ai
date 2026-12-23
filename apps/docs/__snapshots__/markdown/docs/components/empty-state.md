# EmptyState

`EmptyState` stands in for missing data, such as a search with no results, and says what to do.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/empty-state)

```tsx
import { IconSearchOff } from "@tabler/icons-react";
import { Button, EmptyState } from "@ui-kit.ai/components";

<EmptyState
  actions={[
    <Button key="secondary" variant="secondary">
      Clear search
    </Button>,
    <Button key="primary" variant="primary">
      Browse all
    </Button>,
  ]}
  body="Try another word, or browse them all."
  icon={<IconSearchOff />}
  title="No components found"
/>
```

## Props

### EmptyState

| Prop | Type | Description |
| --- | --- | --- |
| `title` (required) | `string` | The heading, shown as an `h2`. |
| `actions` | `ActionNodes` | Up to two actions, such as buttons, shown below the text. |
| `body` | `React.ReactNode` | More detail, shown below the title. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `icon` | `React.JSX.Element` | The icon shown above the title. Default: `<IconInfoCircle />` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
