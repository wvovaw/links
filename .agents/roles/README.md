# Roles

Role prompts for Orca workers. One file per role; the orchestrator reads the frontmatter to pick
launch options and points the worker at the file in its task brief.

- `name` — role id used by the orchestrator.
- `description` — when to use this role.
- `model` / `effort` — default launch options for the worker (passed to Orca worker-start).
- Body — the prompt the worker follows.

Roles are plain markdown, independent of any harness's subagent configuration. Do not add
`.opencode/agents/` or `.pi/agents/` rosters: Orca starts a top-level agent session and the task
brief tells it which role file to follow.

To add a role, create `<role>.md` here and reference it from `docs/orchestration.md` and the
orchestration skill.
