import { ProgressList, ProgressListItem } from "@ui-kit.ai/components";

export default function ProgressListDefault() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <ProgressList aria-label="Order" selectedKey="payment">
        <ProgressListItem id="cart">Cart</ProgressListItem>
        <ProgressListItem id="payment">Payment</ProgressListItem>
        <ProgressListItem id="delivery">Delivery</ProgressListItem>
      </ProgressList>
    </div>
  );
}
