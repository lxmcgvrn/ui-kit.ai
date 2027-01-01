import {
  Tree,
  TreeItem,
  TreeItemContent,
  TreeItemText,
} from "@ui-kit.ai/components";

export default function TreeSelection() {
  return (
    <div className="w-3xs" data-example-layout>
      <Tree
        aria-label="Files"
        defaultExpandedKeys={["src"]}
        defaultSelectedKeys={["docs"]}
        selectionMode="multiple"
      >
        <TreeItem id="src" textValue="src">
          <TreeItemContent>
            <TreeItemText>src</TreeItemText>
          </TreeItemContent>
          <TreeItem textValue="button.tsx">
            <TreeItemContent>
              <TreeItemText>button.tsx</TreeItemText>
            </TreeItemContent>
          </TreeItem>
          <TreeItem textValue="index.ts">
            <TreeItemContent>
              <TreeItemText>index.ts</TreeItemText>
            </TreeItemContent>
          </TreeItem>
        </TreeItem>
        <TreeItem id="docs" textValue="docs">
          <TreeItemContent>
            <TreeItemText>docs</TreeItemText>
          </TreeItemContent>
          <TreeItem textValue="button.mdx">
            <TreeItemContent>
              <TreeItemText>button.mdx</TreeItemText>
            </TreeItemContent>
          </TreeItem>
        </TreeItem>
        <TreeItem textValue="package.json">
          <TreeItemContent>
            <TreeItemText>package.json</TreeItemText>
          </TreeItemContent>
        </TreeItem>
      </Tree>
    </div>
  );
}
