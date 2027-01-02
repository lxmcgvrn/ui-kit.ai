import {
  IconFileTypePdf,
  IconFileTypePng,
  IconFileTypeSvg,
} from "@tabler/icons-react";
import { ItemIcon, ListBox } from "@ui-kit.ai/components";

export default function ItemIconDefault() {
  return (
    <div className="w-3xs" data-example-layout>
      <ListBox
        aria-label="Files"
        items={[
          {
            description: "Edited today",
            icon: (
              <ItemIcon>
                <IconFileTypePdf />
              </ItemIcon>
            ),
            id: "release-notes",
            textValue: "Release notes.pdf",
          },
          {
            description: "Edited yesterday",
            icon: (
              <ItemIcon>
                <IconFileTypeSvg />
              </ItemIcon>
            ),
            id: "logo",
            textValue: "Logo.svg",
          },
          {
            description: "Edited last week",
            icon: (
              <ItemIcon>
                <IconFileTypePng />
              </ItemIcon>
            ),
            id: "homepage",
            textValue: "Homepage.png",
          },
        ]}
        selectionMode="single"
      />
    </div>
  );
}
