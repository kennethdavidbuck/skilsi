<!-- skillsaw:start -->
## skillsaw skills

This repo uses the skillsaw skills. Each skill is a folder with a `SKILL.md` file.

- Skills: `.agents/skills/<name>/SKILL.md`. Read the file of a skill before you do its task.
- Rules: `.agents/rules/*.md`. Obey each rule in all work.
- Each skill starts with an interview. Ask only the questions that the repo does not answer.
- After an install, do the `.agents/skills/configure/SKILL.md` skill one time: it sets the
  livery, the folders and the issue tracker of the repo.
<!-- skillsaw:end -->

## Required workflow

Use the skillsaw skills for this project's specifications, implementation checks and
delivery artifacts. Apply their steps within your assigned task and role.

- Read the applicable `SKILL.md` through the tools for this repository. Repository skills
  can exist separately from the agent runtime's skill catalog.
- Start with the [project PRD](docs/prd/2026-12-05-kanban-tracker/index.html), its linked
  one-pager and ADRs, and [the glossary](GLOSSARY.md). Reuse and update these documents.
- For a new feature, follow `feature-one-pager`, then `prd`. Use `adr` for architecture
  decisions. Follow the skills' approval steps before dependent implementation.
- Keep changes within the agreed project scope and assigned work items. Follow the PRD's
  dependency order and acceptance criteria. Present scope changes before implementation.
- Carry established decisions and approval evidence across handoffs. Ask only unresolved
  questions. When a coordinator exists, return required user decisions through that coordinator.
- Keep specification, implementation and independent review within their assigned roles.
  Review returns findings; the assigned implementer makes corrections, including those from polish rounds.
- Continue the assignment's existing branch and PR. Use additional PRs only when the agreed
  delivery plan requires them. Include document, work-item, commit and PR references in handoffs.
- After document edits, run the applicable skillsaw `build` and `check` commands through
  `npx @skillsaw/cli`. Keep statuses, changelogs and verification evidence current.
- Report acceptance results and remaining failures. Distinguish proposed checks and mock-ups
  from checks executed against the application.
