"use client";

import {
  Autocomplete,
  Label,
  Menu,
  Popover,
  Token,
  TokenField,
  TokenFieldValue,
  TokenInput,
} from "@ui-kit.ai/components";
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
    <div className="w-full max-w-sm" data-example-layout>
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
    </div>
  );
}
