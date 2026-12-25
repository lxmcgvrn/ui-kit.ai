"use client";

import {
  Description,
  Label,
  Token,
  TokenField,
  TokenFieldValue,
  TokenInput,
} from "@ui-kit.ai/components";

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

export default function TokenFieldTags() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TokenField defaultValue={labels}>
        <Label>Labels</Label>
        <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
        <Description>Type a comma or a space after each label.</Description>
      </TokenField>
    </div>
  );
}
