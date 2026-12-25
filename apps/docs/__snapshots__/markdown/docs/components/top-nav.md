# TopNav

`TopNav` is a bar of navigation at the top of the page, which stays in view while the page scrolls.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/top-nav)

```tsx
import { IconBrandGithub } from "@tabler/icons-react";
import { Link, LinkButton, TopNav } from "@ui-kit.ai/components";

<TopNav>
  <div className="flex items-center gap-4">
    <Link href="#">Docs</Link>
    <Link href="#">Components</Link>
    <Link href="#">Theme</Link>
  </div>
  <LinkButton aria-label="GitHub" href="#" isIcon variant="tertiary">
    <IconBrandGithub />
  </LinkButton>
</TopNav>
```

## Props

### TopNav

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `React.ReactNode` | The bar's content, such as a logo and links. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `sticky` | `boolean` | Whether the nav stays at the top of the page as it scrolls. Default: `true` |
