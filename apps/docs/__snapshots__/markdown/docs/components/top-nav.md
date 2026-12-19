# TopNav

`TopNav` is a bar of navigation at the top of the page, which stays in view while the page scrolls.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/top-nav)

```tsx
import { Link, LinkButton, TopNav } from "@ui-kit.ai/components";
import { GithubIcon } from "lucide-react";

<TopNav>
  <div className="flex items-center gap-6">
    <Link
      className="text-hi-contrast hover:text-lo-contrast flex items-center gap-1 font-semibold
                        transition-colors"
      href="/"
    >
      ❖ ui-kit.ai
    </Link>
    <div className="flex items-center gap-4">
      <Link
        className="text-hi-contrast hover:text-lo-contrast text-sm transition-colors"
        href="#"
      >
        Docs
      </Link>
      <Link
        className="text-hi-contrast hover:text-lo-contrast text-sm transition-colors"
        href="#"
      >
        Components
      </Link>
      <Link
        className="text-hi-contrast hover:text-lo-contrast text-sm transition-colors"
        href="#"
      >
        Theme
      </Link>
    </div>
  </div>
  <div className="flex items-center gap-2">
    <LinkButton href="#" isIcon variant="tertiary">
      {/* eslint-disable-next-line @typescript-eslint/no-deprecated */}
      <GithubIcon size={18} />
    </LinkButton>
  </div>
</TopNav>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `sticky` | `boolean` | Whether the nav stays at the top of the page as it scrolls. Default: `true` |

Also takes the standard props of its element.
