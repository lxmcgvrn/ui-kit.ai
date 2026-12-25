import {
  IconDownload,
  IconFileTypePdf,
  IconFileTypePng,
  IconFileTypeSvg,
} from "@tabler/icons-react";
import {
  Button,
  GridList,
  GridListItem,
  GridListItemText,
} from "@ui-kit.ai/components";

export default function GridListDefault() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <GridList aria-label="Files">
        <GridListItem textValue="Release notes.pdf">
          <IconFileTypePdf />
          <GridListItemText>Release notes.pdf</GridListItemText>
          <Button
            aria-label="Download Release notes.pdf"
            isIcon
            variant="tertiary"
          >
            <IconDownload />
          </Button>
        </GridListItem>
        <GridListItem textValue="Logo.svg">
          <IconFileTypeSvg />
          <GridListItemText>Logo.svg</GridListItemText>
          <Button aria-label="Download Logo.svg" isIcon variant="tertiary">
            <IconDownload />
          </Button>
        </GridListItem>
        <GridListItem textValue="Homepage.png">
          <IconFileTypePng />
          <GridListItemText>Homepage.png</GridListItemText>
          <Button aria-label="Download Homepage.png" isIcon variant="tertiary">
            <IconDownload />
          </Button>
        </GridListItem>
      </GridList>
    </div>
  );
}
