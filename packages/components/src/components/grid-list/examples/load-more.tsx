"use client";

import {
  GridList,
  GridListItem,
  GridListItemText,
  GridListLoadMoreItem,
  Loader,
} from "@ui-kit.ai/components";
import { useState, useTransition } from "react";
import { Collection as RACCollection } from "react-aria-components";

const loadNextPage = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

export default function GridListLoadMore() {
  const [count, setCount] = useState(20);
  const [isLoading, startLoading] = useTransition();
  const issues = Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `Issue ${index + 1}`,
  }));

  const onLoadMore = () => {
    if (isLoading) {
      return;
    }
    startLoading(async () => {
      await loadNextPage();
      setCount((count) => count + 20);
    });
  };

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <GridList aria-label="Issues" className="h-52 overflow-auto">
        <RACCollection items={issues}>
          {({ title }) => (
            <GridListItem textValue={title}>
              <GridListItemText>{title}</GridListItemText>
            </GridListItem>
          )}
        </RACCollection>
        <GridListLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
          <Loader /> Loading more…
        </GridListLoadMoreItem>
      </GridList>
    </div>
  );
}
