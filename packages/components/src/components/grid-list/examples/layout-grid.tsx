import {
  IconFileTypePdf,
  IconFileTypePng,
  IconFileTypeSvg,
} from "@tabler/icons-react";
import {
  GridList,
  GridListItem,
  GridListItemText,
} from "@ui-kit.ai/components";

export default function GridListLayoutGrid() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <GridList
        aria-label="Files"
        className="grid grid-cols-3 gap-2"
        layout="grid"
      >
        <GridListItem
          className="border-lo-contrast flex-col border p-3"
          textValue="Notes"
        >
          <IconFileTypePdf />
          <GridListItemText>Notes</GridListItemText>
        </GridListItem>
        <GridListItem
          className="border-lo-contrast flex-col border p-3"
          textValue="Logo"
        >
          <IconFileTypeSvg />
          <GridListItemText>Logo</GridListItemText>
        </GridListItem>
        <GridListItem
          className="border-lo-contrast flex-col border p-3"
          textValue="Homepage"
        >
          <IconFileTypePng />
          <GridListItemText>Homepage</GridListItemText>
        </GridListItem>
      </GridList>
    </div>
  );
}
