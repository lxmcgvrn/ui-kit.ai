# Heading

`Heading` titles a section of a page, as an `h1` to an `h6`, in the library's title font and type scale.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/heading)

```tsx
import { Heading } from "@ui-kit.ai/components";

<div>
  <Heading className="mb-0 truncate" level={1}>
    H1 Lorem ipsum dolor...
  </Heading>
  <Heading className="mb-0 truncate" level={2}>
    H2 Lorem ipsum dolor...
  </Heading>
  <Heading className="mb-0 truncate" level={3}>
    H3 Lorem ipsum dolor...
  </Heading>
  <Heading className="mb-0 truncate" level={4}>
    H4 Lorem ipsum dolor...
  </Heading>
  <Heading className="mb-0 truncate" level={5}>
    H5 Lorem ipsum dolor...
  </Heading>
  <Heading className="mb-0 truncate" level={6}>
    H6 Lorem ipsum dolor...
  </Heading>
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | The heading's level, from `h1` to `h6`. |

Also takes the standard props of its HTML element.
