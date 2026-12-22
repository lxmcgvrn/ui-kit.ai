# Chat

`Chat` shows a conversation as a list of messages, with ours on the right and theirs on the left.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/chat)

```tsx
import { Chat, ChatMessage } from "@ui-kit.ai/components";

<Chat>
  <ChatMessage content="Hello" id="msg-1" origin="us" />
  <ChatMessage content="Hi, how can I help?" id="msg-2" origin="them" />
</Chat>
```

## Props

### Chat

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `React.ReactNode` | The messages, as `ChatMessage` elements. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |

### ChatMessage

| Prop | Type | Description |
| --- | --- | --- |
| `content` (required) | `string` | The message, as Markdown. |
| `id` (required) | `string` | A unique id for the message. |
| `origin` (required) | `ChatOrigin` | Who sent the message. Messages from `us` are shown on the right, in a bubble. |
| `className` | `string` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. |
| `ref` | `React.ForwardedRef<HTMLElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
