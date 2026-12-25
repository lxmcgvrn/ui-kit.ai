# Kbd

`Kbd` shows a keyboard shortcut as a row of keys, such as the one that opens a search dialog.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/kbd)

```tsx
import { Kbd } from "@ui-kit.ai/components";

<Kbd>⌘K</Kbd>
```

## Examples

### In a button

```tsx
import { Button, Kbd } from "@ui-kit.ai/components";

<Button slotRight={<Kbd>C</Kbd>}>Create</Button>
```

### In a tooltip

```tsx
import { IconPlus } from "@tabler/icons-react";
import { Button, Kbd, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

<TooltipTrigger>
  <Button aria-label="Create" isIcon>
    <IconPlus />
  </Button>
  <Tooltip>
    Create
    <Kbd>C</Kbd>
  </Tooltip>
</TooltipTrigger>
```

### Key Combination

```tsx
import { Kbd } from "@ui-kit.ai/components";

<Kbd>⌥⇧⌘K</Kbd>
```

## Props

### Kbd

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The keys to show, such as `⌘K`. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
