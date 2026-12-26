import { IconExternalLink } from "@tabler/icons-react";
import {
  GridList,
  GridListItem,
  GridListItemText,
} from "@ui-kit.ai/components";

export default function GridListLinks() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <GridList aria-label="Built with">
        <GridListItem
          href="https://react-aria.adobe.com"
          target="_blank"
          textValue="React Aria"
        >
          <GridListItemText>React Aria</GridListItemText>
          <IconExternalLink />
        </GridListItem>
        <GridListItem
          href="https://tailwindcss.com"
          target="_blank"
          textValue="Tailwind CSS"
        >
          <GridListItemText>Tailwind CSS</GridListItemText>
          <IconExternalLink />
        </GridListItem>
        <GridListItem
          href="https://tabler.io/icons"
          target="_blank"
          textValue="Tabler Icons"
        >
          <GridListItemText>Tabler Icons</GridListItemText>
          <IconExternalLink />
        </GridListItem>
      </GridList>
    </div>
  );
}
