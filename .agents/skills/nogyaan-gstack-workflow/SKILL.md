---
name: nogyaan-gstack-workflow
description: Use explicitly for NoGyaan change review, Studio QA, release preparation, or agency pilot planning. Project-local workflow adapted from Garry Tan's gstack digest.
---

Read [the upstream gstack digest](gstack-digest.md), then follow the requested workflow using Codex tools and NoGyaan's existing checks.

## Review
Inspect the diff and normal user path. Prioritize session routing, lost shot choices, saved-state compatibility, and release packaging. Report actionable findings with file and line references.

## Studio QA
Exercise the changed user path with an isolated test workspace. Check the session-specific Studio link, live updates, and PDF export when relevant. Report expected and observed behavior and steps to reproduce failures.

## Release preparation
Check the intended commit and release notes. Run relevant checks, including npm.cmd test on Windows and node tests/test-release-workflow.mjs. Verify matching GitHub Actions results and package assets when accessible. Report readiness and blockers. Push, open a PR, or publish only with authorization.

## Agency pilot planning
Pressure-test the buyer, scope, price, and result using a real campaign and the agency's current workflow. Identify what would justify repeat use. Draft outreach when asked and send it only with explicit authorization.

Upstream reference: gstack v1.104.5.0, commit e4a69b0, https://github.com/garrytan/gstack. This is a project-specific adaptation of the published digest.
