# Theme

The theme is a set of **design tokens**, which give every component the same look and feel. You can change its colors, typography and other design elements to match your own brand.

The tokens are CSS variables in Tailwind's theme, which is what makes the **intent API** possible.

## Intent API

The intent API uses color to communicate meaning in the UI. An intent can change any of the colors below, but use it sparingly, so that a color such as red keeps its meaning for users.

## Background color

There are nine background colors, in four groups, and each of them changes with the intent.

-   **Base**: `bg-base` is for the page, and `bg-base-raised` for cards, menus, fields and checkboxes.
-   **Tint**: `bg-tint-lo-contrast` is for hover, selection and tags, `bg-tint-md-contrast` for press, and `bg-tint-hi-contrast` for what stands out at rest, such as alerts and chat bubbles.
-   **Accent**: `bg-accent-lo-contrast` is for the main action, `bg-accent-md-contrast` for hover, and `bg-accent-hi-contrast` for press. Text on each of these colors is `text-on-accent`.
-   **Overlay**: `bg-overlay` dims the page behind a dialog, so it's the only one that's see-through.

| Utility class | CSS variable |
| --- | --- |
| `bg-base` | `--theme-default-bg-base` |
| `bg-base-raised` | `--theme-default-bg-base-raised` |
| `bg-tint-lo-contrast` | `--theme-default-bg-tint-lo-contrast` |
| `bg-tint-md-contrast` | `--theme-default-bg-tint-md-contrast` |
| `bg-tint-hi-contrast` | `--theme-default-bg-tint-hi-contrast` |
| `bg-accent-lo-contrast` | `--theme-default-bg-accent-lo-contrast` |
| `bg-accent-md-contrast` | `--theme-default-bg-accent-md-contrast` |
| `bg-accent-hi-contrast` | `--theme-default-bg-accent-hi-contrast` |
| `bg-overlay` | `--theme-default-bg-overlay` |

## Text

There are four text colors, each for a different kind of text, and they change with the intent.

-   **Placeholder**: `text-placeholder` is for a field's placeholder, and for text that's disabled.
-   **Low**: `text-lo-contrast` is for secondary text, such as descriptions, labels and body text.
-   **High**: `text-hi-contrast` is for primary text, such as headings, and what a user types.
-   **On accent**: `text-on-accent` is for text on an accent: white, or nearly black on a light accent.

| Utility class | CSS variable |
| --- | --- |
| `text-placeholder` | `--theme-default-text-placeholder` |
| `text-lo-contrast` | `--theme-default-text-lo-contrast` |
| `text-hi-contrast` | `--theme-default-text-hi-contrast` |
| `text-on-accent` | `--theme-default-text-on-accent` |

## Border

There are three border colors, from low to high contrast, and each changes with the intent.

-   **Low**: `border-lo-contrast` is for the edges of cards, dialogs and menus, and for tables.
-   **Medium**: `border-md-contrast` is for fields, buttons and tags, which need to stand out more.
-   **High**: `border-hi-contrast` is for fields and secondary buttons that are hovered or focused.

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
