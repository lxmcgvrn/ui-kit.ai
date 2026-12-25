import {
  Button,
  Wizard,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
} from "@ui-kit.ai/components";

export default function WizardAllowsSelectingIncompleteSteps() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Wizard allowsSelectingIncompleteSteps defaultSelectedKey="theme">
        <WizardStepList aria-label="Get started">
          <WizardStep id="install">Install</WizardStep>
          <WizardStep id="theme">Theme</WizardStep>
          <WizardStep id="build">Build</WizardStep>
        </WizardStepList>
        <WizardPanels>
          <WizardPanel id="install">
            Add the package with npm, pnpm or Yarn.
          </WizardPanel>
          <WizardPanel id="theme">
            Import the theme, and pick your colors.
          </WizardPanel>
          <WizardPanel id="build">
            Copy an example, and make it your own.
          </WizardPanel>
        </WizardPanels>
        <div className="flex justify-between">
          <Button slot="previous" variant="secondary">
            Back
          </Button>
          <Button slot="next">Next</Button>
        </div>
      </Wizard>
    </div>
  );
}
