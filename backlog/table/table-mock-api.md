---
title: Give the stocks mock API sorting, page size and enough rows to page
status: todo
priority: p2
type: chore
size: s
depends_on: [monorepo-docs-and-guides]
---

## Context

The mock `/stocks` endpoint lives in `packages/mocks/src/api/stocks.ts`. It has 15 rows, a fixed `PAGE_SIZE` of 6, a zero-based `page`, no sorting, and a random 300 to 1200 ms delay. Its `ListStockWatchlistItemsResponse` types `items` as a single object, not an array. Nothing calls `/stocks` today: the docs register the handler in `MockApiGate` (`apps/docs/components/mock-api.tsx`), and a preview opts in with `mocks`. The shape is therefore free to change.

Read `backlog/table/README.md` for the decisions (1-based pages, the mock serves server-owned data), then `stocks.ts`.

## Work required

1. Extract a pure `queryStocks({ page, pageSize, search, sort, direction })` that returns `{ items, meta: { page, pageSize, total } }`. `page` is 1-based. `pageSize` defaults to 10 and is capped at 100. `sort` is a key of a stock and `direction` is `asc` or `desc`. Ties break by `id`, so the order is stable.
2. Make the handler parse its search params with `zod`, call `queryStocks`, and answer a bad parameter with a 400 response instead of throwing. Keep the random delay in the handler only.
3. Grow the dataset to at least 100 rows, generated deterministically (no `Math.random()`), keeping today's 15 as the first rows. Prices are numbers, so numeric columns sort numerically.
4. Fix `ListStockWatchlistItemsResponse` so `items` is an array and `meta` matches, and export the params type.

## Acceptance criteria

- [ ] `queryStocks` has tests for: slicing a page, a short last page, a page past the end (empty `items`, correct `total`), `pageSize` over the cap, ascending and descending sort on a numeric and a string key, stable ties, and `search`, `sort` and `page` together.
- [ ] The response `meta` has `page`, `pageSize` and `total`, and the response type matches what the handler returns.
- [ ] A bad `page`, `pageSize`, `sort` or `direction` gives a 400 response and does not throw.
- [ ] `grep -n "Math.random" packages/mocks/src/api/stocks.ts` finds only the delay.
- [ ] `pnpm check` passes.

## Out of scope

- Examples that call the endpoint (later tickets do).
- Cursor pagination, mutation endpoints, or other mock resources.
