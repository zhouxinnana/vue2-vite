# Module Patterns Reference

This reference captures the concrete structure used by the two strongest module patterns in the repo:

- `src/views/qualityControlManagement/compositionTolerance`
- `src/views/inspectWorkSetting/fnalProductInspection`

Use it when scaffolding a new module and you want to match the repo's file layout, API naming, constant naming, and component composition.

## 1. Single-Module Pattern

`qualityControlManagement/compositionTolerance` is the cleanest example of a self-contained module.

### Typical files

- `src/views/qualityControlManagement/compositionTolerance/index.vue`
- `src/views/qualityControlManagement/compositionTolerance/cfg.js`
- `src/views/qualityControlManagement/compositionTolerance/CompositionToleranceTableColumn.vue`
- `src/views/qualityControlManagement/compositionTolerance/CompositionToleranceDialog.vue`
- `src/api/qualityControlManagement/compositionTolerance.js`
- `src/constants/compositionTolerance.js`

### What it looks like

- One page owns the list, tree, dialog, and detail panel.
- Query form comes from a column config function.
- Table columns come from a config module and a recursive column renderer.
- Dialog form is split into top fields and detail rows.
- API methods are grouped by behavior: list, item, save, delete, tree, option lists.
- The page uses `BasePager`, `customSearchForm`, `imc-table`, `imc-pagination`, `imc-main-container`, and `imc-dialog`.

### When to copy this shape

- A module has one primary entry page.
- The page has a search form, a table, a dialog, and maybe a detail area.
- The data model is stable enough to centralize in one config file.

## 2. Multi-Subpage Pattern

`inspectWorkSetting/fnalProductInspection` is the large-module pattern.

### Entry point

- `src/views/inspectWorkSetting/fnalProductInspection/index.vue`

This entry page usually only switches between subpages or roles.

### Common subpages

- `physics/createSample`
- `physics/pendingSamples`
- `physics/inspectionWork`
- `physics/inspectionReview`
- `physics/inspectionQuery`
- `physics/shiftHandover`

### Typical files by subpage

- `index.vue` for the page
- `data.js` for table and form configs
- `TableColumnItem.vue` or `Col.vue` for recursive table columns
- `Batch*.vue`, `*Dialog.vue`, `Sub*.vue` for local actions and subtables
- `constants/index.js` when a subfeature needs its own constants facade
- API files under `src/api/inspectWorkSetting/fnalProductInspection/physics/`

### Subpage styles in the repo

- `createSample`
  - Uses `data.js`, `BatchReceive.vue`, `BatchReturn.vue`, `SubSample.vue`, and `PrintDialog.vue`.
  - Uses `BasePager` plus selection state and refresh logic.

- `pendingSamples`
  - Uses `data.js`, `TableColumnItem.vue`, `BatchReturn.vue`, and `ImportDialog.vue`.
  - Loads left-side project counts first, then fetches the table.

- `inspectionWork`
  - Uses `data.js`, `TableColumnItem.vue`, `BatchReturn.vue`, `RetentionDialog.vue`, and `SubInspectionWork.vue`.
  - Caches nested subtable data and guards stale async responses with request ids.

- `inspectionReview`
  - Uses `data.js`, `TableColumnItem.vue`, and `BatchRejectDialog.vue`.
  - Keeps a count-backed project tab list and batch approve/reject actions.

- `inspectionQuery`
  - Uses `data.js`, `TableColumnItem.vue`, `ResultDetailDialog.vue`, and a local `constants/index.js`.
  - Opens a detail dialog with tabs for basic info, project results, history, and attachments.

- `shiftHandover`
  - Uses `data.js`, `ShiftRecordDialog.vue`, and `TableColumnItem.vue`.
  - Treats the main page as a master-detail editor around a table of shift records.

## 3. API Conventions

- Import `http` from `@/http`.
- Add a `USE_MOCK` flag and a path resolver when the module needs mock support.
- Keep API names verb-like and stable:
  - `get...ListApi`
  - `get...CountApi`
  - `get...DetailApi`
  - `saveApi`
  - `delApi`
  - `batch...Api`
- Use `callWithErrorMsg(...)` in the page layer.
- Use `makePagerQuery(...)` for paging requests.
- Return shape varies by endpoint, so normalize `list`, `records`, `count`, and `total` in the page.
- For multi-tab or nested-detail pages, guard stale responses with request tokens or cached state.

## 4. Constant Conventions

- Put shared constants in `src/constants/*.js`.
- Use `SomethingEnum` for enums.
- Use `somethingTabs` for tab option arrays.
- Use `formData`, `TableColumn`, `ExpandTableColumn`, `DialogTopColumn`, and `DialogDetailColumn` for config lists.
- Use `createDefaultQuery()` and `normalizeQueryPayload()` for query objects when the module needs explicit normalization.
- Keep page-local constants in `constants/index.js` only when the subfeature needs a facade or a special subset.

## 5. Shared Components and Mixins

- `customSearchForm` is the default search form wrapper.
- `customForm` is the lower-level column-driven form renderer.
- `imc-main-container`, `imc-table`, `imc-pagination`, `imc-dialog`, `imc-button`, and `ImcUnderlineTabs` are the main global building blocks.
- `BasePager` handles paging, selection, and table state.
- `BaseDialog`, `BaseForm`, and `BaseFormDialog` handle dialog lifecycle and validation.
- `confirm(...)` wraps dangerous actions.
- `dict.getLabel(...)` is the standard enum display helper in tables and dialogs.
- Use `vxe-table` directly when the subtable is too specialized for the shared table wrapper.

## 6. New Module Recipe

1. Register the route first.
2. Create the page directory and decide the module shape.
3. Add the API file and keep mock support consistent.
4. Add constants and column/form config.
5. Add the query form, table, dialog, and any subtable helpers.
6. Wire pagination, selection, and refresh flow with the existing mixins.
7. Add stale-request guards if the page has tabs, trees, or nested detail loading.
8. Validate with `pnpm run dev`, then finish with `pnpm run build`.

## 7. Keep In Mind

- Preserve existing typo-heavy names such as `fnalProductInspection`.
- Do not flatten nested module trees unless the user explicitly asks for a migration.
- Keep API, constants, and view files aligned so the module remains easy to extend.
