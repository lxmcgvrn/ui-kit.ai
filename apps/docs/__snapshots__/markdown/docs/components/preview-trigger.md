# PreviewTrigger

`PreviewTrigger` opens a [`Popover`](https://ui-kit.ai/docs/components/popover) when a user hovers over or focuses a [`Link`](https://ui-kit.ai/docs/components/link), to preview it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/preview-trigger)
-   [React Aria](https://react-aria.adobe.com/PreviewTrigger)

```tsx
import { Button, Link, Popover, PreviewTrigger } from "@ui-kit.ai/components";

<p>
  Every field starts with a{" "}
  <PreviewTrigger>
    <Link className="underline" href="/docs/components/label">
      Label
    </Link>
    <Popover className="w-64 p-4 text-sm">
      <p className="mb-3">
        Names a field for everyone, and focuses it when clicked.
      </p>
      <Button variant="secondary">Copy import</Button>
    </Popover>
  </PreviewTrigger>
  .
</p>
```

## Examples

### Delay

```tsx
import { Link, Popover, PreviewTrigger } from "@ui-kit.ai/components";

<PreviewTrigger closeDelay={0} delay={0}>
  <Link className="underline" href="/docs/components/label">
    Label
  </Link>
  <Popover className="p-4 text-sm">Opens and closes at once.</Popover>
</PreviewTrigger>
```

## Props

### PreviewTrigger

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The trigger and Popover that make up the preview trigger. |
| `closeDelay` | `number` | The delay time in milliseconds before the preview closes. Default: `200` |
| `defaultOpen` | `boolean` | Whether the overlay is open by default (uncontrolled). |
| `delay` | `number` | The delay time in milliseconds before the preview opens. Default: `600` |
| `isDisabled` | `boolean` | Whether the tooltip should be disabled, independent from the trigger. |
| `isOpen` | `boolean` | Whether the overlay is open by default (controlled). |
| `onOpenChange` | `(isOpen: boolean) => void` | Handler that is called when the overlay's open state changes. |
