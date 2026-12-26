import {
  Tree,
  TreeHeader,
  TreeItem,
  TreeItemContent,
  TreeItemText,
  TreeSection,
} from "@ui-kit.ai/components";

export default function TreeSections() {
  return (
    <div className="w-3xs" data-example-layout>
      <Tree aria-label="Files" defaultExpandedKeys={["src"]}>
        <TreeSection>
          <TreeHeader>Components</TreeHeader>
          <TreeItem id="src" textValue="src">
            <TreeItemContent>
              <TreeItemText>src</TreeItemText>
            </TreeItemContent>
            <TreeItem textValue="button.tsx">
              <TreeItemContent>
                <TreeItemText>button.tsx</TreeItemText>
              </TreeItemContent>
            </TreeItem>
          </TreeItem>
          <TreeItem textValue="package.json">
            <TreeItemContent>
              <TreeItemText>package.json</TreeItemText>
            </TreeItemContent>
          </TreeItem>
        </TreeSection>
        <TreeSection>
          <TreeHeader>Docs</TreeHeader>
          <TreeItem id="pages" textValue="pages">
            <TreeItemContent>
              <TreeItemText>pages</TreeItemText>
            </TreeItemContent>
            <TreeItem textValue="button.mdx">
              <TreeItemContent>
                <TreeItemText>button.mdx</TreeItemText>
              </TreeItemContent>
            </TreeItem>
          </TreeItem>
        </TreeSection>
      </Tree>
    </div>
  );
}
