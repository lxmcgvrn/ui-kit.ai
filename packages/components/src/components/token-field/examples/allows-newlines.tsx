"use client";

import {
  Label,
  Token,
  TokenField,
  TokenFieldValue,
  TokenInput,
} from "@ui-kit.ai/components";

const prompt = new TokenFieldValue([
  { text: "Summarize ", type: "text" },
  { text: "roadmap.md", type: "token" },
  { text: " in three lines.\nThen compare it with ", type: "text" },
  { text: "backlog.md", type: "token" },
  { text: ".", type: "text" },
]);

export default function TokenFieldAllowsNewlines() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TokenField allowsNewlines defaultValue={prompt}>
        <Label>Prompt</Label>
        <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
      </TokenField>
    </div>
  );
}
