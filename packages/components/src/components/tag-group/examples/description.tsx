import {
  Description,
  Label,
  TagGroup,
  TagList,
  TagListItem,
} from "@ui-kit.ai/components";

export default function TagGroupDescription() {
  return (
    <TagGroup
      className="max-w-sm"
      defaultSelectedKeys={["forms"]}
      selectionMode="single"
    >
      <Label>Topics</Label>
      <TagList>
        <TagListItem id="buttons">Buttons</TagListItem>
        <TagListItem id="forms">Forms</TagListItem>
        <TagListItem id="tables">Tables</TagListItem>
        <TagListItem id="dialogs">Dialogs</TagListItem>
        <TagListItem id="menus">Menus</TagListItem>
        <TagListItem id="alerts">Alerts</TagListItem>
      </TagList>
      <Description>Shows the examples about one topic</Description>
    </TagGroup>
  );
}
