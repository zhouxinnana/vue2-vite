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
