---
title: How Daymark publishes documentation
sidebar_label: Overview
sidebar_position: 0
description: Follow one documentation change from a pull request to the public GitHub Pages site.
---

Daymark is a working reference for teams that publish documentation from Git.
The pages you are reading go through the same checks described here.
The repository holds the content, the editorial rules, and the GitHub Actions workflows.

## Follow a change

Suppose you rename a heading on the deployment page. The text reads well, but
the new heading changes its URL fragment. A link from a troubleshooting page
still points to the old section.

1. **Edit the source.** Change the heading and run `npm run check` from the repository root.
2. **Find the broken reference.** Docusaurus reports the page with the link and the missing anchor. Update the link, or keep the original anchor with an explicit heading ID.
3. **Open a pull request.** GitHub Actions runs `validate` on the proposed change. A reviewer can now focus on whether the new heading matches the procedure.
4. **Verify the release.** After the merge, find the run for the commit on `main`. Open the published troubleshooting page and follow the link to its destination.

## Choose a starting point

| If you need to… | Start here |
| --- | --- |
| Understand why a check blocked a merge | [Quality gates](governance/quality-gates.md) |
| Decide who should review a change | [Change review](governance/change-review.md) |
| Check the generated site with a script | [Test the build](developers/check-build.md) |
| Match a commit to its workflow run | [Trace a deployment](developers/trace-deployment.md) |
| Recover from a failed release | [Troubleshooting](operations/troubleshooting.md) |

## Where the rules live

The [repository](https://github.com/tvbinoy/daymark-docs-governance) versions
the lint rules and build settings with the pages they govern. GitHub stores the
merge requirements and Pages publishing source separately. When you adopt the
workflow in another repository, configure both [merge controls](governance/change-review.md)
and [publishing settings](operations/deployment.md).
