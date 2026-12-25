# Theme

The theme is a set of **design tokens**, which give every component the same look and feel. You can change its colors, typography and other design elements to match your own brand.

The tokens are CSS variables in Tailwind's theme, which is what makes the **intent API** possible.

## Intent API

The intent API uses color to communicate meaning in the UI. An intent can change any of the colors below, but use it sparingly, so that a color such as red keeps its meaning for users.

## Background color

There are six background colors, in three groups, and each of them changes with the intent.

-   **Base**: `bg-base` is for the page and its fields, and `bg-base-raised` for cards and menus.
-   **Primary**: `bg-primary` is for the main action, and `bg-primary-hover` for when it is hovered.
-   **Tint**: `bg-tint-lo-contrast` is for hover and selection, and `bg-tint-hi-contrast` for tags.

| Utility class | CSS variable |
| --- | --- |
| `bg-base` | `--theme-default-bg-base` |
| `bg-base-raised` | `--theme-default-bg-base-raised` |
| `bg-primary` | `--theme-default-bg-primary` |
| `bg-primary-hover` | `--theme-default-bg-primary-hover` |
| `bg-tint-hi-contrast` | `--theme-default-bg-tint-hi-contrast` |
| `bg-tint-lo-contrast` | `--theme-default-bg-tint-lo-contrast` |

## Text

There are four text colors, each for a different kind of text, and they change with the intent.

-   **High**: `text-hi-contrast` is for primary text, such as headings, and what a user types.
-   **Low**: `text-lo-contrast` is for secondary text, such as descriptions, labels and body text.
-   **Placeholder**: `text-placeholder` is for a field's placeholder, and for text that's disabled.
-   **Accent**: `text-accent` is for text on `bg-primary`, such as the label of a primary button.

| Utility class | CSS variable |
| --- | --- |
| `text-accent` | `--theme-default-text-accent` |
| `text-hi-contrast` | `--theme-default-text-hi-contrast` |
| `text-lo-contrast` | `--theme-default-text-lo-contrast` |
| `text-placeholder` | `--theme-default-text-placeholder` |

## Border

There are three border colors, from low to high contrast, and each changes with the intent.

-   **Low**: `border-lo-contrast` is for the edges of cards, dialogs and menus, and for tables.
-   **Medium**: `border-md-contrast` is for fields, buttons and tags, which need to stand out more.
-   **High**: `border-hi-contrast` is for a field while a user hovers over it, or while it has the focus.

| Utility class | CSS variable |
| --- | --- |
| `border-lo-contrast` | `--theme-default-border-lo-contrast` |
| `border-md-contrast` | `--theme-default-border-md-contrast` |
| `border-hi-contrast` | `--theme-default-border-hi-contrast` |

## Focus ring

Anything that can take keyboard focus shows a ring around it, in the `outline-focus` color.

-   **Intent**: The ring takes the color of its intent, so a field that has an error gets a red ring.
-   **Contrast**: The color has a contrast of at least 3:1 with the page and its cards, as WCAG asks.

To give your own elements the same ring, add the `focus-ring` class, or `focus-ring-inset` to draw it inside them, as table cells do. It shows only during keyboard focus, not after a click.

| Utility class | CSS variable |
| --- | --- |
| `outline-focus` | `--theme-default-outline-focus` |
