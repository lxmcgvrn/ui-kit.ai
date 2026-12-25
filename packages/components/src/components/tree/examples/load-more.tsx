"use client";

import {
  Loader,
  Tree,
  TreeItem,
  TreeItemContent,
  TreeItemText,
  TreeLoadMoreItem,
} from "@ui-kit.ai/components";
import { useState, useTransition } from "react";
import { Collection as RACCollection } from "react-aria-components";

const loadNextPage = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

export default function TreeLoadMore() {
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
    <div className="w-3xs" data-example-layout>
      <Tree
        aria-label="Projects"
        className="h-52 overflow-auto"
        defaultExpandedKeys={["issues"]}
      >
        <TreeItem id="issues" textValue="Issues">
          <TreeItemContent>
            <TreeItemText>Issues</TreeItemText>
          </TreeItemContent>
          <RACCollection items={issues}>
            {({ title }) => (
              <TreeItem textValue={title}>
                <TreeItemContent>
                  <TreeItemText>{title}</TreeItemText>
                </TreeItemContent>
              </TreeItem>
            )}
          </RACCollection>
          <TreeLoadMoreItem isLoading={isLoading} onLoadMore={onLoadMore}>
            <Loader /> Loading more…
          </TreeLoadMoreItem>
        </TreeItem>
      </Tree>
    </div>
  );
}
