"use client";

import type { Key as RACKey } from "react-aria-components";

import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
  Wizard,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
} from "@ui-kit.ai/components";
import { useState } from "react";

export default function WizardForms() {
  const [step, setStep] = useState<RACKey>("name");

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Wizard onSelectionChange={setStep} selectedKey={step}>
        <WizardStepList aria-label="Create a project">
          <WizardStep id="name">Name</WizardStep>
          <WizardStep id="website">Website</WizardStep>
          <WizardStep id="done">Done</WizardStep>
        </WizardStepList>
        <WizardPanels>
          <WizardPanel id="name" shouldForceMount>
            <Form
              onSubmit={(event) => {
                event.preventDefault();
                setStep("website");
              }}
            >
              <TextField isRequired name="name">
                <Label>Name</Label>
                <Input />
                <FieldError />
              </TextField>
              <Button type="submit">Next</Button>
            </Form>
          </WizardPanel>
          <WizardPanel id="website" shouldForceMount>
            <Form
              onSubmit={(event) => {
                event.preventDefault();
                setStep("done");
              }}
            >
              <TextField isRequired name="website" type="url">
                <Label>Website</Label>
                <Input />
                <FieldError />
              </TextField>
              <Button type="submit">Next</Button>
            </Form>
          </WizardPanel>
          <WizardPanel id="done">Your project is ready.</WizardPanel>
        </WizardPanels>
      </Wizard>
    </div>
  );
}
