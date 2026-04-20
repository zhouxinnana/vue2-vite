# Project Map

## Stack

- Vue 2.7
- Vite 3
- vue-router 3
- Pinia
- Element UI
- VXE Table and related table helpers
- `vite-plugin-mock`

## Scripts

- `pnpm run dev` starts the Vite dev server.
- `pnpm run build` builds the app.
- `pnpm run preview` serves the built output on port `4173`.
- `pnpm run lint` runs ESLint with autofix.

## Validation Order

- Prefer `pnpm run dev` first to verify the actual user flow in the browser.
- Expand to targeted checks only after the interactive path looks correct.
- Use `pnpm run build` last to confirm the project still compiles end to end.

## Main Folders

- `src/api/` request wrappers and feature-specific API modules.
- `src/mocks/` mock handlers and mock payloads.
- `src/router/` routing entry points and feature router files.
- `src/views/` page and feature implementations.
- `src/components/` reusable UI pieces.
- `src/constants/` shared constants and feature labels.
- `src/utils/` utility helpers.
- `src/http/` Axios and HTTP setup.
- `src/stores/` Pinia stores.

## High-Signal Feature Areas

- `inspectWorkSetting/material-qa`
- `inspectWorkSetting/fnalProductInspection`
- `inspectWorkSetting/fnalProductInspection/physics`

## Conventions To Keep In Mind

- Existing code uses Vue options API patterns.
- Shared table and dialog behavior is often built from local components instead of generic abstractions.
- Some directory names contain long-lived typos, so match the current path when editing.
- Mock files often mirror the shape of API modules. Keep both sides aligned.
- Root-level logs and temp files are disposable unless explicitly needed.
- Keep file writes in UTF-8 and avoid introducing escaped text unless the source already uses it.

## Good First Checks

- Open the relevant route file before editing a page.
- Compare the page against its matching mock and API module.
- If a page has a nested `data.js`, `TableColumnItem.vue`, or dialog component, check those before adding new code.
