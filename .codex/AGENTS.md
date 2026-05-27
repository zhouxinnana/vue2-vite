# Codex Agent Guide

本文是本仓库给 **Codex** 使用的入口说明。Codex 处理本仓库任务时，优先读取本文件，再按需读取同目录下的规则、技能与配置。

## Codex 入口

- Codex 专用目录：`.codex/`
- Codex 技能目录：`.codex/skills/<skill-name>/SKILL.md`
- Codex 配置文件：`.codex/config.toml`
- 项目通用规则兜底：`.opencode/`

## 读取顺序

1. 先读取根目录 `AGENTS.md`，确认项目通用约定与工具入口策略。
2. 再读取本文件，确认 Codex 专用入口。
3. 根据任务类型匹配 `.codex/skills/` 下的 skill，并读取对应 `SKILL.md`。
4. 若 `.codex/` 中缺少某项规则或说明，则回退读取 `.opencode/AGENTS.md`、`.opencode/rules/` 与 `.opencode/docs/`。

## Skills

`.codex/skills/` 与 `.opencode/skills/` 保持同名同步。新增、删除或更新项目级 skill 时，应同步维护两个目录，避免不同 AI 工具读取到不一致的流程。

当前 Codex skills 包括：

- `api-development-helper`
- `brainstorming`
- `chinese-code-review`
- `chinese-commit-conventions`
- `chinese-documentation`
- `chinese-git-workflow`
- `dispatching-parallel-agents`
- `executing-plans`
- `finishing-a-development-branch`
- `mcp-builder`
- `mock-data-generator`
- `receiving-code-review`
- `requesting-code-review`
- `subagent-driven-development`
- `systematic-debugging`
- `test-driven-development`
- `ui-ux-pro-max`
- `using-git-worktrees`
- `using-superpowers`
- `verification-before-completion`
- `vue2-vite-module-scaffold`
- `workflow-runner`
- `writing-plans`
- `writing-skills`

## MCP

Codex 的 MCP 配置以 `.codex/config.toml` 为准。不要把 Playwright 运行产物目录（如 `.playwright-mcp/`）当作规则或技能入口。

## 项目约定

项目技术栈、常用命令、目录地图、验证顺序、变更日志等通用约定仍以根目录 `AGENTS.md` 和 `.opencode/` 下的项目规则为准。Codex 专用文件只记录 Codex 如何加载这些约定，不复制整套项目规则正文。
