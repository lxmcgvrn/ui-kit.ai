import {
  IconApple,
  IconBanana,
  IconCarrot,
  IconLeaf,
} from "@tabler/icons-react";
import { ItemIcon, ListBox } from "@ui-kit.ai/components";

export default function ListBoxWithDescriptions() {
  return (
    <div className="w-3xs" data-example-layout>
      <ListBox
        aria-label="Food"
        items={[
          {
            description: "Crisp and sweet",
            icon: (
              <ItemIcon>
                <IconApple />
              </ItemIcon>
            ),
            id: "apple",
            textValue: "Apple",
          },
          {
            description: "Soft and creamy",
            icon: (
              <ItemIcon>
                <IconBanana />
              </ItemIcon>
            ),
            id: "banana",
            textValue: "Banana",
          },
          {
            description: "Crunchy and earthy",
            icon: (
              <ItemIcon>
                <IconCarrot />
              </ItemIcon>
            ),
            id: "carrot",
            textValue: "Carrot",
          },
          {
            description: "Leafy and mild",
            icon: (
              <ItemIcon>
                <IconLeaf />
              </ItemIcon>
            ),
            id: "spinach",
            textValue: "Spinach",
          },
        ]}
        selectionMode="single"
      />
    </div>
  );
}
