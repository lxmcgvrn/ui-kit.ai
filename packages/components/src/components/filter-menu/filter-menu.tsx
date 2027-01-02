"use client";

import type { Selection as RACSelection } from "react-aria-components";

import {
  IconChevronDown,
  IconChevronRight,
  IconPlus,
  IconX,
} from "@tabler/icons-react";
import {
  createContext,
  type HTMLProps,
  type ReactNode,
  type RefObject,
  useContext,
  useRef,
  useState,
} from "react";
import {
  Menu as RACMenu,
  MenuItem as RACMenuItem,
  SubmenuTrigger as RACSubmenuTrigger,
} from "react-aria-components";
import { flushSync } from "react-dom";
import { tv, twMerge } from "tailwind-variants";

import type { OptionsSchema } from "../../types/options";

import {
  collectionGridItemStyles,
  collectionGridItemTextStyles,
  collectionPopoverStyles,
} from "../../styles/collection";
import { Button } from "../button/button";
import { FieldGroup, FieldGroupSegment } from "../field-group/field-group";
import { Menu, type MenuProps, MenuTrigger } from "../menu/menu";
import { Popover } from "../popover/popover";

/* -----------------------------------------------------------------------------
 * FilterMenu
 * ---------------------------------------------------------------------------*/

export interface FilterMenuProps extends Pick<
  MenuProps<OptionsSchema<"menu">>,
  "disabledKeys" | "selectionMode"
> {
  /**
   * The name of the property, such as "Status".
   */
  children: string;
  /**
   * The filter's unique id, as used in the `value` of its {@linkcode FilterMenuGroup}.
   */
  id: string;
  /**
   * The values to filter by.
   */
  items: Iterable<OptionsSchema<"menu">>;
}

/**
 * {@linkcode FilterMenu} filters a list by one property, with a menu of its values. Put it in a {@linkcode FilterMenuGroup}.
 */
export function FilterMenu({
  children: name,
  id,
  items,
  selectionMode = "multiple",
  ...props
}: FilterMenuProps) {
  const context = useContext(FilterMenuGroupContext);

  if (context == null) {
    throw new Error("A `FilterMenu` must be in a `FilterMenuGroup`.");
  }

  const { addButtonRef, isSubmenu, onChange, value } = context;
  const options = [...items].flatMap((item) => item.items ?? item);
  const picked = value[id] ?? [];

  const onSelectionChange = (keys: RACSelection) => {
    const ids = keys === "all" ? options.map((option) => option.id) : [...keys];
    const others = Object.entries(value).filter(([key]) => key !== id);
    onChange(
      ids.length > 0
        ? { ...value, [id]: ids.map(String) }
        : Object.fromEntries(others),
    );
  };

  const menu = (
    <Menu
      {...props}
      items={items}
      onSelectionChange={onSelectionChange}
      selectedKeys={picked}
      selectionMode={selectionMode}
    />
  );

  if (isSubmenu) {
    return <FilterMenuSubmenu name={name}>{menu}</FilterMenuSubmenu>;
  }

  return (
    <FilterMenuField
      name={name}
      onRemove={() => {
        // The filter goes away, and would take the focus with it.
        addButtonRef.current?.focus();
        onSelectionChange(new Set());
      }}
      picked={picked.flatMap(
        (id) => options.find((option) => option.id === id)?.textValue ?? [],
      )}
    >
      {menu}
    </FilterMenuField>
  );
}
FilterMenu.displayName = "FilterMenu";

interface FilterMenuPartProps {
  /**
   * The menu of values.
   */
  children: ReactNode;
  name: string;
}

function FilterMenuSubmenu({ children, name }: FilterMenuPartProps) {
  return (
    <RACSubmenuTrigger>
      <RACMenuItem
        className={({ isFocusVisible }) => submenuStyles({ isFocusVisible })}
        textValue={name}
      >
        <span className={collectionGridItemTextStyles()}>{name}</span>
        <IconChevronRight aria-hidden />
      </RACMenuItem>
      <Popover>{children}</Popover>
    </RACSubmenuTrigger>
  );
}
FilterMenuSubmenu.displayName = "FilterMenuSubmenu";

const submenuStyles = tv({
  extend: collectionGridItemStyles,
  variants: {
    isFocusVisible: {
      false: "open:bg-tint-lo-contrast",
    },
  },
});

interface FilterMenuFieldProps extends FilterMenuPartProps {
  onRemove: () => void;
  /**
   * The text of each picked value.
   */
  picked: string[];
}

function FilterMenuField({
  children,
  name,
  onRemove,
  picked,
}: FilterMenuFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  // An empty filter stays while its menu is open, so that a user can swap its only value.
  if (picked.length === 0 && !isOpen) {
    return null;
  }

  return (
    <FieldGroup aria-label={name}>
      <FieldGroupSegment className="min-w-0">
        <MenuTrigger
          onOpenChange={(isOpen) => {
            // The menu keeps the focus until it's gone, so close it now.
            flushSync(() => {
              setIsOpen(isOpen);
            });

            if (!isOpen && picked.length === 0) {
              onRemove();
            }
          }}
        >
          <Button
            className="min-w-0 shrink"
            slotRight={<IconChevronDown />}
            variant="tertiary"
          >
            {name}{" "}
            <span className="truncate text-hi-contrast">
              {picked.join(", ")}
            </span>
          </Button>
          <Popover placement="bottom start">{children}</Popover>
        </MenuTrigger>
      </FieldGroupSegment>
      <FieldGroupSegment>
        <Button
          aria-label="Remove"
          isIcon
          onPress={onRemove}
          variant="tertiary"
        >
          <IconX />
        </Button>
      </FieldGroupSegment>
    </FieldGroup>
  );
}
FilterMenuField.displayName = "FilterMenuField";

/* -----------------------------------------------------------------------------
 * FilterMenuGroup
 * ---------------------------------------------------------------------------*/

export interface FilterMenuGroupProps extends Omit<
  HTMLProps<HTMLDivElement>,
  "onChange" | "value"
> {
  /**
   * A {@linkcode FilterMenu} for each property to filter by.
   */
  children: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * Called with the next value when a user adds, changes or removes a filter.
   */
  onChange: (value: FilterMenuGroupValue) => void;
  /**
   * The ids of the picked values, by the `id` of their filter. A filter without any is left out.
   */
  value: FilterMenuGroupValue;
}

/**
 * {@linkcode FilterMenuGroup} shows the filters that a user has applied to a list, with a button to add more of them.
 */
export function FilterMenuGroup({
  children,
  className,
  onChange,
  value,
  ...props
}: FilterMenuGroupProps) {
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const [hasPicked, setHasPicked] = useState(false);
  const isEmpty = Object.keys(value).length === 0;

  // Each filter renders twice: in the row, and as a submenu of the button's menu.
  return (
    <div
      aria-label="Filters"
      role="group"
      {...props}
      className={twMerge("flex flex-wrap items-center gap-2", className)}
    >
      <FilterMenuGroupContext
        value={{ addButtonRef, isSubmenu: false, onChange, value }}
      >
        {children}
      </FilterMenuGroupContext>
      <MenuTrigger
        onOpenChange={() => {
          setHasPicked(false);
        }}
      >
        <Button
          aria-label="Add filter"
          isIcon={!isEmpty}
          ref={addButtonRef}
          slotLeft={isEmpty ? <IconPlus /> : undefined}
          variant={isEmpty ? "secondary" : "tertiary"}
        >
          {isEmpty ? "Add filter..." : <IconPlus />}
        </Button>
        {/* Stays where it is after a pick, though the new filter moves the button. */}
        <Popover placement="bottom start" shouldUpdatePosition={!hasPicked}>
          <RACMenu className={collectionPopoverStyles()}>
            <FilterMenuGroupContext
              value={{
                addButtonRef,
                isSubmenu: true,
                onChange: (value) => {
                  setHasPicked(true);
                  onChange(value);
                },
                value,
              }}
            >
              {children}
            </FilterMenuGroupContext>
          </RACMenu>
        </Popover>
      </MenuTrigger>
    </div>
  );
}
FilterMenuGroup.displayName = "FilterMenuGroup";

/**
 * The ids of the picked values, by the `id` of their filter.
 */
export type FilterMenuGroupValue = Record<string, string[]>;

/* -----------------------------------------------------------------------------
 * Shared
 * ---------------------------------------------------------------------------*/

interface FilterMenuGroupContextValue extends Pick<
  FilterMenuGroupProps,
  "onChange" | "value"
> {
  /**
   * Takes the focus when a filter goes away.
   */
  addButtonRef: RefObject<HTMLButtonElement | null>;
  /**
   * Whether a filter is a submenu of the add button's menu, instead of in the row.
   */
  isSubmenu: boolean;
}

const FilterMenuGroupContext =
  createContext<FilterMenuGroupContextValue | null>(null);
FilterMenuGroupContext.displayName = "FilterMenuGroupContext";
