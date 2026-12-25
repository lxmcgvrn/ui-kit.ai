import {
  Description,
  ProgressList,
  ProgressListItem,
} from "@ui-kit.ai/components";

export default function ProgressListWithDescriptions() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <ProgressList aria-label="Delivery" selectedKey="sent">
        <ProgressListItem id="packed">
          <div>
            Packed
            <Description>Monday</Description>
          </div>
        </ProgressListItem>
        <ProgressListItem id="sent">
          <div>
            Sent
            <Description>Today</Description>
          </div>
        </ProgressListItem>
        <ProgressListItem id="delivered">
          <div>
            Delivered
            <Description>Friday</Description>
          </div>
        </ProgressListItem>
      </ProgressList>
    </div>
  );
}
