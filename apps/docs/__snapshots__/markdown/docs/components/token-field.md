# TokenField

`TokenField` lets a user write text with tokens in it, such as the people that a comment mentions.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/token-field)
-   [React Aria](https://react-aria.adobe.com/TokenField)

```tsx
import { Label, Token, TokenField, TokenFieldValue, TokenInput } from "@ui-kit.ai/components";

const comment = new TokenFieldValue([
  { text: "Thanks ", type: "text" },
  { text: "@Maya", type: "token" },
  { text: ", this fixes it.", type: "text" },
]);

<TokenField defaultValue={comment}>
  <Label>Comment</Label>
  <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
</TokenField>
```

## Examples

### Mentions

```tsx
import { Autocomplete, Label, Menu, Popover, Token, TokenField, TokenFieldValue, TokenInput } from "@ui-kit.ai/components";
import { useRef, useState } from "react";

const PEOPLE = ["Ada", "Ben", "Maya", "Noah"];

export default function TokenFieldMentions() {
  const inputRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(
    new TokenFieldValue([{ text: "Thanks @", type: "text" }]),
  );

  const caret = value.caretPosition;
  const start = value.findText(
    caret,
    TokenFieldValue.Direction.Backward,
    /(?<=^|\s)@/,
  );
  const query =
    start === null
      ? null
      : value.slice(start, caret).toString().slice(1).toLowerCase();
  const people = PEOPLE.filter(
    (name) => query !== null && name.toLowerCase().startsWith(query),
  );

  const onAction = (name: string) => {
    if (start === null) {
      return;
    }
    setValue(
      value.replaceRangeWithSegments(start, caret, [
        { text: `@${name}`, type: "token" },
        { text: " ", type: "text" },
      ]),
    );
  };

  return (
    <Autocomplete filter={() => true}>
      <TokenField onChange={setValue} value={value}>
        <Label>Comment</Label>
        <TokenInput ref={inputRef}>
          {(token) => <Token>{token.text}</Token>}
        </TokenInput>
      </TokenField>
      <Popover
        isNonModal
        isOpen={people.length > 0}
        placement="bottom start"
        triggerRef={inputRef}
      >
        <Menu
          aria-label="People"
          items={people.map((name) => ({ id: name, textValue: name }))}
          onAction={(key) => {
            onAction(String(key));
          }}
        />
      </Popover>
    </Autocomplete>
  );
}
```

### Tags

Override `tokenize` to choose which text becomes a token, such as each word before a comma.

```tsx
import { Description, Label, Token, TokenField, TokenFieldValue, TokenInput } from "@ui-kit.ai/components";

/** Turns each word into a token, once a user types a comma or a space after it. */
class TagsValue extends TokenFieldValue {
  protected override tokenize(text: string) {
    const words = text.split(/[\s,]+/);
    const last = words.pop() ?? "";
    return [
      ...words
        .filter((word) => word !== "")
        .map((word) => ({ text: word, type: "token" as const })),
      { text: last, type: "text" as const },
    ];
  }
}

const labels = new TagsValue([
  { text: "bug", type: "token" },
  { text: "docs", type: "token" },
]);

<TokenField defaultValue={labels}>
  <Label>Labels</Label>
  <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
  <Description>Type a comma or a space after each label.</Description>
</TokenField>
```

### Multiple lines

```tsx
import { Label, Token, TokenField, TokenFieldValue, TokenInput } from "@ui-kit.ai/components";

const prompt = new TokenFieldValue([
  { text: "Summarize ", type: "text" },
  { text: "roadmap.md", type: "token" },
  { text: " in three lines.\nThen compare it with ", type: "text" },
  { text: "backlog.md", type: "token" },
  { text: ".", type: "text" },
]);

<TokenField allowsNewlines defaultValue={prompt}>
  <Label>Prompt</Label>
  <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
</TokenField>
```

### Disabled

```tsx
import { Label, Token, TokenField, TokenFieldValue, TokenInput } from "@ui-kit.ai/components";

const comment = new TokenFieldValue([
  { text: "Thanks ", type: "text" },
  { text: "@Maya", type: "token" },
  { text: ", this fixes it.", type: "text" },
]);

<TokenField defaultValue={comment} isDisabled>
  <Label>Comment</Label>
  <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
</TokenField>
```

## Props

### TokenField

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `allowsNewlines` | `boolean` | Whether the token field allows newlines. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `autoFocus` | `boolean` | Whether the element should receive focus on render. |
| `children` | `ChildrenOrFunction<TokenFieldRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<TokenFieldRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `defaultValue` | `T` | The default value (uncontrolled). |
| `isDisabled` | `boolean` | Whether the token field is disabled. |
| `isReadOnly` | `boolean` | Whether the token field is read only. |
| `onBlur` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element loses focus. |
| `onChange` | `(value: T) => void` | Handler that is called when the value changes. |
| `onCopy` | `React.ClipboardEventHandler<T>` | Handler that is called when the user copies text. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/oncopy). |
| `onCut` | `React.ClipboardEventHandler<T>` | Handler that is called when the user cuts text. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/oncut). |
| `onFocus` | `(e: React.FocusEvent<Element, Element>) => void` | Handler that is called when the element receives focus. |
| `onFocusChange` | `(isFocused: boolean) => void` | Handler that is called when the element's focus status changes. |
| `onKeyDown` | `(e: React.KeyboardEvent<HTMLDivElement>) => void` | Handler that is called when a key is pressed. |
| `onKeyUp` | `(e: React.KeyboardEvent<HTMLDivElement>) => void` | Handler that is called when a key is released. |
| `onPaste` | `React.ClipboardEventHandler<T>` | Handler that is called when the user pastes text. See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/onpaste). |
| `onSubmit` | `() => void` | A function that is called when the user presses the Enter key. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TokenFieldRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `role` | `"combobox" \| "searchbox" \| "textbox"` | The accessibility role of the token field. Default: `"textbox"` |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<TokenFieldRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `T` | The current value (controlled). |

### TokenInput

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `(segment: TokenSegment<T extends TokenFieldValue<infer V> ? V : never>) => React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>` | A function that renders a token for each segment in the token field. |
| `className` | `ClassNameOrFunction<TokenInputRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `isBorderless` | `boolean` | Whether to hide the field's border, such as when it sits inside another bordered element. |
| `isDisabled` | `boolean` | Whether the hover events should be disabled. |
| `onHoverChange` | `(isHovering: boolean) => void` | Handler that is called when the hover state changes. |
| `onHoverEnd` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction ends. |
| `onHoverStart` | `(e: HoverEvent) => void` | Handler that is called when a hover interaction starts. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", TokenInputRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<TokenInputRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |

### Token

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ChildrenOrFunction<TokenRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<TokenRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `ref` | `React.ForwardedRef<HTMLSpanElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"span", TokenRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `style` | `StyleOrFunction<TokenRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
