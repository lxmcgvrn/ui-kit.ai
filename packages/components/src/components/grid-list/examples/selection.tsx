import {
  GridList,
  GridListItem,
  GridListItemText,
} from "@ui-kit.ai/components";

export default function GridListSelection() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <GridList
        aria-label="Files"
        defaultSelectedKeys={["logo"]}
        selectionMode="multiple"
      >
        <GridListItem id="notes" textValue="Release notes.pdf">
          <GridListItemText>Release notes.pdf</GridListItemText>
        </GridListItem>
        <GridListItem id="logo" textValue="Logo.svg">
          <GridListItemText>Logo.svg</GridListItemText>
        </GridListItem>
        <GridListItem id="homepage" textValue="Homepage.png">
          <GridListItemText>Homepage.png</GridListItemText>
        </GridListItem>
      </GridList>
    </div>
  );
}
