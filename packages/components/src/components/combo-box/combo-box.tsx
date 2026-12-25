"use client";

import type { ComponentProps, ForwardedRef } from "react";
import type {
  ComboBoxProps as RACComboBoxProps,
  ComboBoxValueProps as RACComboBoxValueProps,
} from "react-aria-components";

import { IconSelector, IconX } from "@tabler/icons-react";
import React, { useContext } from "react";
import {
  ButtonContext as RACButtonContext,
  ComboBox as RACComboBox,
  ComboBoxStateContext as RACComboBoxStateContext,
  ComboBoxValue as RACComboBoxValue,
  ListBox as RACListBox,
  useSlottedContext,
} from "react-aria-components";

import type { OptionsSchema } from "../../types/options";

import { mergeClassName } from "../../lib/merge-class-name";
import { collectionPopoverStyles } from "../../styles/collection";
import { fieldStyles } from "../../styles/field";
import { FieldButton } from "../field-button/field-button";
import { FieldGroup } from "../field-group/field-group";
import { Input } from "../input/input";
import { OptionRenderer } from "../options/options";
import { Popover } from "../popover/popover";

/* -----------------------------------------------------------------------------
 * ComboBox
 * ---------------------------------------------------------------------------*/

export interface ComboBoxProps<
  T extends OptionsSchema<"listbox"> = OptionsSchema<"listbox">,
  M extends "multiple" | "single" = "single",
>
  extends
    Omit<
      RACComboBoxProps<T, M>,
      "defaultSelectedKey" | "onSelectionChange" | "selectedKey"
    >,
    Pick<ComponentProps<typeof RACListBox>, "renderEmptyState"> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
  /**
   * Whether to show a checkmark next to the selected options.
   */
  showCheckmarkOnSelected?: boolean;
}

/**
 * {@linkcode ComboBox} lets a user filter a list of options by typing in its input, then select one of the matches.
 *
 * @see https://react-aria.adobe.com/ComboBox
 */
export function ComboBox<
  T extends OptionsSchema<"listbox"> = OptionsSchema<"listbox">,
  M extends "multiple" | "single" = "single",
>({
  children,
  items,
  ref,
  renderEmptyState,
  showCheckmarkOnSelected = true,
  ...props
}: ComboBoxProps<T, M>) {
  return (
    <RACComboBox<T, M>
      {...props}
      className={mergeClassName(fieldStyles(), props.className)}
      ref={ref}
    >
      {(renderProps) => (
        <>
          {typeof children === "function" ? children(renderProps) : children}

          <Popover
            className="w-[calc(var(--trigger-width)+var(--spacing))]" // Account for the margin on the combobox button
          >
            <RACListBox<T>
              className={collectionPopoverStyles()}
              items={items}
              renderEmptyState={renderEmptyState}
            >
              {(props) => (
                <OptionRenderer
                  {...props}
                  showCheckmarkOnSelected={showCheckmarkOnSelected}
                  type="listbox"
                />
              )}
            </RACListBox>
          </Popover>
        </>
      )}
    </RACComboBox>
  );
}
ComboBox.displayName = "ComboBox";

/* -----------------------------------------------------------------------------
 * ComboBoxButton
 * ---------------------------------------------------------------------------*/

export interface ComboBoxButtonProps extends Omit<
  ComponentProps<typeof FieldButton>,
  "children" | "isDisabled" | "onPress"
> {}

/**
 * {@linkcode ComboBoxButton} opens a {@linkcode ComboBox}'s list. The {@linkcode ComboBox} sets its `onPress` and
 * `isDisabled`.
 */
export function ComboBoxButton(props: ComboBoxButtonProps) {
  return (
    <FieldButton {...props}>
      <IconSelector aria-hidden />
    </FieldButton>
  );
}
ComboBoxButton.displayName = "ComboBoxButton";

/* -----------------------------------------------------------------------------
 * ComboBoxClearButton
 * ---------------------------------------------------------------------------*/

export interface ComboBoxClearButtonProps extends Omit<
  ComponentProps<typeof FieldButton>,
  "children" | "isDisabled" | "onPress" | "slot"
> {}

/**
 * {@linkcode ComboBoxClearButton} clears a {@linkcode ComboBox}'s selection, and shows only while something is
 * selected.
 */
export function ComboBoxClearButton(props: ComboBoxClearButtonProps) {
  const state = useContext(RACComboBoxStateContext);
  // Disabled when the field is disabled or read-only.
  const openButton = useSlottedContext(RACButtonContext);

  const isEmpty = state?.inputValue == null || state.inputValue === "";

  return (
    <FieldButton
      {...props}
      aria-label="Clear"
      className={mergeClassName(
        [
          "transition-opacity",
          isEmpty ? "invisible hidden opacity-0" : "opacity-100",
        ],
        props.className,
      )}
      isDisabled={isEmpty || openButton?.isDisabled}
      onPress={() => {
        state?.setInputValue("");
        // With several selected, clear only what is typed.
        if (Array.isArray(state?.value)) {
          return;
        }
        state?.setValue(null);
      }}
      slot={null} // Don't inherit default Button behavior from ComboBox.
    >
      <IconX aria-hidden />
    </FieldButton>
  );
}
ComboBoxClearButton.displayName = "ComboBoxClearButton";

/* -----------------------------------------------------------------------------
 * ComboBoxFieldGroup
 * ---------------------------------------------------------------------------*/

export interface ComboBoxFieldGroupProps extends ComponentProps<
  typeof FieldGroup
> {}

/**
 * {@linkcode ComboBoxFieldGroup} holds a {@linkcode ComboBoxInput} and its buttons, and the list matches its width.
 */
export function ComboBoxFieldGroup(props: ComboBoxFieldGroupProps) {
  return <FieldGroup {...props} />;
}
ComboBoxFieldGroup.displayName = "ComboBoxFieldGroup";

/* -----------------------------------------------------------------------------
 * ComboBoxInput
 * ---------------------------------------------------------------------------*/

export interface ComboBoxInputProps extends ComponentProps<typeof Input> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLInputElement>;
}

/**
 * {@linkcode ComboBoxInput} is the input of a {@linkcode ComboBox}, which opens its list when clicked.
 */
export const ComboBoxInput = ({ ref, ...props }: ComboBoxInputProps) => {
  const state = useContext(RACComboBoxStateContext);

  // With several selected, ComboBoxValue shows them instead.
  const selectedItem = Array.isArray(state?.value)
    ? undefined
    : state?.selectedItems[0];
  const { value } = selectedItem ?? {};
  const { icon } = value ?? {};

  return (
    <Input
      {...props}
      defaultValue={value?.name ?? props.defaultValue}
      icon={icon ?? props.icon}
      onClick={(e) => {
        props.onClick?.(e);
        if (e.currentTarget.readOnly) {
          return;
        }
        state?.toggle(null, "focus");
      }}
      placeholder={selectedItem?.value.name ?? props.placeholder ?? ""}
      ref={ref}
    />
  );
};
ComboBoxInput.displayName = "ComboBoxInput";

/* -----------------------------------------------------------------------------
 * ComboBoxValue
 * ---------------------------------------------------------------------------*/

export interface ComboBoxValueProps<
  T extends object,
> extends RACComboBoxValueProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ComboBoxValue} lists what is selected in a {@linkcode ComboBox} that takes several options.
 */
export function ComboBoxValue<T extends object>(props: ComboBoxValueProps<T>) {
  return (
    <RACComboBoxValue
      {...props}
      className={mergeClassName(
        "text-lo-contrast mt-2 text-sm",
        props.className,
      )}
    />
  );
}
ComboBoxValue.displayName = "ComboBoxValue";
