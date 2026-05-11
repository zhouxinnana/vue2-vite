---
name: vue2-vite-handbook
description: Repository-specific workflow guide for this Vue2 + Vite app. Use when working in this repo on routes, views, Element UI or VXE-based screens, API wrappers, mock data, router changes, build and lint commands, or when you need the project conventions and folder map.
---

# Vue2 Vite Handbook

## Overview

Use this skill as the operating manual for this repository. It helps Codex work in the existing Vue 2.7 + Vite 3 codebase without guessing at local conventions.

## Quick Workflow

1. Read the project map in `references/project-map.md` before making a change.
1. Inspect the existing route, view, API, and mock files for the feature you are touching.
1. Reuse the repository's current patterns instead of introducing new abstractions.
1. Keep API changes and mock changes aligned when the feature uses mock data.
1. Validate functionality in stages: start with `pnpm run dev`, verify the feature path in the browser, then widen checks as needed, and use `pnpm run build` as the final confirmation.
1. When creating or editing files, use UTF-8 encoding and keep text unescaped so Codex does not introduce mojibake or escape-sequence artifacts.

## What To Check First

- `package.json` for scripts and dependencies.
- `vite.config.js` for aliases, mock setup, build target, and dev server settings.
- `src/router/index.js` and `src/router/inspectWorkSetting.js` for navigation changes.
- `src/api/` and `src/mocks/` for request and mock pairings.
- `src/views/` for feature pages and nested work areas.
- `src/components/` for reusable UI building blocks.

## Project Rules

- Prefer the existing Vue 2 options-style patterns already used in the repo.
- Prefer Element UI, VXE Table, and the repo's shared components over new UI patterns.
- Keep naming consistent with existing folders, even when some paths contain typos such as `fnalProductInspection` or `coustom`.
- Do not rename or restructure broad feature trees unless the user explicitly asks for a migration.
- Treat root-level logs and generated files as disposable unless the user wants them preserved.

## Common Commands

- `pnpm run dev`
- `pnpm run build`
- `pnpm run preview`
- `pnpm run lint`

## When To Use This Skill

Use this skill when the task involves any of the following:

- Adding or changing a route, page, dialog, or table in this repo.
- Updating a request module in `src/api/`.
- Syncing mock data in `src/mocks/` with a real API shape.
- Debugging feature areas under `inspectWorkSetting/`.
- Checking whether an edit fits the repo's established frontend patterns.

## Reference

Read `references/project-map.md` for the folder map, feature areas, and practical guardrails.

## 中文速览

这份 skill 可以当成这个仓库的日常操作手册。改这个项目时，优先按现有结构和风格来，先看清路由、页面、API、mock，再动手。

### 修改这个项目前 5 步

1. 先定范围：这次改动属于路由、页面、接口、mock，还是复用组件。
2. 先看入口：优先打开对应的路由和页面文件，常见是 `src/router/index.js`、`src/router/inspectWorkSetting.js`，再到对应的 `src/views/`。
3. 对照接口和 mock：如果页面有请求，就同时看 `src/api/` 和 `src/mocks/`，确认字段、返回结构、分页方式是配套的。
4. 按项目现有风格改：继续用 Vue 2 的 options API，优先复用 Element UI、VXE Table 和项目里的共享组件，不要顺手重构目录或改命名习惯。
5. 最后做验证：先跑 `pnpm run dev`，在浏览器里走一遍实际流程；确认没问题后，再跑 `pnpm run build`，必要时补 `pnpm run lint`。

### 额外提醒

- 这个仓库里高关注区域是 `inspectWorkSetting/material-qa`、`inspectWorkSetting/fnalProductInspection`、`inspectWorkSetting/fnalProductInspection/physics`。
- 路径里如果本来就有拼写错误，保持原样，不要因为“看起来不对”就改名。
- 如果页面里有 `data.js`、`TableColumnItem.vue`、dialog 组件，先看这些再动主页面。
- 根目录日志和临时文件一般都可以当成可丢弃内容。

## 模块仿照规范

这部分是从 `qualityControlManagement/compositionTolerance` 和 `inspectWorkSetting/fnalProductInspection` 两条线总结出来的，适合以后直接照着新建模块。

### 两种常见模板

- 单模块模板：`qualityControlManagement/compositionTolerance`
  - 页面通常是 `[index.vue](D:/code/vue2-vite/src/views/qualityControlManagement/compositionTolerance/index.vue)`。
  - 页面配置通常拆成 `[cfg.js](D:/code/vue2-vite/src/views/qualityControlManagement/compositionTolerance/cfg.js)`。
  - 列渲染器通常单独写成 `[CompositionToleranceTableColumn.vue](D:/code/vue2-vite/src/views/qualityControlManagement/compositionTolerance/CompositionToleranceTableColumn.vue)`。
  - 弹窗通常单独写成 `[CompositionToleranceDialog.vue](D:/code/vue2-vite/src/views/qualityControlManagement/compositionTolerance/CompositionToleranceDialog.vue)`。
  - API 通常放在 `[src/api/qualityControlManagement/compositionTolerance.js](D:/code/vue2-vite/src/api/qualityControlManagement/compositionTolerance.js)`。
  - 模块常量通常放在 `[src/constants/compositionTolerance.js](D:/code/vue2-vite/src/constants/compositionTolerance.js)`。

- 多子页模板：`inspectWorkSetting/fnalProductInspection`
  - 总入口通常是 `[src/views/inspectWorkSetting/fnalProductInspection/index.vue](D:/code/vue2-vite/src/views/inspectWorkSetting/fnalProductInspection/index.vue)`。
  - 子功能按目录拆分，例如 `physics/createSample`、`physics/pendingSamples`、`physics/inspectionWork`、`physics/inspectionReview`、`physics/inspectionQuery`、`physics/shiftHandover`。
  - 每个子功能通常都有自己的 `[index.vue](D:/code/vue2-vite/src/views/inspectWorkSetting/fnalProductInspection/physics/createSample/index.vue)`、`[data.js](D:/code/vue2-vite/src/views/inspectWorkSetting/fnalProductInspection/physics/createSample/data.js)`、弹窗组件和子表组件。
  - API 按子功能拆在 `[src/api/inspectWorkSetting/fnalProductInspection/physics/](D:/code/vue2-vite/src/api/inspectWorkSetting/fnalProductInspection/physics/)`。
  - 常量按业务拆在 `[src/constants/](D:/code/vue2-vite/src/constants/)`，复杂子功能还会在页面目录下再加一层 `constants/index.js`。

### API 约定

- 接口文件统一放在 `src/api/<业务域>/<模块>/` 或 `src/api/<业务域>/<模块>/<子功能>.js`。
- 常见函数命名是 `get...ListApi`、`get...CountApi`、`get...DetailApi`、`saveApi`、`delApi`、`batch...Api`。
- 页面侧统一通过 `callWithErrorMsg(...)` 调接口，分页参数统一通过 `makePagerQuery(...)` 拼装。
- 开启 mock 时，API 文件通常会包一层 `resolve...Path(path)`，把真实路径切成 `/mocks/...`。
- 复用接口时，能兼容就兼容别名，例如 `pendingSamples` 这条线会在 API 层再包一层同义函数名，页面只管用业务语义更清晰的名字。

### 常量和字典

- 模块级常量放在 `src/constants/*.js`，文件名直接按业务命名，例如 `compositionTolerance.js`、`finalProductInspection.js`、`inspectionWork.js`。
- 页面子功能常量可以下沉到页面目录里的 `constants/index.js`。
- 枚举对象统一用 `SomethingEnum`，选项数组统一用 `somethingTabs` 或 `options`。
- 表单和表格配置常见命名是 `formData`、`TableColumn`、`ExpandTableColumn`、`DialogTopColumn`、`DialogDetailColumn`。
- 字典展示优先用 `dict.getLabel(...)`，`dict` 通常从 `src/utils/constants.js` 引入。

### 公共组件和公共机制

- 查询表单优先用 `customSearchForm`，它底层由 `customForm` 驱动列配置渲染。
- 主容器、表格、分页、弹窗、按钮优先用 `imc-main-container`、`imc-table`、`imc-pagination`、`imc-dialog`、`imc-button`。
- 复杂表头、递归列、子表明细优先用 `TableColumnItem.vue`、带业务前缀的列组件（如 `CompositionToleranceTableColumn.vue`）、`Sub*.vue` 这类局部组件。
- 分页状态优先交给 `BasePager`，弹窗表单优先交给 `BaseDialog`、`BaseForm`、`BaseFormDialog`。
- 危险操作优先走 `confirm(...)`，请求成功/失败统一走 `callWithErrorMsg(...)`。
- 多个页面都会维护“当前选中项”“请求 token”“缓存子表”等状态，避免快速切换导致旧请求覆盖新请求。

### 新建模块时的推荐落盘结构

- 简单模块：
  - `src/views/<domain>/<module>/index.vue`
  - `src/api/<domain>/<module>.js`
  - `src/constants/<module>.js`
- 中等模块：
  - 再加 `cfg.js` 或 `data.js`
  - 再加 `Col.vue` 或 `TableColumnItem.vue`
  - 再加 `Dlg.vue` 或业务弹窗组件
- 复杂模块：
  - 再拆 `Sub*.vue`、`*Data.js`、`constants/index.js`
  - 再按子功能拆 API 文件

### 直接照抄的页面骨架

1. 先做路由入口，再做页面目录。
2. 先把查询条件、表格列、弹窗表单拆成配置文件。
3. 先把 API 和常量放对目录，再回到页面拼装。
4. 页面尽量只负责状态流转，不把列配置和枚举散在模板里。
5. 最后再补公共组件复用和请求成功后的刷新逻辑。
