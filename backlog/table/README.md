# Epic: finish the table, and add pagination

React Aria's table supports sorting, column resizing and drag-and-drop, but the library's `Table` only half wires them up: the sort control has no example or test, the column resizer is commented out, and the row drag handle is a placeholder glyph. Pagination is a hand-assembled row of buttons in a docs example, and nothing in it works. This epic finishes the table features, and adds a composable `Pagination` module that the table docs then use.

Paths assume the layout from the monorepo epic, so the first ticket of each strand depends on it finishing.

## Decisions

- **The mock API stands in for any server-owned data.** Sorting and paging are server concerns in a real app, so their examples fetch from the mock `/stocks` endpoint (docs previews opt in with `mocks`). Column resizing and row reordering are client interactions, so their examples use static data.
- **Pages are 1-based end to end**, in the components and in the mock API. The mock API's current zero-based `page` has no callers, so it changes now.
- **The table does not paginate itself.** `Pagination` is a separate module that sits under a table, and the table docs show the two composed.
- **One module, `pagination.tsx`, with composable parts.** A `Pagination` root owns the state and renders the `nav`. Its parts read that state through context, and the children are the layout, so a consumer composes only the parts they want. Parts wrap the library's own `Button` and `Select`. This follows the library's API rule: styled primitives, children are the API, no prop-driven wrappers.
- **Pagination is documented twice**: on its own page, `pagination`, and in a section of the table page that links to it.
- **Tests check behaviour**: what happens on press, key press or selection. No test asserts how anything looks. Mouse drag-and-drop is flaky in a browser test, so the drag-and-drop tests use the keyboard.
- **Coordination:** `table-sorting` must not touch how `ColumnSortControl` renders its icons, which belongs to `animated-icons-everywhere`.

## Order

`table-mock-api` comes first, since sorting and the table pagination example both fetch from it. `pagination-core` and `pagination-page-size` build the module. `table-pagination-example` wires them together. `table-column-resizing` and `table-drag-and-drop` are independent of the rest.
