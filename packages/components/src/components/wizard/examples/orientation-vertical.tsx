import {
  Wizard,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
} from "@ui-kit.ai/components";

export default function WizardOrientationVertical() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Wizard defaultSelectedKey="theme" orientation="vertical">
        <WizardStepList aria-label="Get started">
          <WizardStep id="install">Install</WizardStep>
          <WizardStep id="theme">Theme</WizardStep>
          <WizardStep id="build">Build</WizardStep>
        </WizardStepList>
        <WizardPanels>
          <WizardPanel id="install">
            Add the package to your project with npm, pnpm or Yarn.
          </WizardPanel>
          <WizardPanel id="theme">
            Import the theme, and choose the colors of your brand.
          </WizardPanel>
          <WizardPanel id="build">
            Copy an example from the docs, and make it your own.
          </WizardPanel>
        </WizardPanels>
      </Wizard>
    </div>
  );
}
