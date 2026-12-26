import {
  GridList,
  GridListHeader,
  GridListItem,
  GridListItemText,
  GridListSection,
} from "@ui-kit.ai/components";

export default function GridListSections() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <GridList aria-label="Files">
        <GridListSection>
          <GridListHeader>Today</GridListHeader>
          <GridListItem textValue="Release notes.pdf">
            <GridListItemText>Release notes.pdf</GridListItemText>
          </GridListItem>
          <GridListItem textValue="Logo.svg">
            <GridListItemText>Logo.svg</GridListItemText>
          </GridListItem>
        </GridListSection>
        <GridListSection>
          <GridListHeader>Yesterday</GridListHeader>
          <GridListItem textValue="Homepage.png">
            <GridListItemText>Homepage.png</GridListItemText>
          </GridListItem>
          <GridListItem textValue="Icons.zip">
            <GridListItemText>Icons.zip</GridListItemText>
          </GridListItem>
        </GridListSection>
      </GridList>
    </div>
  );
}
