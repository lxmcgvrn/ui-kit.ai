# Loader

`Loader` is a spinning icon that shows something is still loading, at the size of the icons near it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/loader)

```tsx
import { Loader } from "@ui-kit.ai/components";

<Loader />
```

## Examples

### Custom Color

```tsx
import { Loader } from "@ui-kit.ai/components";

<Loader className="text-lo-contrast" />
```

### Custom Size

```tsx
import { Loader } from "@ui-kit.ai/components";

<Loader className="size-20" />
```

## Props

### Loader

Takes any prop of [the `<svg>` element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg), such as `className`, `role`, `tabIndex` or `onClick`.
