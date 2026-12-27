# Working on Hljóð-Smali

## Context

Interactive e2e workbench for exploring ideas for an original sampler instrument (which may ship across platforms, including as a web product). Keep DSP and instrument behavior engine-owned in `@kidlib/web-audio`, and keep UI changes simple, clean, and maintainable without over-engineering browser-specific abstractions.

## Conventions

- Folder layout, imports, feature flags, naming, and tests: [docs/CONVENTIONS.md](docs/CONVENTIONS.md). Read it before adding or moving files.

## Toolchain

- This project uses [Vite+](https://viteplus.dev/guide/) (`vp`). Built-ins are `vp install`, `vp dev`, `vp build`, `vp check`, `vp test`; `package.json` scripts run with `vpr <script>` (`vpr test:e2e`, `vpr test:all`).
- Run `vp install` in a fresh worktree or after pulling changes. Run `vp check && vp test` before pushing (CI runs those plus `vp build`).
- Playwright E2E reuses an existing server on `http://localhost:3000` locally (`reuseExistingServer`); stop any dev server from another checkout/worktree before running `vpr test:e2e`.

## Local `@kidlib/web-audio`

- Use `vpr dev:local` (or `vpr test:local`, `vpr test:e2e:local`, `vpr test:all:local`) for unreleased `@kidlib/web-audio` changes. Do not add a `link:` override without asking and explaining why `dev:local` is not sufficient first.
- `LOCAL_WEB_AUDIO=1` resolves `../kidlib/web-audio` (falling back to the main checkout's sibling in a linked git worktree); pass `LOCAL_WEB_AUDIO=<path>` to point at a specific `web-audio` worktree. Ensure `dist/` is built (`vpr build` or `vpr watch` in `web-audio`).
- `vp check` (and the pre-commit hook) typechecks against installed `node_modules/@kidlib/web-audio`: annotate unreleased imports/usages on `pre-release/*` branches with `// @ts-expect-error ships in the next @kidlib/web-audio` instead of skipping hooks (`--no-verify`), and remove them once `@kidlib/web-audio` is released and bumped before merging.

## Branches

- Use the `pre-release/` prefix for branches that depend on unreleased `@kidlib/web-audio` changes.
- Check `git branch --show-current` before starting unrelated work so new changes do not accidentally stack on a `pre-release/*` branch.
- Before debugging or branching on a long-lived `pre-release/*` branch, run `git fetch origin && git log --oneline ..origin/main` so fixes already on `main` are not re-investigated.
