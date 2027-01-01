import { tv } from "tailwind-variants";

export const collectionStyles = tv({
  base: "collection",
});

export const collectionGridStyles = tv({
  base: "collection--grid",
  extend: collectionStyles,
});

export const collectionSubgridStyles = tv({
  base: "collection__subgrid",
});

export const collectionPopoverStyles = tv({
  base: "collection--popover",
  extend: collectionGridStyles,
});

export const collectionSectionStyles = tv({
  base: "collection__section",
});

export const collectionHeaderStyles = tv({
  base: "collection__header",
});

export const collectionItemStyles = tv({
  base: "collection__item",
});

export const collectionGridItemStyles = tv({
  base: "collection__subgrid collection__item--grid",
  extend: collectionItemStyles,
});

export const collectionItemTextStyles = tv({
  base: "collection__text",
});
