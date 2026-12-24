# Theme

@ui-kit.ai uses a **design token** based theming system to provide a consistent look and feel across components. The theme is customizable, allowing you to adjust colors, typography, and other design elements to match your brand or personal preferences.

The theme is implemented in Tailwind using custom CSS variables. This enables powerful extra functionality, like the **intent API**.

## Intent API

The intent API allows using color to communicate semantic meaning in the UI. All colors may be overridden using the intent API, though it is recommended to use this feature sparingly to preserve meaning.

## Background color

There are six background colors, in three groups, and each of them changes with the intent. The table shows the default first, followed by the ones for info, success, warning and error.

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

The available text colors are also quite limited:

-   **Accent**: Engineered to have a suitable contrast ratio against the accent background color.
-   **Light**: Suitable for placeholders in form fields.
-   **Mid**: Used for secondary text, such as descriptions and labels.
-   **Dark**: Used for primary text, such as headings and body text.

| Utility class | CSS variable |
| --- | --- |
| `text-accent` | `--theme-default-text-accent` |
| `text-hi-contrast` | `--theme-default-text-hi-contrast` |
| `text-lo-contrast` | `--theme-default-text-lo-contrast` |
| `text-placeholder` | `--theme-default-text-placeholder` |

## Border

The available border colors are also quite limited:

-   **Light**: Used for subtle borders, such as in form fields.
-   **Mid**: Used for primary borders, such as in cards and panels.
-   **Dark**: Used for strong borders, such as in modals and dialogs.

| Utility class | CSS variable |
| --- | --- |
| `border-default` | `--theme-default-border-default` |
| `border-field` | `--theme-default-border-field` |
| `border-field-hover` | `--theme-default-border-field-hover` |

## Focus ring

Anything that can take keyboard focus shows a ring around it, in the `outline-focus` color.

-   **Intent**: The ring takes the color of its intent, so a field with an error has a red one.
-   **Contrast**: The theme darkens or lightens the color until it has a contrast of at least 3:1 with the page and raised surfaces, as WCAG asks of a focus indicator.

To give your own elements the same ring, add the `focus-ring` class, or `focus-ring-inset` to draw it inside them, as table cells do. It shows only during keyboard focus.

| Utility class | CSS variable |
| --- | --- |
| `outline-focus` | `--theme-default-outline-focus` |
