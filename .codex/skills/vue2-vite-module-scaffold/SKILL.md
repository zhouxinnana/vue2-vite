---
name: vue2-vite-module-scaffold
description: Scaffold new feature modules in this Vue2 + Vite repo. Use when creating or cloning modules under src/views/qualityControlManagement or src/views/inspectWorkSetting, and when you need the repo's patterns for routing, API files, constants, search forms, tables, dialogs, pagination, and mock alignment.
---

# Vue2 Vite Module Scaffold

## Overview

Use this skill to create new feature modules that match the repository's existing structure instead of inventing a new one.

## Workflow

1. Decide whether the module is a single-page module or a multi-subpage module.
2. Create the route entry first, then the view directory, then the API and constants files.
3. Build the query form, columns, dialogs, and subtable pieces from configuration objects.
4. Use the repo's shared pagination, dialog, search-form, and request helpers.
5. Validate with `pnpm run dev` and finish with `pnpm run build`.

## Default Layouts

- Single-module: `src/views/<domain>/<module>/index.vue`, `src/api/<domain>/<module>.js`, `src/constants/<module>.js`
- Multi-subpage: `src/views/<domain>/<module>/<subfeature>/index.vue`, `data.js`, `TableColumnItem.vue` or `Col.vue`, dialogs, `src/api/<domain>/<module>/<subfeature>.js`, optional `constants/index.js`
- Keep existing typo-heavy paths exactly as they are.

## Core Conventions

- Wrap `http`, a `USE_MOCK` flag, and a `resolve...Path()` helper in each API file.
- Use `callWithErrorMsg(...)` for request handling and `makePagerQuery(...)` for pagination payloads.
- Put shared enums in `src/constants/*.js` and per-subfeature constants in local `constants/index.js` only when needed.
- Prefer `customSearchForm`, `customForm`, `imc-main-container`, `imc-table`, `imc-pagination`, `imc-dialog`, `imc-button`, `BasePager`, and `BaseFormDialog`.
- Use `dict.getLabel(...)` for table enum display.
- Use `confirm(...)` for destructive actions and guard stale async results when pages have tabs, trees, or nested sublists.

## Reference

Read `references/module-patterns.md` for the concrete file naming, API, constant, and component patterns copied from `qualityControlManagement/compositionTolerance` and `inspectWorkSetting/fnalProductInspection`.
