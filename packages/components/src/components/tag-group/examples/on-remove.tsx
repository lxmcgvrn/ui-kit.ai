"use client";

import { Label, TagGroup, TagList, TagListItem } from "@ui-kit.ai/components";
import { type Key, useState } from "react";

export default function TagGroupOnRemove() {
  const [topics, setTopics] = useState([
    { id: "buttons", name: "Buttons" },
    { id: "forms", name: "Forms" },
    { id: "tables", name: "Tables" },
    { id: "dialogs", name: "Dialogs" },
  ]);

  const onRemove = (keys: Set<Key>) => {
    setTopics((topics) => topics.filter(({ id }) => !keys.has(id)));
  };

  return (
    <TagGroup className="max-w-sm" onRemove={onRemove}>
      <Label>Topics</Label>
      <TagList items={topics} renderEmptyState={() => "No topics"}>
        {(topic) => <TagListItem>{topic.name}</TagListItem>}
      </TagList>
    </TagGroup>
  );
}
