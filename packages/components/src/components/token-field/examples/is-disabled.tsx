"use client";

import {
  Label,
  Token,
  TokenField,
  TokenFieldValue,
  TokenInput,
} from "@ui-kit.ai/components";

const comment = new TokenFieldValue([
  { text: "Thanks ", type: "text" },
  { text: "@Maya", type: "token" },
  { text: ", this fixes it.", type: "text" },
]);

export default function TokenFieldIsDisabled() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TokenField defaultValue={comment} isDisabled>
        <Label>Comment</Label>
        <TokenInput>{(token) => <Token>{token.text}</Token>}</TokenInput>
      </TokenField>
    </div>
  );
}
