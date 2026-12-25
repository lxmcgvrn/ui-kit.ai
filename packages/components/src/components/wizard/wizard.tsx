"use client";

import type { ForwardedRef } from "react";
import type {
  WizardPanelProps as RACWizardPanelProps,
  WizardPanelsProps as RACWizardPanelsProps,
  WizardProps as RACWizardProps,
  WizardStepListProps as RACWizardStepListProps,
  WizardStepProps as RACWizardStepProps,
} from "react-aria-components";

import {
  composeRenderProps,
  Wizard as RACWizard,
  WizardPanel as RACWizardPanel,
  WizardPanels as RACWizardPanels,
  WizardStep as RACWizardStep,
  WizardStepList as RACWizardStepList,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { StepMarker } from "../../lib/step-marker";
import { stepListStyles, stepStyles } from "../../styles/step";

/* -----------------------------------------------------------------------------
 * Wizard
 * ---------------------------------------------------------------------------*/

export interface WizardProps extends RACWizardProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Wizard} leads a user through a process one step at a time, and lets them go back to earlier ones.
 *
 * @see https://react-aria.adobe.com/Wizard
 */
export function Wizard(props: WizardProps) {
  return (
    <RACWizard
      {...props}
      className={mergeClassName(
        "orientation-horizontal:flex-col flex w-full gap-4",
        props.className,
      )}
    />
  );
}
Wizard.displayName = "Wizard";

/* -----------------------------------------------------------------------------
 * WizardStepList
 * ---------------------------------------------------------------------------*/

export interface WizardStepListProps<
  T extends object,
> extends RACWizardStepListProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode WizardStepList} holds the steps of a {@linkcode Wizard}. Give each {@linkcode WizardStep} the `id` of its {@linkcode WizardPanel}.
 */
export function WizardStepList<T extends object>(
  props: WizardStepListProps<T>,
) {
  return (
    <RACWizardStepList
      {...props}
      className={mergeClassName(
        [stepListStyles(), "orientation-vertical:flex-col"],
        props.className,
      )}
    />
  );
}
WizardStepList.displayName = "WizardStepList";

/* -----------------------------------------------------------------------------
 * WizardStep
 * ---------------------------------------------------------------------------*/

export interface WizardStepProps extends RACWizardStepProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode WizardStep} is the name of one step, after its number or a checkmark.
 */
export function WizardStep(props: WizardStepProps) {
  return (
    <RACWizardStep
      {...props}
      className={mergeClassName(wizardStepStyles(), props.className)}
    >
      {composeRenderProps(
        props.children,
        (children, { isCompleted, stepNumber }) => (
          <>
            <StepMarker isCompleted={isCompleted} stepNumber={stepNumber} />
            {children}
          </>
        ),
      )}
    </RACWizardStep>
  );
}
WizardStep.displayName = "WizardStep";

const wizardStepStyles = tv({
  base: [
    "focus-ring hover:text-hi-contrast cursor-pointer",
    "disabled:text-placeholder disabled:cursor-not-allowed",
    "group-orientation-vertical/steps:border-t-0 group-orientation-vertical/steps:border-l-2",
    "group-orientation-vertical/steps:py-1 group-orientation-vertical/steps:pl-3",
  ],
  extend: stepStyles,
});

/* -----------------------------------------------------------------------------
 * WizardPanels
 * ---------------------------------------------------------------------------*/

export interface WizardPanelsProps<
  T extends object,
> extends RACWizardPanelsProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode WizardPanels} holds the {@linkcode WizardPanel} of each step.
 */
export function WizardPanels<T extends object>(props: WizardPanelsProps<T>) {
  return (
    <RACWizardPanels
      {...props}
      className={twMerge("min-w-0 flex-1", props.className)}
    />
  );
}
WizardPanels.displayName = "WizardPanels";

/* -----------------------------------------------------------------------------
 * WizardPanel
 * ---------------------------------------------------------------------------*/

export interface WizardPanelProps extends RACWizardPanelProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode WizardPanel} holds the content of one step. Set `shouldForceMount` to keep what a user typed in it.
 */
export function WizardPanel(props: WizardPanelProps) {
  return (
    <RACWizardPanel
      {...props}
      className={mergeClassName(
        "focus-ring rounded-sm inert:hidden",
        props.className,
      )}
    />
  );
}
WizardPanel.displayName = "WizardPanel";
