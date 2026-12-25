import { ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

export default function ToggleButtonGroupIsDisabled() {
  return (
    <ToggleButtonGroup
      aria-label="View"
      defaultSelectedKeys={["week"]}
      isDisabled
    >
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
    </ToggleButtonGroup>
  );
}
