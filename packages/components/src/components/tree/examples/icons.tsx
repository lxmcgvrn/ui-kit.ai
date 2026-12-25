import { IconFile, IconFolder } from "@tabler/icons-react";
import {
  Tree,
  TreeItem,
  TreeItemContent,
  TreeItemText,
} from "@ui-kit.ai/components";

export default function TreeIcons() {
  return (
    <div className="w-3xs" data-example-layout>
      <Tree aria-label="Files" defaultExpandedKeys={["src"]}>
        <TreeItem id="src" textValue="src">
          <TreeItemContent>
            <IconFolder />
            <TreeItemText>src</TreeItemText>
          </TreeItemContent>
          <TreeItem textValue="button.tsx">
            <TreeItemContent>
              <IconFile />
              <TreeItemText>button.tsx</TreeItemText>
            </TreeItemContent>
          </TreeItem>
          <TreeItem textValue="index.ts">
            <TreeItemContent>
              <IconFile />
              <TreeItemText>index.ts</TreeItemText>
            </TreeItemContent>
          </TreeItem>
        </TreeItem>
        <TreeItem id="docs" textValue="docs">
          <TreeItemContent>
            <IconFolder />
            <TreeItemText>docs</TreeItemText>
          </TreeItemContent>
          <TreeItem textValue="button.mdx">
            <TreeItemContent>
              <IconFile />
              <TreeItemText>button.mdx</TreeItemText>
            </TreeItemContent>
          </TreeItem>
        </TreeItem>
        <TreeItem textValue="package.json">
          <TreeItemContent>
            <IconFile />
            <TreeItemText>package.json</TreeItemText>
          </TreeItemContent>
        </TreeItem>
      </Tree>
    </div>
  );
}
