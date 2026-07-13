<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
## Project Structure

- Use `src/` based Next.js App Router structure.
- Place route files in `src/app`.
- Place shared layout components in `src/components/layout`.
- Place reusable UI components in `src/components/ui`.
- Place feature-specific code under `src/features/{featureName}`.
- For the home page, use `src/features/home`.
- Keep mock data separate from UI components when practical.
- Do not create generic `common`, `commons`, or `utils` folders unless there is a clear need.
- Prefer small components over one large page file.
- Do not implement backend/API logic unless explicitly requested.

## Work Verification and Git Workflow

- After every meaningful code change, run the relevant verification commands.
- For frontend changes, run `npm run lint` and `npm run build`.
- If tests are added later, also run the available test command.
- If a command fails, do not hide it. Explain the failure and fix it before committing when possible.
- Do not commit if the project is broken, unless the user explicitly asks to save a broken WIP state.
- After successful verification, create a git commit for the completed work.
- Write the commit message automatically using a clear conventional commit style.
- Do not run `git push` unless the user explicitly asks.

## Commit Message Style

Use this format:

type: short summary

Allowed types:

- feat: new feature
- fix: bug fix
- refactor: code restructuring without behavior change
- style: UI or formatting change
- docs: documentation only
- test: test code
- chore: config, build, dependency, project setup

Examples:

- style: create netflix-inspired home layout
- refactor: move app router files under src directory
- docs: update project workflow instructions
- chore: configure project folder structure

## Work History

- Maintain `docs/dev-log.md` when the task changes project structure, architecture, major UI, API behavior, or build settings.
- Do not write a long diary.
- Add only a short entry with:
  - date
  - summary
  - changed files
  - verification result
  - next step

Example dev-log entry:

## 2026-07-12

### Summary

Created initial Netflix-inspired home page using mock content.

### Changed

- Moved App Router files into `src/app`
- Added home feature components
- Added mock content data

### Verification

- `npm run lint`: passed
- `npm run build`: passed

### Next

- Review responsive layout
- Prepare upload page design