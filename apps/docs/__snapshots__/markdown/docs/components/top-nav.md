# TopNav

`TopNav` is a bar of navigation at the top of the page, which stays in view while the page scrolls.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/top-nav)

```tsx
import { Button, Link, TopNav } from "@ui-kit.ai/components";
import { LucideSearch } from "lucide-react";

<TopNav className="w-full">
  <div className="flex items-center gap-4">
    <Link href="#">Home</Link>
    <Link href="#">Orders</Link>
    <Link href="#">Customers</Link>
  </div>
  <Button aria-label="Search" isIcon variant="tertiary">
    <LucideSearch />
  </Button>
</TopNav>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `sticky` | `boolean` | Whether the nav stays at the top of the page as it scrolls. Default: `true` |

Also takes the standard props of its [`<nav>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav) element.
