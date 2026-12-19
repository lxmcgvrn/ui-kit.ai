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
import { Button, Kbd, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";
import { LucidePlus } from "lucide-react";

<TooltipTrigger>
  <Button aria-label="Create" isIcon>
    <LucidePlus />
  </Button>
  <Tooltip defaultOpen isOpen placement="right">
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

Takes the standard props of its [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) element.
